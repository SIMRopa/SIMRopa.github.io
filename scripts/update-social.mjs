#!/usr/bin/env node
/**
 * Trae lo último publicado en el canal de YouTube y en la cuenta de Instagram de SIMROPA
 * y lo deja listo para la web: datos en src/data/social.json y miniaturas en public/social/.
 *
 * - YouTube: feed RSS público del canal. No necesita claves.
 * - Instagram: API oficial (inicio de sesión de Instagram). Solo se consulta si existe
 *   la variable IG_TOKEN_FRESH o IG_ACCESS_TOKEN; si no, se conserva lo que hubiera.
 *
 * Si una fuente falla, se mantiene lo último guardado de esa fuente: la web nunca se queda
 * sin contenido por un fallo puntual. El JSON no lleva fecha de actualización a propósito:
 * así solo cambia (y solo se publica una versión nueva) cuando hay contenido nuevo.
 *
 * Uso: node scripts/update-social.mjs
 */
import { mkdir, readdir, readFile, unlink, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const DATA_FILE = path.join(ROOT, 'src/data/social.json');
const YT_DIR = path.join(ROOT, 'public/social/youtube');
const IG_DIR = path.join(ROOT, 'public/social/instagram');

const YOUTUBE_CHANNEL = 'UCWTNpknLykGjSuc5ErUii9g'; // @SIMRopa.granada
const YOUTUBE_LIMIT = 3;
const INSTAGRAM_LIMIT = 6;

/**
 * Contenido que no debe aparecer en la fila de redes de la portada.
 * BXCN2S1LhVE es el vídeo que ya ocupa la cabecera de la portada.
 * Para ocultar una publicación de Instagram, añade su id (está en src/data/social.json).
 */
const HIDDEN = {
  youtube: ['BXCN2S1LhVE'],
  instagram: [],
};

const log = (...args) => console.log('[redes]', ...args);
const warn = (...args) => console.warn('[redes] AVISO:', ...args);

async function readPrevious() {
  try {
    return JSON.parse(await readFile(DATA_FILE, 'utf8'));
  } catch {
    return { youtube: [], instagram: [] };
  }
}

async function download(url) {
  const response = await fetch(url, { headers: { 'user-agent': 'simropa-web' } });
  if (!response.ok) throw new Error(`${response.status} al descargar una imagen`);
  return Buffer.from(await response.arrayBuffer());
}

/**
 * Guarda la imagen en varios anchos, recortada a la proporción pedida, en WebP.
 * Si ya existen todos, no descarga nada.
 */
async function saveImage(load, dir, id, sizes, ratio) {
  const files = sizes.map((width) => [width, path.join(dir, `${id}-${width}.webp`)]);
  if (files.every(([, file]) => existsSync(file))) return;
  await mkdir(dir, { recursive: true });
  const buffer = await load();
  for (const [width, file] of files) {
    await sharp(buffer)
      .resize(width, Math.round(width / ratio), { fit: 'cover', position: 'attention' })
      .webp({ quality: 74, effort: 6 })
      .toFile(file);
  }
}

const decode = (text) => text
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
  .trim();

const pick = (block, pattern) => {
  const match = block.match(pattern);
  return match ? decode(match[1]) : '';
};

async function fetchYouTube() {
  const response = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL}`);
  if (!response.ok) throw new Error(`YouTube respondió ${response.status}`);
  const xml = await response.text();
  const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((m) => m[1]);
  const items = [];
  for (const entry of entries) {
    const id = pick(entry, /<yt:videoId>([^<]+)<\/yt:videoId>/);
    if (!id || HIDDEN.youtube.includes(id)) continue;
    const link = pick(entry, /<link rel="alternate" href="([^"]+)"/);
    items.push({
      id,
      title: pick(entry, /<title>([\s\S]*?)<\/title>/),
      date: pick(entry, /<published>([^<]+)<\/published>/),
      short: link.includes('/shorts/'),
      url: link || `https://www.youtube.com/watch?v=${id}`,
    });
    if (items.length === YOUTUBE_LIMIT) break;
  }
  for (const item of items) {
    // maxresdefault no existe en todos los vídeos; hqdefault sí (con bandas, que el recorte quita).
    const load = () => download(`https://i.ytimg.com/vi/${item.id}/maxresdefault.jpg`)
      .catch(() => download(`https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`));
    await saveImage(load, YT_DIR, item.id, [480, 960], 16 / 9);
  }
  return items;
}

/** Primera frase del texto, sin etiquetas ni menciones, para el texto alternativo. */
function summarize(caption = '') {
  const clean = caption
    .replace(/(^|\s)[#@][\p{L}\p{N}_.]+/gu, ' ')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const sentence = clean.split(/(?<=[.!?¡¿])\s/)[0] ?? '';
  return sentence.length > 160 ? `${sentence.slice(0, 157).trimEnd()}…` : sentence;
}

async function fetchInstagram(token) {
  const fields = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp';
  const url = new URL('https://graph.instagram.com/me/media');
  url.searchParams.set('fields', fields);
  url.searchParams.set('limit', String(INSTAGRAM_LIMIT + HIDDEN.instagram.length + 4));
  url.searchParams.set('access_token', token);
  const response = await fetch(url);
  // No se imprime la respuesta completa: podría contener el token.
  if (!response.ok) throw new Error(`Instagram respondió ${response.status}`);
  const { data = [] } = await response.json();
  const items = [];
  for (const media of data) {
    if (HIDDEN.instagram.includes(media.id)) continue;
    const image = media.media_type === 'VIDEO' ? media.thumbnail_url : media.media_url;
    if (!image || !media.permalink) continue;
    items.push({
      id: media.id,
      type: media.media_type === 'VIDEO' ? 'reel' : media.media_type === 'CAROUSEL_ALBUM' ? 'album' : 'image',
      text: summarize(media.caption),
      date: media.timestamp,
      url: media.permalink,
      image,
    });
    if (items.length === INSTAGRAM_LIMIT) break;
  }
  for (const item of items) {
    // Las URL de imagen de Instagram caducan en días: se descargan y se sirven desde la web.
    const source = item.image;
    await saveImage(() => download(source), IG_DIR, item.id, [320, 640], 1);
    delete item.image;
  }
  return items;
}

/** Borra las miniaturas que ya no corresponden a ningún elemento. */
async function prune(dir, ids) {
  if (!existsSync(dir)) return;
  for (const file of await readdir(dir)) {
    const id = file.replace(/-\d+\.webp$/, '');
    if (!ids.has(id)) await unlink(path.join(dir, file));
  }
}

const previous = await readPrevious();
// Las carpetas existen siempre, aunque estén vacías, para que la tarea de GitHub pueda añadirlas.
await mkdir(YT_DIR, { recursive: true });
await mkdir(IG_DIR, { recursive: true });
const next = { youtube: previous.youtube ?? [], instagram: previous.instagram ?? [] };

try {
  next.youtube = await fetchYouTube();
  log(`YouTube: ${next.youtube.length} vídeo(s).`);
} catch (error) {
  warn(`no se pudo leer YouTube (${error.message}); se conserva lo anterior.`);
}

const token = process.env.IG_TOKEN_FRESH || process.env.IG_ACCESS_TOKEN;
if (token) {
  try {
    next.instagram = await fetchInstagram(token);
    log(`Instagram: ${next.instagram.length} publicación(es).`);
  } catch (error) {
    warn(`no se pudo leer Instagram (${error.message}); se conserva lo anterior.`);
  }
} else {
  log('Instagram: sin token, se conserva lo anterior.');
}

await prune(YT_DIR, new Set(next.youtube.map((item) => item.id)));
await prune(IG_DIR, new Set(next.instagram.map((item) => item.id)));

const output = `${JSON.stringify(next, null, 2)}\n`;
const current = existsSync(DATA_FILE) ? await readFile(DATA_FILE, 'utf8') : '';
if (output !== current) {
  await mkdir(path.dirname(DATA_FILE), { recursive: true });
  await writeFile(DATA_FILE, output);
  log('Datos actualizados.');
} else {
  log('Sin cambios.');
}
