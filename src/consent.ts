/**
 * Permiso de cookies de toda la web. El aviso lo pinta CookieNotice.astro en todas las páginas.
 * Cualquier elemento que cargue algo de terceros o guarde cookies no exentas debe pasar por aquí:
 *
 *   import { askConsent, canAsk, onChoice } from '../consent';
 *   onChoice((value) => { if (value === 'yes') cargarElemento(); });   // ahora y cada vez que cambie
 *   if (canAsk() && await askConsent() === 'yes') cargarElemento();    // al pulsar algo que lo necesita
 *
 * Los bloqueadores (uBlock, AdGuard…) ocultan el aviso o no dejan cargar su script. Entonces canAsk() es false y
 * nadie puede contestar: ofrece otra salida que no necesite permiso y nunca lo des por aceptado.
 *
 * Al añadir un elemento: 1) sube VERSION, para que se vuelva a preguntar a quien ya eligió;
 * 2) revisa los textos de CookieNotice.astro y PrivacyPage.astro; 3) si sus cookies tienen otra
 * finalidad (p. ej. analítica), hay que añadir un panel para elegir por finalidad (guía de la AEPD).
 */
export type Choice = 'yes' | 'no';

const KEY = 'simropa-cookies';
const VERSION = 2;
/** La AEPD aconseja que la elección no dure más de 24 meses. */
const MAX_AGE = 24 * 30 * 24 * 60 * 60 * 1000;

type Listener = (value: Choice | null) => void;
const listeners = new Set<Listener>();
let current = read();
let ask: () => void = () => {};
let reachable: () => boolean = () => false;

function read(): Choice | null {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    const valid = saved?.version === VERSION && Date.now() - saved.date < MAX_AGE;
    return valid && (saved.choice === 'yes' || saved.choice === 'no') ? saved.choice : null;
  } catch { return null; }
}

/** Elección vigente, o null si aún no se ha elegido. */
export const choice = () => current;

/** Avisa con la elección actual y con cada cambio. */
export function onChoice(listener: Listener) {
  listeners.add(listener);
  listener(current);
}

export function setChoice(value: Choice | null) {
  current = value;
  try {
    if (value) localStorage.setItem(KEY, JSON.stringify({ choice: value, version: VERSION, date: Date.now() }));
    else localStorage.removeItem(KEY);
  } catch {}
  for (const listener of [...listeners]) listener(value);
}

/** Resuelve con la elección; si falta, lleva la atención al aviso y espera a que se elija. */
export function askConsent(): Promise<Choice> {
  if (current) return Promise.resolve(current);
  ask();
  return new Promise((resolve) => {
    const wait: Listener = (value) => { if (value) { listeners.delete(wait); resolve(value); } };
    listeners.add(wait);
  });
}

/** ¿Se puede contestar al aviso ahora mismo? Falso si un bloqueador lo ha ocultado o no lo ha dejado cargar. */
export const canAsk = () => reachable();

/** Evento del documento: el aviso ha pasado a verse o ha dejado de verse. */
export const NOTICE_EVENT = 'simropa-cookie-notice';

/** Lo usa CookieNotice.astro para decir cómo se llama la atención sobre el aviso y si está a la vista. */
export const onAsk = (handler: () => void, isReachable: () => boolean) => { ask = handler; reachable = isReachable; };
