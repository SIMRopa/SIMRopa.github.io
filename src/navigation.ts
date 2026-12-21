import { hasNews } from './news';

/** Secciones del menú y del pie. «Noticias» solo aparece cuando hay al menos una noticia. */
export const navigation = (['project', 'publications', 'news', 'team', 'conpro', 'contact'] as const)
  .filter((item) => item !== 'news' || hasNews);
