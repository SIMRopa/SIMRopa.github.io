export type Language = 'es' | 'en';
export type Section = 'home' | 'project' | 'publications' | 'conpro' | 'team' | 'contact';
export type Platform = 'instagram' | 'youtube' | 'github' | 'zenodo' | 'digibug' | 'orcid';
export type PersonPhoto = { src: string; width: number; height: number };
export type Person = { name: string; slug: string; ugr: number; role: 'lead' | 'member' | 'former'; roleLabel?: Partial<Record<Language, string>>; period?: string; orcid?: string; photo?: PersonPhoto; initials?: string };

export const grant = 'PID2023-148791NB-I00';
export const projectTitle = '¿Y después del consumo masivo de prendas de vestir? Economía circular en la industria de la moda a través de la ciencia ciudadana';

export const team: Person[] = [
  { name: 'Rosa María Soriano Miras', slug: 'rosa-maria-soriano-miras', ugr: 357394, role: 'lead', roleLabel: { es: 'Investigadora principal' }, orcid: '0000-0001-8296-2382', photo: { src: '/team/rosa-maria-soriano-miras.webp', width: 360, height: 440 } },
  { name: 'Antonio Trinidad Requena', slug: 'antonio-trinidad-requena', ugr: 352844, role: 'lead', roleLabel: { es: 'Investigador principal' }, orcid: '0000-0002-3075-0983', photo: { src: '/team/antonio-trinidad-requena.webp', width: 360, height: 440 } },
  { name: 'Francisco Barros Rodríguez', slug: 'francisco-barros-rodriguez', ugr: 354037, role: 'member', orcid: '0000-0002-3528-0511', photo: { src: '/team/francisco-barros-rodriguez.webp', width: 360, height: 440 } },
  { name: 'María Expósito Becerro', slug: 'maria-exposito-becerro', ugr: 2232080, role: 'member', orcid: '0009-0001-0083-5433', initials: 'ME' },
  { name: 'Juan Navarro Martínez', slug: 'juan-navarro-martinez', ugr: 454437, role: 'member', orcid: '0000-0003-0380-5173', photo: { src: '/team/juan-navarro-martinez.webp', width: 500, height: 500 } },
  { name: 'Rita Aleksandra Sobczyk', slug: 'rita-aleksandra-sobczyk', ugr: 357392, role: 'member', orcid: '0000-0002-6897-3568', photo: { src: '/team/rita-aleksandra-sobczyk.webp', width: 200, height: 240 } },
  { name: 'Adolfo José Torres Rodríguez', slug: 'adolfo-jose-torres-rodriguez', ugr: 352843, role: 'member', orcid: '0000-0001-5853-7925', photo: { src: '/team/adolfo-jose-torres-rodriguez.webp', width: 360, height: 440 } },
  { name: 'Francisco de Asís Castillo Eslava', slug: 'francisco-de-asis-castillo-eslava', ugr: 453915, role: 'former', period: '2024', orcid: '0000-0001-8969-2872', initials: 'FC' },
  { name: 'Lucía Granda Ortells', slug: 'lucia-granda-ortells', ugr: 454643, role: 'former', period: '2024–2025', orcid: '0000-0002-5024-7728', photo: { src: '/team/lucia-granda-ortells.webp', width: 500, height: 500 } },
];

export const routes = {
  es: { home: '', project: 'proyecto', publications: 'publicaciones', conpro: 'conpro', team: 'equipo', contact: 'contacto' },
  en: { home: 'en', project: 'en/project', publications: 'en/publications', conpro: 'en/conpro', team: 'en/team', contact: 'en/contact' },
} as const;

export function href(lang: Language, section: Section, slug?: string) {
  const segments = [routes[lang][section], slug].filter(Boolean);
  return segments.length ? '/' + segments.join('/') + '/' : '/';
}

export const sources = {
  project: (lang: Language) => 'https://produccioncientifica.ugr.es/proyectos/829693/detalle?lang=' + lang,
  instagram: 'https://www.instagram.com/simropa.ugr/',
  youtube: 'https://www.youtube.com/@SIMRopa.granada',
  zenodo: 'https://zenodo.org/communities/simropa/records',
  digibug: 'https://digibug.ugr.es/discover?query=%22PID2023-148791NB-I00%22',
  github: 'https://github.com/simropaugr/',
  aei: 'https://www.aei.gob.es/ayudas-concedidas/comunicacion-publicidad-ayudas-concedidas',
  fundingDoi: 'https://doi.org/10.13039/501100011033',
  email: 'rsoriano@ugr.es',
};
