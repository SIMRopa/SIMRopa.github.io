# SIMROPA

Web bilingüe (ES/EN) del proyecto de investigación PID2023-148791NB-I00 de la Universidad de Granada. Astro genera HTML estático con soporte para GitHub Pages.

## Estructura

- **Inicio** (`/` y `/en/`): Título oficial, fotografía ilustrativa y directorio ordenado de repositorios y redes (GitHub, Zenodo, DIGIBUG, Portal UGR, Instagram y YouTube).
- **Proyecto** (`/proyecto/` y `/en/project/`): Resumen oficial registrado en la Agencia Estatal de Investigación (contexto, objetivos generales, hipótesis de partida, diseño metodológico y palabras clave).
- **Publicaciones** (`/publicaciones/` y `/en/publications/`): Publicaciones científicas vinculadas al PID, software en abierto, obra de referencia previa y repositorios (`src/publications.ts`).
- **CON&PRO** (`/conpro/` y `/en/conpro/`): Trayectoria previa de la línea de investigación (objeto, Fundación BBVA 2017, 5 proyectos anteriores, equipo internacional de 23 personas, 9 libros y 11 artículos).
- **Equipo** (`/equipo/` y `/en/team/`): Directorio y fichas individuales con ORCID y enlaces institucionales.
- **Contacto** (`/contacto/` y `/en/contact/`): Contacto institucional de la investigadora principal.

## Previsualización

Con Node 24 o posterior, ejecutar `npm ci` y `npm run dev`. `npm run build` genera la web en `dist/`. `npm run preview` sirve esa compilación.

Los textos están en `src/content.ts` y las fichas y enlaces institucionales en `src/project.ts`. Los dos idiomas comparten las mismas plantillas. Por defecto, la dirección de publicación es `https://simropa.github.io/` y el flujo de GitHub Actions está en `.github/workflows/pages.yml`.

## Registro interno de recursos y licencias

- Fotografía de portada (`public/intercambio-ropa.webp`): [Luba Glazunova en Unsplash](https://unsplash.com/photos/a-person-folds-clothes-on-a-table-jpa1f7Vn44M), bajo la [Unsplash License](https://unsplash.com/license) (no exige atribución visible en pantalla).
- Tipografía: Archivo Variable vía Fontsource (SIL Open Font License 1.1).
- Iconos de plataformas: Simple Icons (Instagram, YouTube, ORCID), GitHub Brand Toolkit, Zenodo y Biblioteca de la UGR (DIGIBUG).
- Logotipos de financiación: [guía oficial de comunicación de la AEI](https://www.aei.gob.es/ayudas-concedidas/comunicacion-publicidad-ayudas-concedidas).
