import type { Language } from './project';

export interface ConproProject {
  year: string;
  code?: string;
  title: string;
  lang: 'es' | 'en';
  summary: Record<Language, string>;
  url?: string;
}

export interface ConproMember {
  name: string;
  affiliation: Record<Language, string>;
  bio: Record<Language, string>;
  photo: { src: string; width: number; height: number };
  email?: string;
  orcid?: string;
  web?: string;
  cvUrl?: string;
}

export interface ConproBook {
  title: string;
  lang: 'es' | 'en' | 'fr';
  publisher: string;
  url: string;
  cover?: { src: string; width: number; height: number };
}

export interface ConproArticle {
  title: string;
  lang: 'es' | 'en';
  journal: string;
  url: string;
}

export const conproArchiveUrl = 'https://conpro-ugr.github.io/';
export const sej129Url = 'https://problemassociales.ugr.es/datos_inicio/';

export const conproCopy = {
  es: {
    pageTitle: 'CON&PRO',
    lead: 'Los actores sociales en los lugares de producción y consumo. Trayectoria previa del equipo investigador.',
    archiveNoticeText: 'Esta página recoge información sin actualizar del proyecto anterior CON&PRO. Es posible que algunos datos del equipo, como sus centros, cargos o correos, hayan cambiado desde entonces.',
    navLabel: 'Secciones de CON&PRO',
    sections: {
      line: 'Línea de investigación',
      projects: 'Proyectos anteriores',
      team: 'Equipo',
      books: 'Libros y capítulos',
      articles: 'Artículos',
    },
    lineHeading: 'Los actores sociales en los lugares de producción y consumo',
    lineParagraphs: [
      'El objeto principal de esta línea de investigación es analizar las relaciones sociales que se originan entre los lugares de producción manufacturera y los lugares donde la sociedad de consumo se encuentra más desarrollada.',
      'Se ha hecho uso de una perspectiva comparada y multisituada, utilizando metodologías mixtas de investigación, incluyendo la ciencia de datos y poniendo el foco principalmente en el sector textil. Por una parte, se han analizado los lugares de producción tras la relocalización industrial de las empresas del Norte en el Sur Global, incidiendo de manera especial en la situación fronteriza. Por otra parte, se han estudiado los hábitos de compra de los consumidores en el Norte Global, analizando las pautas de compra presenciales y virtuales del producto textil en las grandes cadenas de producción con tienda.',
    ],
    archiveLink: 'Consultar web archivada',
    projectLink: 'Ficha en Fundación BBVA',
    teamIntroPrefix: 'La mayoría de las personas investigadoras pertenecen al Grupo de Investigación ',
    teamIntroGroup: '«Los problemas sociales en Andalucía (SEJ 129)»',
    teamIntroSuffix: '. También forman parte del equipo investigadores de la Universidad de Lille y Grenoble en Francia, CUNY en EE. UU., Wilfrid Laurier University en Canadá y El Colegio de la Frontera Norte (Colef) en México.',
    links: { email: 'Correo', orcid: 'ORCID', web: 'Web', cv: 'CV' },
    archiveLabel: 'Archivo',
    simropaProfile: 'En SIMROPA',
  },
  en: {
    pageTitle: 'CON&PRO',
    lead: 'Social actors in places of production and consumption. Prior research track record of the team.',
    archiveNoticeText: 'This page preserves archived information from the previous CON&PRO project. Some team details, such as affiliations, roles, or email addresses, may have changed since then.',
    navLabel: 'CON&PRO sections',
    sections: {
      line: 'Research line',
      projects: 'Previous projects',
      team: 'Team',
      books: 'Books and chapters',
      articles: 'Articles',
    },
    lineHeading: 'Social actors in places of production and consumption',
    lineParagraphs: [
      'The main goal of this research line is to analyse the social relationships formed between manufacturing locations and places where consumer society is most developed.',
      'The team adopted a comparative, multi-sited perspective combining mixed social research methods and data science, with a primary focus on the textile sector. On the one hand, it examined sites of production following the industrial relocation of Global North firms to the Global South, paying particular attention to border regions. On the other hand, it studied consumer shopping habits in the Global North, analysing both in-store and online purchasing patterns across major apparel chains.',
    ],
    archiveLink: 'Visit archived website',
    projectLink: 'BBVA Foundation record',
    teamIntroPrefix: 'Most researchers belong to the research group ',
    teamIntroGroup: '“Social Problems in Andalusia (SEJ 129)”',
    teamIntroSuffix: '. The team also includes scholars from the Universities of Lille and Grenoble Alpes in France, CUNY in the United States, Wilfrid Laurier University in Canada, and El Colegio de la Frontera Norte (Colef) in Mexico.',
    links: { email: 'Email', orcid: 'ORCID', web: 'Website', cv: 'CV' },
    archiveLabel: 'Archive',
    simropaProfile: 'In SIMROPA',
  },
} as const;

/** Personas de CON&PRO que hoy forman parte del equipo de SIMROPA: enlazan a su ficha actual. */
export const conproInSimropa: Record<string, string> = {
  'Antonio Trinidad Requena': 'antonio-trinidad-requena',
  'Rosa María Soriano Miras': 'rosa-maria-soriano-miras',
  'Francisco Barros Rodríguez': 'francisco-barros-rodriguez',
  'Juan Francisco Bejarano Bella': 'juan-francisco-bejarano-bella',
  'Philippe Cardon': 'philippe-cardon',
  'Andrés Cobo de Guzmán Medina': 'andres-cobo-de-guzman-medina',
  'Adolfo J. Torres Rodríguez': 'adolfo-jose-torres-rodriguez',
};

export const conproProjects: ConproProject[] = [
  {
    year: '2017',
    code: 'BBVA 2017-2',
    title: 'Deslocalización industrial y pautas de compra de prendas de vestir en el norte global: Los casos de Europa y Norteamérica',
    lang: 'es',
    summary: {
      es: 'Aprobado en el marco de las ayudas a equipos de investigación científica (economía y sociedad digital) de la Fundación BBVA, convocatoria de 2017. IP: Antonio Trinidad.',
      en: 'Funded under the 2017 BBVA Foundation Grants for Scientific Research Teams (Digital Economy and Society). PI: Antonio Trinidad.',
    },
    url: 'https://www.fbbva.es/equipo/deslocalizacion-industrial-pautas-compra-prendas-vestir-norte-global-los-casos-europa-norteamerica-luco/',
  },
  {
    year: '2013',
    code: 'CSO2013-140646-P',
    title: 'Reconstruir el campo de las regiones no fronterizas en la relocalización industrial y la migración: los casos de Marruecos y México',
    lang: 'es',
    summary: {
      es: 'Plan Nacional de Investigación del Ministerio de Ciencia e Innovación de España, convocatoria de 2013. IP: Antonio Trinidad y Rosa Soriano.',
      en: 'Spanish National Research Plan, Ministry of Science and Innovation (2013 call). PIs: Antonio Trinidad and Rosa Soriano.',
    },
  },
  {
    year: '2010',
    code: 'CSO2010-16112',
    title: 'Relocalización industrial e inmigración: el papel de la industria exportadora en los países de origen (Marruecos y México)',
    lang: 'es',
    summary: {
      es: 'Plan Nacional de Investigación del Ministerio de Ciencia e Innovación, convocatoria de 2010. IP: Antonio Trinidad.',
      en: 'Spanish National Research Plan, Ministry of Science and Innovation (2010 call). PI: Antonio Trinidad.',
    },
  },
  {
    year: '2007',
    code: 'SSHRC',
    title: 'A Transatlantic Comparison of the Impact of Gender and Export Processing Work Experience on International Labour Migration',
    lang: 'en',
    summary: {
      es: 'Financiado por el programa The International Opportunities Fund del Social Sciences and Humanities Research Council (SSHRC) en Canadá (2007). IP: Kathryn Kopinak.',
      en: 'Funded by the International Opportunities Fund of the Social Sciences and Humanities Research Council (SSHRC) in Canada (2007). PI: Kathryn Kopinak.',
    },
  },
  {
    year: '2006',
    code: 'UC MEXUS',
    title: 'Gender Differences in the Immigration of Maquila Employees',
    lang: 'en',
    summary: {
      es: 'Patrocinado por la convocatoria del University of California Institute for Mexico and the United States (red de Universidades de California). IP: Kathryn Kopinak y Rosa Soriano.',
      en: 'Sponsored by the University of California Institute for Mexico and the United States (UC MEXUS). PIs: Kathryn Kopinak and Rosa Soriano.',
    },
  },
];

export const conproTeam: ConproMember[] = [
  {
    name: 'Antonio Trinidad Requena',
    affiliation: { es: 'Universidad de Granada', en: 'University of Granada' },
    bio: {
      es: 'Catedrático del Departamento de Sociología (UGR). Director del Grupo de Investigación Problemas Sociales en Andalucía. Decano de la Facultad de Ciencias Políticas y Sociología (UGR). Líneas: problemas sociales, glocalización, educación, evaluación de organizaciones y programas.',
      en: 'Professor in the Department of Sociology (UGR), Director of the Social Problems in Andalusia research group, and Dean of the Faculty of Political Science and Sociology. Research: social problems, glocalisation, education, and programme evaluation.',
    },
    photo: { src: '/conpro/cv/antonio-trinidad.webp', width: 240, height: 293 },
    email: 'atrinida@ugr.es',
    orcid: '0000-0002-3075-0983',
  },
  {
    name: 'Rosa María Soriano Miras',
    affiliation: { es: 'Universidad de Granada', en: 'University of Granada' },
    bio: {
      es: 'Profesora Titular del Departamento de Sociología (UGR). Investiga en el campo de la sociología de las migraciones, glocalización y género.',
      en: 'Associate Professor in the Department of Sociology (UGR). Research focuses on sociology of migration, glocalisation, and gender.',
    },
    photo: { src: '/conpro/cv/rosa-soriano-miras.webp', width: 240, height: 293 },
    email: 'rsoriano@ugr.es',
    orcid: '0000-0001-8296-2382',
  },
  {
    name: 'Francisco Entrena Durán',
    affiliation: { es: 'Universidad de Granada', en: 'University of Granada' },
    bio: {
      es: 'Catedrático de Universidad. La globalización es una de sus líneas prioritarias de investigación.',
      en: 'Full Professor at the University of Granada, focusing primarily on globalisation studies.',
    },
    photo: { src: '/conpro/cv/paco-entrena.webp', width: 240, height: 293 },
    email: 'fentrena@ugr.es',
    cvUrl: 'https://www.ugr.es/~fentrena/CV.pdf',
  },
  {
    name: 'Carolina Bank Muñoz',
    affiliation: { es: 'The City University of New York', en: 'The City University of New York' },
    bio: {
      es: 'Tow Professor of Sociology en Brooklyn College y CUNY Graduate Center. Autora de Building Power From Below: Chilean Workers Take on Walmart (2017) y coeditora de Walmart in the Global South (2018).',
      en: 'Tow Professor of Sociology at Brooklyn College and the CUNY Graduate Center. Author of Building Power From Below: Chilean Workers Take on Walmart (2017) and co-editor of Walmart in the Global South (2018).',
    },
    photo: { src: '/conpro/cv/carolina-bank-munoz.webp', width: 240, height: 293 },
    email: 'cbmunoz@brooklyn.cuny.edu',
  },
  {
    name: 'Francisco Barros Rodríguez',
    affiliation: { es: 'Universidad de Jaén', en: 'University of Jaén' },
    bio: {
      es: 'Doctor en Ciencias Sociales. Miembro del grupo de investigación «Problemas Sociales en Andalucía» (UGR) y profesor del área de Sociología de la Universidad de Jaén.',
      en: 'PhD in Social Sciences. Member of the Social Problems in Andalusia research group (UGR) and lecturer in Sociology at the University of Jaén.',
    },
    photo: { src: '/conpro/cv/francisco-barros.webp', width: 240, height: 293 },
    email: 'fbarros@ujaen.es',
    orcid: '0000-0002-3528-0511',
  },
  {
    name: 'Juan Francisco Bejarano Bella',
    affiliation: { es: 'Universidad de Jaén / UGR', en: 'University of Jaén / UGR' },
    bio: {
      es: 'Profesor del Departamento de Sociología. Investiga en el campo de la sociología ambiental, agroecología y estudios rurales.',
      en: 'Lecturer in Sociology. Research focuses on environmental sociology, agroecology, and rural studies.',
    },
    photo: { src: '/conpro/cv/juan-francisco-bejarano.webp', width: 240, height: 293 },
    email: 'jbejarano@ugr.es',
  },
  {
    name: 'Pablo Bravo Medina',
    affiliation: { es: 'Universidad de Granada', en: 'University of Granada' },
    bio: {
      es: 'Graduado en Estadística y Máster en Ciencia de Datos e Ingeniería de Computadores (UGR), especializado en análisis de datos aplicado al consumo en el sector de la moda.',
      en: 'BSc in Statistics and MSc in Data Science and Computer Engineering (UGR), specialising in data analysis applied to fashion consumption.',
    },
    photo: { src: '/conpro/cv/pablo-bravo.webp', width: 240, height: 293 },
    email: 'pbm95@correo.ugr.es',
  },
  {
    name: 'Mª Ángeles Calvo Alba',
    affiliation: { es: 'Universidad de Granada', en: 'University of Granada' },
    bio: {
      es: 'Socióloga e investigadora. Cofundadora y Fieldwork Manager de Equality Research en investigación social y de mercados.',
      en: 'Sociologist and researcher. Co-founder and Fieldwork Manager at Equality Research in social and market research.',
    },
    photo: { src: '/conpro/cv/angeles-calvo.webp', width: 240, height: 293 },
    email: 'acalvoalba@ugr.es',
  },
  {
    name: 'Philippe Cardon',
    affiliation: { es: 'Université de Lille', en: 'University of Lille' },
    bio: {
      es: 'Profesor Titular. Investiga en sociología de la alimentación y del consumo: cambios en los hábitos de consumo, políticas públicas y movimientos de reforma del consumo.',
      en: 'Associate Professor researching the sociology of food and consumption, changing consumer habits, and public consumption policy.',
    },
    photo: { src: '/conpro/cv/philippe-cardon.webp', width: 188, height: 160 },
    email: 'philippe.cardon@univ-lille.fr',
  },
  {
    name: 'Carlos Felipe Centelles García',
    affiliation: { es: 'IE University', en: 'IE University' },
    bio: {
      es: 'Sociólogo especialista en investigación social y de mercados. Ha trabajado para IMRC (Canadá), UC3M, UCLM y el departamento de Market Insights & Brand de IE University.',
      en: 'Sociologist specialising in social and market research, with experience at IMRC (Canada), UC3M, UCLM, and IE University Market Insights & Brand.',
    },
    photo: { src: '/conpro/cv/carlos-felipe-centelles.webp', width: 240, height: 293 },
  },
  {
    name: 'Andrés Cobo de Guzmán Medina',
    affiliation: { es: 'Universidad Grenoble Alpes', en: 'Université Grenoble Alpes' },
    bio: {
      es: 'Profesor Titular en la Universidad Grenoble Alpes. Investiga el cambio social y los retos de las sociedades complejas (Passages XX-XXI, Lyon 2 y SEJ 311, UJA).',
      en: 'Associate Professor at Université Grenoble Alpes, researching social change and challenges in complex societies.',
    },
    photo: { src: '/conpro/cv/andres-cobo.webp', width: 240, height: 293 },
    web: 'http://www.sciencespo-grenoble.fr/membres/cobo-de-guzman-andres/',
  },
  {
    name: 'Rocío Fajardo',
    affiliation: { es: 'Universidad de Granada', en: 'University of Granada' },
    bio: {
      es: 'Doctoranda en Ciencias Sociales (UGR). Investiga en género, migraciones, relaciones laborales y el impacto de lo global en lo local a través del género.',
      en: 'Doctoral researcher in Social Sciences (UGR), studying gender, migration, labour relations, and local impacts of globalisation.',
    },
    photo: { src: '/conpro/cv/rocio-fajardo.webp', width: 240, height: 293 },
    email: 'rozioff@ugr.es',
  },
  {
    name: 'José Manuel García Moreno',
    affiliation: { es: 'Universidad de Granada', en: 'University of Granada' },
    bio: {
      es: 'Doctor en Sociología y profesor del Departamento de Sociología (UGR). Líneas: mercado de trabajo, política, juventud y redes sociales.',
      en: 'PhD in Sociology and lecturer at UGR. Research areas: labour markets, politics, youth, and social networks.',
    },
    photo: { src: '/conpro/cv/jose-garcia-moreno.webp', width: 240, height: 293 },
    email: 'josemgar@ugr.es',
  },
  {
    name: 'Ignacio García Valdecasas',
    affiliation: { es: 'Universidad de Valladolid', en: 'University of Valladolid' },
    bio: {
      es: 'Doctor en Sociología. Especialista en modelos basados en agentes, análisis de redes sociales, teoría de juegos, sociología analítica, organizaciones y sociología política.',
      en: 'PhD in Sociology specialising in agent-based modelling, social network analysis, game theory, analytical sociology, and organisational sociology.',
    },
    photo: { src: '/conpro/cv/ignacio-garcia.webp', width: 240, height: 293 },
    email: 'joseignacio.garcia-valdecasas@uva.es',
  },
  {
    name: 'José Antonio Garrido Jiménez',
    affiliation: { es: 'Universidad de Granada', en: 'University of Granada' },
    bio: {
      es: 'Graduado en Sociología (UGR) y especialista en investigación social aplicada y análisis de datos (CIS). Tesis doctoral sobre procesos de producción y consumo de prendas de vestir Norte-Sur Global.',
      en: 'Sociologist (UGR) and specialist in applied social research and data analysis (CIS), researching North-South garment production and consumption.',
    },
    photo: { src: '/conpro/cv/jose-antonio-garrido.webp', width: 240, height: 293 },
    email: 'jose.garrido95@gmail.com',
  },
  {
    name: 'Esther Igorra',
    affiliation: { es: 'Universidad de Málaga / UGR', en: 'University of Málaga / UGR' },
    bio: {
      es: 'Graduada en Trabajo Social (UMA) y Máster en Problemas Sociales (UGR). Doctoranda en Ciencias Sociales en la Universidad de Granada con contrato FPU.',
      en: 'Graduate in Social Work (UMA) and MA in Social Problems (UGR). Doctoral researcher in Social Sciences (FPU fellowship, UGR).',
    },
    photo: { src: '/conpro/cv/esther-igorra.webp', width: 240, height: 293 },
    email: 'ecanillas@ugr.es',
  },
  {
    name: 'Federico López Capra',
    affiliation: { es: 'Universidad de Granada', en: 'University of Granada' },
    bio: {
      es: 'Graduado en Sociología por la UGR y doctorando con contrato FPU en el Departamento de Sociología.',
      en: 'Graduate in Sociology (UGR) and FPU doctoral researcher in the Department of Sociology.',
    },
    photo: { src: '/conpro/cv/federico-lopez.webp', width: 240, height: 293 },
    email: 'fedelo@ugr.es',
  },
  {
    name: 'Basem Mahmud',
    affiliation: { es: 'Universidad Libre de Berlín', en: 'Freie Universität Berlin' },
    bio: {
      es: 'Investigador postdoctoral en la Universidad de Granada con una beca Marie Skłodowska-Curie (MSCA-IF). Investiga estudios de migración y sociología de las emociones.',
      en: 'Postdoctoral researcher (MSCA-IF fellow at UGR) working on migration studies and the sociology of emotions.',
    },
    photo: { src: '/conpro/cv/basem-mahmud.webp', width: 240, height: 293 },
    email: 'basem@ugr.es',
  },
  {
    name: 'Veronica Manlow',
    affiliation: { es: 'Brooklyn College (CUNY)', en: 'Brooklyn College (CUNY)' },
    bio: {
      es: 'Investiga sobre el mercado laboral en el sector del lujo. Editora de Global Fashion Brands (2014) y The Fashion Business Reader (2019); organizadora de la conferencia In Pursuit of Luxury.',
      en: 'Researches labour markets in the luxury fashion sector. Editor of Global Fashion Brands (2014) and The Fashion Business Reader (2019); organiser of the In Pursuit of Luxury conference.',
    },
    photo: { src: '/conpro/cv/veronica-manlow.webp', width: 130, height: 130 },
    email: 'vmanlow@brooklyn.cuny.edu',
  },
  {
    name: 'Rafael Martínez Martín',
    affiliation: { es: 'Universidad de Granada', en: 'University of Granada' },
    bio: {
      es: 'Profesor Titular de Universidad y Doctor en Sociología. Líneas: análisis de mercados de trabajo, intervención laboral y bienestar social.',
      en: 'Associate Professor and PhD in Sociology focusing on labour market analysis, employment intervention, and social welfare.',
    },
    photo: { src: '/conpro/cv/rafael-martinez-martin.webp', width: 240, height: 293 },
    email: 'rmmartin@ugr.es',
  },
  {
    name: 'Marlene Solís Pérez',
    affiliation: { es: 'El Colegio de la Frontera Norte (Tijuana, México)', en: 'El Colegio de la Frontera Norte (Tijuana, Mexico)' },
    bio: {
      es: 'Sus principales líneas de investigación son género, trabajo y fronteras. Miembro del Sistema Nacional de Investigadores de México desde 2008.',
      en: 'Researches gender, labour, and borders. Member of Mexico’s National System of Researchers (SNI) since 2008.',
    },
    photo: { src: '/conpro/cv/marlene-solis.webp', width: 240, height: 293 },
    email: 'msolis@colef.mx',
    orcid: '0000-0003-1796-3025',
  },
  {
    name: 'Adolfo J. Torres Rodríguez',
    affiliation: { es: 'Universidad de Granada', en: 'University of Granada' },
    bio: {
      es: 'Doctor en Sociología, especializado en Sociología del Medio Ambiente y profesor del Departamento de Sociología de la Universidad de Granada.',
      en: 'PhD in Sociology specialising in Environmental Sociology, lecturer in the Department of Sociology at UGR.',
    },
    photo: { src: '/conpro/cv/adolfo-torres.webp', width: 240, height: 293 },
    email: 'atorresr@ugr.es',
  },
  {
    name: 'Juan Miguel Valdera Gil',
    affiliation: { es: 'Universidad de Granada', en: 'University of Granada' },
    bio: {
      es: 'Docente en el Departamento de Sociología (UGR). Especialista en la antigua URSS y el legado soviético, globalización y cadenas globales de valor en la moda.',
      en: 'Lecturer in the Department of Sociology (UGR), specialising in post-Soviet studies, globalisation, and global value chains in fashion.',
    },
    photo: { src: '/conpro/cv/juan-miguel-valdera.webp', width: 240, height: 293 },
    email: 'valgil@ugr.es',
  },
];

export const conproBooks: ConproBook[] = [
  {
    title: 'La cadena global de valor en las prendas de vestir: de los lugares de producción a los lugares de consumo',
    lang: 'es',
    publisher: 'Tecnos',
    url: 'https://www.tecnos.es/ficha.php?id=6492629&pageid=4',
    cover: { src: '/conpro/publications/libro1.webp', width: 200, height: 282 },
  },
  {
    title: 'Localized Global Economies on the Northern Borderlands of Mexico and Morocco',
    lang: 'en',
    publisher: 'Palgrave Macmillan',
    url: 'https://www.palgrave.com/gp/book/9783319965888',
    cover: { src: '/conpro/publications/libro2.webp', width: 210, height: 289 },
  },
  {
    title: 'Gender Transitions Along Borders: The Northern Borderlands of Mexico and Morocco',
    lang: 'en',
    publisher: 'Routledge / Taylor & Francis',
    url: 'https://www.taylorfrancis.com/books/e/9781315584089',
    cover: { src: '/conpro/publications/libro3.webp', width: 200, height: 314 },
  },
  {
    title: 'Social Problems in Southern Europe: A Comparative Assessment',
    lang: 'en',
    publisher: 'Edward Elgar',
    url: 'https://www.e-elgar.com/shop/gbp/social-problems-in-southern-europe-9781789901429.html',
    cover: { src: '/conpro/publications/publicacion-03.webp', width: 240, height: 371 },
  },
  {
    title: 'Emotions and Belonging in Forced Migration: Syrian Refugees and Asylum Seekers',
    lang: 'en',
    publisher: 'Routledge',
    url: 'https://www.routledge.com/Emotions-and-Belonging-in-Forced-Migration-Syrian-Refugees-and-Asylum-Seekers/Mahmud/p/book/9781032018607',
  },
  {
    title: 'Territoriality and Migration in the E.U. Neighbourhood',
    lang: 'en',
    publisher: 'Springer',
    url: 'https://www.springer.com/gp/book/9789400767447',
    cover: { src: '/conpro/publications/libro5.webp', width: 225, height: 342 },
  },
  {
    title: 'Le travail mondialisé au Maghreb',
    lang: 'fr',
    publisher: 'IRD Éditions',
    url: 'https://www.editions.ird.fr/produit/567/9782709927604/Le%20travail%20mondialise%20au%20Maghreb',
    cover: { src: '/conpro/publications/libro6.webp', width: 240, height: 366 },
  },
  {
    title: 'Marcos de análisis de los problemas sociales',
    lang: 'es',
    publisher: 'Catarata',
    url: 'https://www.catarata.org/libro/marcos-de-analisis-de-los-problemas-sociales_45666/',
    cover: { src: '/conpro/publications/libro7.webp', width: 240, height: 361 },
  },
  {
    title: 'Fronteras comparadas: desarrollo, trabajo y migración',
    lang: 'es',
    publisher: 'Tinta Roja',
    url: 'http://tintaroja.com.mx/index.php?m=9&e_id=1807&l_id=1818',
    cover: { src: '/conpro/publications/libro8.webp', width: 237, height: 359 },
  },
];

export const conproArticles: ConproArticle[] = [
  {
    title: 'Water Resources and Textile Maquilas in Tehuacán',
    lang: 'en',
    journal: 'International Journal of Water Resources Development (Taylor & Francis)',
    url: 'https://www.tandfonline.com/doi/abs/10.1080/07900627.2019.1618248?journalCode=cijw20&',
  },
  {
    title: 'The Wellbeing of Moroccan Immigrants in Spain: A Composite Indicator',
    lang: 'en',
    journal: 'Social Indicators Research (Springer)',
    url: 'https://link.springer.com/article/10.1007/s11205-019-02215-8',
  },
  {
    title: 'Employment Conditions in the Export Industry of Northern Morocco',
    lang: 'en',
    journal: 'International Labour Review (Wiley)',
    url: 'https://onlinelibrary.wiley.com/doi/abs/10.1111/ilr.12108',
  },
  {
    title: 'La economía global localizada en el norte de Marruecos',
    lang: 'es',
    journal: 'Revista Española de Investigaciones Sociológicas (REIS)',
    url: 'http://www.reis.cis.es/REIS/jsp/REIS.jsp?opcion=articulo&ktitulo=2562&autor=ANTONIO+TRINIDAD+REQUENA%2C+ROSA+M.++SORIANO-MIRAS%2C+FRANCISCO++BARROS+RODR%CDGUEZ%2C+KATHRYN++KOPINAK%2C+JENNA++HENNEBRY',
  },
  {
    title: 'Mercados de trabajo en regiones fronterizas y no fronterizas de México',
    lang: 'es',
    journal: 'Estudios Fronterizos (UABC)',
    url: 'http://ref.uabc.mx/ojs/index.php/ref/article/view/661',
  },
  {
    title: 'Intersectionality Applied to the Study of Global Economy: The Case of Workers in Relocated Industries in Morocco',
    lang: 'en',
    journal: 'Third World Thematics (Taylor & Francis)',
    url: 'https://www.tandfonline.com/doi/abs/10.1080/23802014.2019.1622441?journalCode=rtwt20&',
  },
  {
    title: 'La globalización y la crisis del estado-centrismo como contexto de los actuales liderazgos políticos',
    lang: 'es',
    journal: 'Intersticios Sociales',
    url: 'http://www.intersticiossociales.com/index.php/is/article/view/258',
  },
  {
    title: 'La posición geopolítica marroquí como frontera vertical de la Unión Europea',
    lang: 'es',
    journal: 'CienciaUAT',
    url: 'http://www.revistaciencia.uat.edu.mx/index.php/CienciaUAT/article/view/857',
  },
  {
    title: 'Trabajadores pobres en España. El contexto de la crisis económica como marco para comprender la desigualdad',
    lang: 'es',
    journal: 'Papeles de Población (UAEMex)',
    url: 'https://rppoblacion.uaemex.mx/article/view/8880',
  },
  {
    title: 'Public Involvement as the Present Challenge and Management Strategy to Face Future Challenges (Case Study)',
    lang: 'en',
    journal: 'International Journal of Conservation Science',
    url: 'http://www.ijcs.uaic.ro/public/IJCS-17-23_Bejarano-Bella.pdf',
  },
  {
    title: 'El efecto de la estructura de las redes sociales sobre el acceso de los individuos al mercado laboral',
    lang: 'es',
    journal: 'Revista Internacional de Sociología (CSIC)',
    url: 'http://revintsociologia.revistas.csic.es/index.php/revintsociologia/article/view/529',
  },
];
