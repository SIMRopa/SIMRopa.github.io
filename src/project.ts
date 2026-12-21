export type Language = 'es' | 'en';
export type Section = 'home' | 'project' | 'publications' | 'news' | 'conpro' | 'team' | 'contact' | 'privacy';
export type Platform = 'instagram' | 'youtube' | 'github' | 'zenodo' | 'digibug' | 'orcid';
export type TeamRole = 'lead' | 'fpi' | 'research' | 'work';
export type PersonPhoto = { src: string; width: number; height: number };
export type Person = {
  name: string;
  slug: string;
  ugr?: number;
  role: TeamRole;
  roleLabel?: Partial<Record<Language, string>>;
  affiliation?: Record<Language, string>;
  period?: string;
  orcid?: string;
  photo?: PersonPhoto;
  initials?: string;
};

export const grant = 'PID2023-148791NB-I00';
export const projectTitle = '¿Y después del consumo masivo de prendas de vestir? Economía circular en la industria de la moda a través de la ciencia ciudadana';

export const teamRoles: TeamRole[] = ['lead', 'fpi', 'research', 'work'];

export const team: Person[] = [
  {
    name: 'Rosa María Soriano Miras',
    slug: 'rosa-maria-soriano-miras',
    ugr: 357394,
    role: 'lead',
    roleLabel: { es: 'Investigadora principal' },
    affiliation: { es: 'Universidad de Granada', en: 'University of Granada' },
    orcid: '0000-0001-8296-2382',
    photo: { src: '/team/rosa-maria-soriano-miras.webp', width: 360, height: 440 },
  },
  {
    name: 'Antonio Trinidad Requena',
    slug: 'antonio-trinidad-requena',
    ugr: 352844,
    role: 'lead',
    roleLabel: { es: 'Investigador principal' },
    affiliation: { es: 'Universidad de Granada', en: 'University of Granada' },
    orcid: '0000-0002-3075-0983',
    photo: { src: '/team/antonio-trinidad-requena.webp', width: 360, height: 440 },
  },
  {
    name: 'María Expósito Becerro',
    slug: 'maria-exposito-becerro',
    ugr: 2232080,
    role: 'fpi',
    affiliation: { es: 'Universidad de Granada', en: 'University of Granada' },
    orcid: '0009-0001-0083-5433',
    initials: 'ME',
  },
  {
    name: 'Adolfo José Torres Rodríguez',
    slug: 'adolfo-jose-torres-rodriguez',
    ugr: 352843,
    role: 'research',
    affiliation: { es: 'Universidad de Granada', en: 'University of Granada' },
    orcid: '0000-0001-5853-7925',
    photo: { src: '/team/adolfo-jose-torres-rodriguez.webp', width: 360, height: 440 },
  },
  {
    name: 'Francisco Barros Rodríguez',
    slug: 'francisco-barros-rodriguez',
    ugr: 354037,
    role: 'research',
    affiliation: { es: 'Universidad de Granada', en: 'University of Granada' },
    orcid: '0000-0002-3528-0511',
    photo: { src: '/team/francisco-barros-rodriguez.webp', width: 360, height: 440 },
  },
  {
    name: 'Rita Aleksandra Sobczyk',
    slug: 'rita-aleksandra-sobczyk',
    ugr: 357392,
    role: 'research',
    affiliation: { es: 'Universidad de Granada', en: 'University of Granada' },
    orcid: '0000-0002-6897-3568',
    photo: { src: '/team/rita-aleksandra-sobczyk.webp', width: 200, height: 240 },
  },
  {
    name: 'Juan Francisco Bejarano Bella',
    slug: 'juan-francisco-bejarano-bella',
    role: 'research',
    affiliation: { es: 'Universidad de Sevilla', en: 'University of Seville' },
    orcid: '0000-0001-9748-8652',
    photo: { src: '/team/juan-francisco-bejarano-bella.webp', width: 240, height: 293 },
  },
  {
    name: 'Lucía Granda Ortells',
    slug: 'lucia-granda-ortells',
    ugr: 454643,
    role: 'research',
    affiliation: { es: 'Universidad de Valladolid', en: 'University of Valladolid' },
    orcid: '0000-0002-5024-7728',
    photo: { src: '/team/lucia-granda-ortells.webp', width: 500, height: 500 },
  },
  {
    name: 'Harlan Koff',
    slug: 'harlan-koff',
    role: 'work',
    affiliation: { es: 'Universidad de Luxemburgo', en: 'University of Luxembourg' },
    orcid: '0000-0002-9799-0893',
    photo: { src: '/team/harlan-koff.webp', width: 198, height: 208 },
  },
  {
    name: 'Philippe Cardon',
    slug: 'philippe-cardon',
    role: 'work',
    affiliation: { es: 'Universidad de Lille (Francia)', en: 'University of Lille (France)' },
    orcid: '0000-0002-9557-4570',
    photo: { src: '/team/philippe-cardon.webp', width: 188, height: 160 },
  },
  {
    name: 'Carmen Maganda',
    slug: 'carmen-maganda',
    role: 'work',
    affiliation: { es: 'INECOL (Xalapa, México)', en: 'INECOL (Xalapa, Mexico)' },
    orcid: '0000-0001-8479-1556',
    photo: { src: '/team/carmen-maganda.webp', width: 235, height: 280 },
  },
  {
    name: 'Linda Nayeli Monroy Galván',
    slug: 'linda-nayeli-monroy-galvan',
    role: 'work',
    affiliation: { es: 'INECOL (Xalapa, México)', en: 'INECOL (Xalapa, Mexico)' },
    orcid: '0009-0005-2115-4169',
    initials: 'LM',
  },
  {
    name: 'Tara Lipovina',
    slug: 'tara-lipovina',
    role: 'work',
    affiliation: { es: 'Universidad de Luxemburgo', en: 'University of Luxembourg' },
    orcid: '0000-0003-3249-2209',
    photo: { src: '/team/tara-lipovina.webp', width: 360, height: 440 },
  },
  {
    name: 'Juan Navarro Martínez',
    slug: 'juan-navarro-martinez',
    ugr: 454437,
    role: 'work',
    affiliation: { es: 'Universidad de Granada', en: 'University of Granada' },
    orcid: '0000-0003-0380-5173',
    photo: { src: '/team/juan-navarro-martinez.webp', width: 500, height: 500 },
  },
  {
    name: 'Francisco de Asís Castillo Eslava',
    slug: 'francisco-de-asis-castillo-eslava',
    ugr: 453915,
    role: 'work',
    affiliation: { es: 'Universidad de Granada', en: 'University of Granada' },
    orcid: '0000-0001-8969-2872',
    initials: 'FC',
  },
  {
    name: 'Andrés Cobo de Guzmán Medina',
    slug: 'andres-cobo-de-guzman-medina',
    role: 'work',
    affiliation: { es: 'Instituto de Estudios Políticos de Grenoble', en: 'Sciences Po Grenoble' },
    orcid: '0000-0002-9163-4089',
    photo: { src: '/team/andres-cobo-de-guzman-medina.webp', width: 240, height: 293 },
  },
];

export const routes = {
  es: { home: '', project: 'proyecto', publications: 'publicaciones', news: 'noticias', conpro: 'conpro', team: 'equipo', contact: 'contacto', privacy: 'privacidad' },
  en: { home: 'en', project: 'en/project', publications: 'en/publications', news: 'en/news', conpro: 'en/conpro', team: 'en/team', contact: 'en/contact', privacy: 'en/privacy' },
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
