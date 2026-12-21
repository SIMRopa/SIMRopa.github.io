import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { href, routes, team } from './src/project.ts';

const site = 'https://simropa.github.io';

// Cada página con su versión en el otro idioma, para que el mapa del sitio las declare juntas.
const pairs = [
  ...Object.keys(routes.es).map((section) => [href('es', section), href('en', section)]),
  ...team.map((person) => [href('es', 'team', person.slug), href('en', 'team', person.slug)]),
];
const alternates = new Map(pairs.flatMap(([es, en]) => {
  const links = [{ lang: 'es', url: site + es }, { lang: 'en', url: site + en }, { lang: 'x-default', url: site + es }];
  return [[site + es, links], [site + en, links]];
}));

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [sitemap({ serialize: (item) => ({ ...item, links: alternates.get(item.url) }) })],
});
