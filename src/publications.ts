import type { Language, Platform } from './project';

export type PublicationType = 'article' | 'chapter' | 'book' | 'software' | 'dataset';

export interface PublicationLink {
  url: string;
  label: Record<Language, string>;
  platform?: Platform;
}

export interface PublicationItem {
  id: string;
  year: string;
  type: PublicationType;
  title: string | Record<Language, string>;
  lang: 'es' | 'en' | 'fr' | Record<Language, 'es' | 'en'>;
  authors: Record<Language, string>;
  venuePrefix?: Record<Language, string>;
  venueItalic?: string;
  venueRest?: Record<Language, string>;
  summary?: Record<Language, string>;
  links: PublicationLink[];
}

export interface PublicationGroup {
  id: string;
  heading: Record<Language, string>;
  items: PublicationItem[];
}

export const publicationsCopy = {
  es: {
    pageTitle: 'Publicaciones',
    lead: 'Publicaciones científicas y software del proyecto SIMROPA (PID2023-148791NB-I00).',
    types: {
      article: 'Artículo',
      chapter: 'Capítulo',
      book: 'Libro',
      software: 'Software',
      dataset: 'Datos',
    },
  },
  en: {
    pageTitle: 'Publications',
    lead: 'Scientific publications and software from the SIMROPA project (PID2023-148791NB-I00).',
    types: {
      article: 'Article',
      chapter: 'Chapter',
      book: 'Book',
      software: 'Software',
      dataset: 'Dataset',
    },
  },
} as const;

/**
 * Grupos de publicaciones de SIMROPA.
 * Añadir nuevas entradas al principio del grupo correspondiente.
 */
export const publicationGroups: PublicationGroup[] = [
  {
    id: 'articulos-y-capitulos',
    heading: { es: 'Artículos y capítulos', en: 'Articles and chapters' },
    items: [
      {
        id: 'narrativas-mediaticas-simulacion-2026',
        year: '2026',
        type: 'article',
        title: 'De fenómeno demográfico a problema social. Narrativas mediáticas y simulación social sobre la inmigración en España',
        lang: 'es',
        authors: {
          es: 'María Becerro, Pedro E. Rubio Garre, Lucía Granda y Rosa M. Soriano Miras',
          en: 'María Becerro, Pedro E. Rubio Garre, Lucía Granda and Rosa M. Soriano Miras',
        },
        venueItalic: 'methaodos.revista de ciencias sociales',
        venueRest: {
          es: ', vol. 14, núm. 2, art. m261402a02.',
          en: ', Vol. 14, No. 2, art. m261402a02.',
        },
        links: [
          { url: 'https://doi.org/10.17502/mrcs.v14i2.927', label: { es: 'DOI', en: 'DOI' } },
          { url: 'https://digibug.ugr.es/handle/10481/116805', platform: 'digibug', label: { es: 'DIGIBUG', en: 'DIGIBUG' } },
        ],
      },
      {
        id: 'border-closure-melilla-2026',
        year: '2026',
        type: 'chapter',
        title: 'The COVID-19 Border Closure as an Opportunity for New Gender Roles: Moroccan Women Trapped in the Spanish Enclave of Melilla',
        lang: 'en',
        authors: {
          es: 'Lucía Granda, Rita Sobczyk y Rosa M. Soriano-Miras',
          en: 'Lucía Granda, Rita Sobczyk and Rosa M. Soriano-Miras',
        },
        venuePrefix: { es: 'En ', en: 'In ' },
        venueItalic: 'The Emerald Handbook of Family and Social Change in the Global South',
        venueRest: {
          es: ', Emerald Publishing Limited, pp. 75–91.',
          en: ', Emerald Publishing Limited, pp. 75–91.',
        },
        links: [
          { url: 'https://doi.org/10.1108/978-1-83549-802-620261005', label: { es: 'DOI', en: 'DOI' } },
          { url: 'https://digibug.ugr.es/handle/10481/115056', platform: 'digibug', label: { es: 'DIGIBUG', en: 'DIGIBUG' } },
        ],
      },
      {
        id: 'surviving-limbo-immobility-2026',
        year: '2026',
        type: 'article',
        title: 'Surviving the limbo of supervening immobility: family strategies after the Spanish-Moroccan border closure',
        lang: 'en',
        authors: {
          es: 'Lucía Granda, Rita Sobczyk y Rosa M. Soriano-Miras',
          en: 'Lucía Granda, Rita Sobczyk and Rosa M. Soriano-Miras',
        },
        venueItalic: 'Mobilities',
        venueRest: {
          es: ', pp. 1–19.',
          en: ', pp. 1–19.',
        },
        links: [
          { url: 'https://doi.org/10.1080/17450101.2026.2672945', label: { es: 'DOI', en: 'DOI' } },
          { url: 'https://digibug.ugr.es/handle/10481/115051', platform: 'digibug', label: { es: 'DIGIBUG', en: 'DIGIBUG' } },
        ],
      },
      {
        id: 'economia-circular-inditex-2026',
        year: '2026',
        type: 'article',
        title: {
          es: 'Economía Circular y Comunicación Corporativa en el Sector Textil: Análisis Longitudinal de Inditex (2015–2023)',
          en: 'Circular Economy and Corporate Communication in the Textile Sector: Longitudinal Analysis of Inditex (2015–2023)',
        },
        lang: { es: 'es', en: 'en' },
        authors: {
          es: 'Francisco Castillo-Eslava, Rosa M. Soriano-Miras y Antonio Trinidad-Requena',
          en: 'Francisco Castillo-Eslava, Rosa M. Soriano-Miras and Antonio Trinidad-Requena',
        },
        venueItalic: 'International and Multidisciplinary Journal of Social Sciences (RIMCIS)',
        venueRest: {
          es: ', vol. 15, núm. 1, pp. 1–29.',
          en: ', Vol. 15, No. 1, pp. 1–29.',
        },
        links: [
          { url: 'https://doi.org/10.17583/rimcis.16055', label: { es: 'DOI', en: 'DOI' } },
          { url: 'https://digibug.ugr.es/handle/10481/115063', platform: 'digibug', label: { es: 'DIGIBUG', en: 'DIGIBUG' } },
        ],
      },
    ],
  },
  {
    id: 'software',
    heading: { es: 'Software', en: 'Software' },
    items: [
      {
        id: 'indice-coherencia-normativa',
        year: '2026',
        type: 'software',
        title: 'Pipeline de Análisis Normativo Automatizado',
        lang: 'es',
        authors: {
          es: 'Manuel Freire Ferrando (dir. Rosa María Soriano Miras y Harlan Koff)',
          en: 'Manuel Freire Ferrando (supervised by Rosa María Soriano Miras and Harlan Koff)',
        },
        venueRest: {
          es: 'v1.0.0 · Licencia MIT · Universidad de Granada',
          en: 'v1.0.0 · MIT Licence · University of Granada',
        },
        summary: {
          es: 'Flujo de trabajo con modelos de lenguaje y embeddings para medir la coherencia entre textos normativos y marcos de sostenibilidad.',
          en: 'LLM and embeddings pipeline for measuring alignment between regulatory texts and sustainability frameworks.',
        },
        links: [
          { url: 'https://github.com/simropaugr/indice-coherencia-normativa', platform: 'github', label: { es: 'GitHub', en: 'GitHub' } },
          { url: 'https://github.com/simropaugr/indice-coherencia-normativa/blob/main/CITATION.cff', label: { es: 'CITATION.cff', en: 'CITATION.cff' } },
        ],
      },
    ],
  },
  {
    id: 'libros',
    heading: { es: 'Libros', en: 'Books' },
    items: [
      {
        id: 'economia-global-localizada-2023',
        year: '2023',
        type: 'book',
        title: 'La economía global localizada: entre los lugares de producción y consumo',
        lang: 'es',
        authors: {
          es: 'Rosa María Soriano Miras, Antonio Trinidad Requena y Francisco Barros Rodríguez (eds.)',
          en: 'Rosa María Soriano Miras, Antonio Trinidad Requena and Francisco Barros Rodríguez (eds.)',
        },
        venueRest: {
          es: 'Centro de Investigaciones Sociológicas (CIS).',
          en: 'Centro de Investigaciones Sociológicas (CIS).',
        },
        links: [
          { url: 'https://doi.org/10.5477/cis/ac.54.327', label: { es: 'DOI', en: 'DOI' } },
          { url: 'https://zenodo.org/records/21670851', platform: 'zenodo', label: { es: 'Zenodo', en: 'Zenodo' } },
        ],
      },
    ],
  },
];
