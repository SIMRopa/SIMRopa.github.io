import type { Language } from './project';
import type { CiteName, PublicationItem } from './publications';

/** Trozo de la referencia; `italic` para revistas, libros y volúmenes según APA 7. */
export interface CiteSegment { text: string; italic?: boolean }

const words = {
  es: { and: 'y', eds: '(Eds.)', ed: '(Ed.)', in: 'En', article: 'Artículo', version: 'Versión', software: '[Software]', pp: 'pp.' },
  en: { and: '&', eds: '(Eds.)', ed: '(Ed.)', in: 'In', article: 'Article', version: 'Version', software: '[Computer software]', pp: 'pp.' },
} as const;

const initials = (given: string) =>
  given
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => (part.endsWith('.') ? part : `${part[0]}.`))
    .join(' ');

function apaNames(names: CiteName[], lang: Language) {
  const list = names.map(([family, given]) => `${family}, ${initials(given)}`);
  if (list.length === 1) return list[0];
  // APA en inglés: coma antes de «&»; en español, «y» sin coma.
  return `${list.slice(0, -1).join(', ')}${lang === 'en' ? ',' : ''} ${words[lang].and} ${list.at(-1)}`;
}

const titleOf = (item: PublicationItem) =>
  item.cite.title ?? (typeof item.title === 'string' ? item.title : item.title.es);

const endWithDot = (text: string) => (/[.?!]$/.test(text) ? text : `${text}.`);

/** Referencia en APA 7, en el idioma de la página (conectores como «y»/«&», «En»/«In»). */
export function apaSegments(item: PublicationItem, lang: Language): CiteSegment[] {
  const w = words[lang];
  const c = item.cite;
  const title = titleOf(item);
  const link = c.doi ? `https://doi.org/${c.doi}` : c.url;
  const out: CiteSegment[] = [];
  const push = (text: string, italic = false) => out.push({ text, italic });

  if (c.editors) push(`${apaNames(c.editors, lang)} ${c.editors.length > 1 ? w.eds : w.ed}. `);
  else if (c.authors) push(`${apaNames(c.authors, lang)} `);
  push(`(${item.year}). `);

  if (item.type === 'article') {
    push(`${endWithDot(title)} `);
    push(c.container ?? '', true);
    if (c.volume) { push(', '); push(c.volume, true); }
    if (c.issue) push(`(${c.issue})`);
    if (c.pages) push(`, ${c.pages}`);
    if (c.article) push(`, ${w.article} ${c.article}`);
    push('.');
  } else if (item.type === 'chapter') {
    push(`${endWithDot(title)} ${w.in} `);
    push(c.container ?? '', true);
    if (c.pages) push(` (${w.pp} ${c.pages})`);
    push('.');
    if (c.publisher) push(` ${endWithDot(c.publisher)}`);
  } else if (item.type === 'software') {
    push(title, true);
    if (c.version) push(` (${w.version} ${c.version})`);
    push(` ${w.software}.`);
    if (c.publisher) push(` ${endWithDot(c.publisher)}`);
  } else {
    push(endWithDot(title), true);
    if (c.publisher) push(` ${endWithDot(c.publisher)}`);
  }
  if (link) push(` ${link}`);
  return out;
}

export const apaText = (item: PublicationItem, lang: Language) =>
  apaSegments(item, lang).map((segment) => segment.text).join('');

/** Clave BibTeX: primer apellido, año y primera palabra significativa del título. */
function bibKey(item: PublicationItem) {
  const ascii = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const first = (item.cite.authors ?? item.cite.editors ?? [['simropa', '']])[0][0].split(/[\s-]/)[0];
  const word = titleOf(item).split(/\s+/).find((part) => ascii(part).length > 3) ?? 'item';
  return `${ascii(first)}${item.year}${ascii(word)}`;
}

const bibNames = (names: CiteName[]) => names.map(([family, given]) => `{${family}}, ${given}`).join(' and ');

export function bibtex(item: PublicationItem) {
  const c = item.cite;
  const type = { article: 'article', chapter: 'incollection', book: 'book', software: 'software', dataset: 'dataset' }[item.type];
  const fields: [string, string | undefined][] = [
    ['author', c.authors && bibNames(c.authors)],
    ['editor', c.editors && bibNames(c.editors)],
    ['title', `{${titleOf(item)}}`],
    [item.type === 'chapter' ? 'booktitle' : 'journal', item.type === 'article' || item.type === 'chapter' ? c.container : undefined],
    ['year', item.year],
    ['volume', c.volume],
    ['number', c.issue],
    ['pages', c.pages?.replace('–', '--')],
    ['eid', c.article],
    ['publisher', c.publisher],
    ['version', c.version],
    ['doi', c.doi],
    ['url', c.doi ? undefined : c.url],
  ];
  const body = fields
    .filter((field): field is [string, string] => Boolean(field[1]))
    .map(([key, value]) => `  ${key} = {${value}}`)
    .join(',\n');
  return `@${type}{${bibKey(item)},\n${body}\n}\n`;
}

export const bibtexFileName = (item: PublicationItem) => `${bibKey(item)}.bib`;

/** Datos estructurados (schema.org) de una publicación, con los mismos datos que las citas. */
export function publicationData(item: PublicationItem) {
  const c = item.cite;
  const type = { article: 'ScholarlyArticle', chapter: 'Chapter', book: 'Book', software: 'SoftwareSourceCode', dataset: 'Dataset' }[item.type];
  const people = (names?: CiteName[]) => names?.map(([familyName, givenName]) => ({ '@type': 'Person', name: `${givenName} ${familyName}`, givenName, familyName }));
  const fullText = item.links.find((link) => link.fullText);
  // Los campos sin valor desaparecen al convertir a JSON.
  return {
    '@type': type,
    name: titleOf(item),
    inLanguage: typeof item.lang === 'string' ? item.lang : item.lang.es,
    datePublished: item.year,
    author: people(c.authors),
    editor: people(c.editors),
    publisher: c.publisher && { '@type': 'Organization', name: c.publisher },
    isPartOf: c.container && { '@type': item.type === 'chapter' ? 'Book' : 'Periodical', name: c.container },
    version: c.version,
    pagination: c.pages,
    url: c.doi ? `https://doi.org/${c.doi}` : c.url,
    sameAs: fullText?.url,
    isAccessibleForFree: fullText ? true : undefined,
  };
}
