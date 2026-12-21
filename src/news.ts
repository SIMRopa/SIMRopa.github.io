import type { Language } from './project';

/**
 * Noticias del proyecto.
 *
 * Mientras esta lista esté vacía, la sección no existe en la web: no se genera la
 * página, no aparece en el menú ni en la portada. Al añadir la primera noticia,
 * todo aparece solo en ambos idiomas. Solo noticias reales y validadas por el
 * equipo (ver AGENTS.md).
 *
 * Ejemplo de entrada:
 *
 *   {
 *     slug: 'jornada-economia-circular',          // identificador único, en minúsculas y con guiones
 *     date: '2027-03-15',                          // AAAA-MM-DD
 *     title: { es: 'Título en castellano', en: 'Title in English' },
 *     summary: { es: 'Texto breve…', en: 'Short text…' },
 *     link: {                                      // opcional
 *       url: 'https://…',
 *       label: { es: 'Leer más', en: 'Read more' },
 *     },
 *     image: {                                     // opcional: imagen destacada
 *       file: 'jornada-economia-circular.jpg',     // archivo dentro de src/assets/news/
 *       alt: { es: 'Qué se ve en la foto', en: 'What the photo shows' },
 *     },
 *   },
 *
 * Imágenes: basta con dejar el original (JPG, PNG o WebP, idealmente horizontal y
 * de al menos 1200 px de ancho) en src/assets/news/. Al compilar se recorta a 3:2 y
 * se generan versiones AVIF y WebP del tamaño justo para cada pantalla. Solo
 * fotografías reales, nunca generadas con IA. El texto alternativo describe la foto.
 *
 * El orden no importa: se muestran de la más reciente a la más antigua.
 */
export type NewsItem = {
  slug: string;
  date: string;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  link?: { url: string; label: Record<Language, string> };
  image?: { file: string; alt: Record<Language, string> };
};

const items: NewsItem[] = [];

export const news = [...items].sort((a, b) => b.date.localeCompare(a.date));
export const hasNews = news.length > 0;

export const newsCopy = {
  es: {
    lead: 'Novedades del proyecto SIMROPA.',
    latestTitle: 'Últimas noticias',
    all: 'Todas las noticias',
  },
  en: {
    lead: 'News from the SIMROPA project.',
    latestTitle: 'Latest news',
    all: 'All news',
  },
};

export const formatNewsDate = (date: string, lang: Language) =>
  new Intl.DateTimeFormat(lang === 'es' ? 'es-ES' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(date + 'T00:00:00Z'));
