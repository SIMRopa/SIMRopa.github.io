# SIMROPA

Web bilingüe (ES/EN) del proyecto de investigación PID2023-148791NB-I00 de la Universidad de Granada. Astro genera HTML estático con soporte para GitHub Pages.

## Estructura

- **Inicio** (`/` y `/en/`): Vídeo del proyecto a todo el ancho y título oficial, últimas noticias (si las hay), últimas publicaciones, equipo, «En redes» (si hay contenido; ver más abajo) y canales (GitHub, Zenodo, DIGIBUG, Instagram y YouTube).
- **Proyecto** (`/proyecto/` y `/en/project/`): Texto breve redactado a partir del resumen registrado en la Agencia Estatal de Investigación: punto de partida con la hipótesis, objetivos y metodología (`aei` en `src/content.ts`).
- **Publicaciones** (`/publicaciones/` y `/en/publications/`): Publicaciones científicas vinculadas al PID, software en abierto, obra de referencia previa y repositorios (`src/publications.ts`). Cada entrada lleva un bloque `cite` (autores o editores con apellidos y nombre, revista o libro, volumen, número, páginas, editorial y DOI) con el que se generan la cita APA 7 y el BibTeX del botón «Citar» (`src/citation.ts`). Un enlace con `fullText` se muestra como «Texto completo», el botón principal; usar `'preprint'` si el archivo es el manuscrito enviado y no la versión publicada. Los nombres de autores del equipo enlazan a su ficha según `teamAuthorAliases`: si alguien firma con una variante nueva del nombre, se añade ahí.
- **Noticias** (`/noticias/` y `/en/news/`): Se añaden en `src/news.ts`, que explica el formato con un ejemplo. Mientras la lista esté vacía, la sección no existe: no se genera la página ni aparece en el menú ni en la portada. Con la primera noticia aparece todo en los dos idiomas, y en la portada se muestran las tres más recientes. Cada noticia puede llevar una imagen destacada opcional: se deja la foto original en `src/assets/news/` y al compilar se recorta a 3:2 y se optimiza. Solo noticias reales y validadas por el equipo.
- **Aviso de idioma**: La web no cambia de idioma sola. En la versión española, si el navegador no incluye el español entre sus idiomas, aparece abajo un aviso discreto que ofrece la misma página en inglés; en la inglesa, si el idioma preferido del navegador es el español, se ofrece la española. Al cerrarlo o al elegir idioma se recuerda la elección en el navegador (`localStorage`, sin cookies ni envío de datos) y no vuelve a salir.
- **Tema claro, automático y oscuro** (`ThemeSwitch.astro`, en la cabecera y en el menú móvil): un botón que pasa al siguiente modo con cada clic. «Automático» sigue al sistema y es lo que se ve si no se elige nada o no hay JavaScript. Los colores del oscuro están en `src/styles/dark.css`, que solo redefine las variables de `site.css`; el script de `Layout.astro` decide cuándo se aplican, antes de pintar la página. La elección se recuerda en el navegador (`simropa-theme`). Al añadir algo nuevo, usa las variables de color (`--bg`, `--raised`, `--ink`, `--muted`, `--line`, `--action`…), nunca un color fijo, y compruébalo en los dos temas. Con el oscuro activo se avisa a la extensión Dark Reader (`darkreader-lock`) para que no vuelva a cambiar los colores. Si cambias `--bg`, cambia también los `theme-color` de `Layout.astro`.
- **CON&PRO** (`/conpro/` y `/en/conpro/`): Trayectoria previa de la línea de investigación (objeto, Fundación BBVA 2017, 5 proyectos anteriores, equipo internacional de 23 personas, 9 libros y 11 artículos).
- **Equipo** (`/equipo/` y `/en/team/`): Directorio y fichas individuales con institución, ORCID, sus publicaciones en SIMROPA (según `teamAuthorAliases`) y paso a la ficha anterior y siguiente.
- **Contacto** (`/contacto/` y `/en/contact/`): Contacto institucional de la investigadora principal.
- **Error 404** (`src/pages/404.astro`): GitHub Pages sirve un único archivo para toda la web, así que incluye los dos idiomas y muestra el que corresponda a la dirección. Textos en `lost`, en `src/content.ts`.
- **Privacidad y cookies** (`/privacidad/` y `/en/privacy/`, enlazada en el pie): La web no usa cookies propias ni analítica y no recoge datos. El único contenido de terceros que puede guardar cookies es el reproductor de YouTube. Un aviso general (`CookieNotice.astro`), una franja fina al pie de la pantalla en todas las páginas, deja aceptar o rechazar con botones iguales, como pide la guía de cookies de la AEPD (mayo de 2024). Aceptadas, los vídeos arrancan al primer clic; rechazadas, se abren en YouTube; sin elegir, pulsar reproducir lleva al aviso y el vídeo empieza al aceptar. Si un bloqueador oculta el aviso, el vídeo se abre en YouTube, como si se hubieran rechazado. La elección se guarda en `localStorage` (`simropa-cookies`, 24 meses como máximo) y se cambia en esta página.
- **Añadir otro elemento con cookies** (un mapa, analítica…): cárgalo solo a través de `src/consent.ts` (la cabecera del archivo explica cómo), sube `VERSION` para volver a preguntar y actualiza los textos de `CookieNotice.astro` y `PrivacyPage.astro`. Si tiene otra finalidad, como la analítica, hace falta un panel para elegir por finalidad.

## Redes en la portada (YouTube e Instagram)

La fila «En redes» de la portada se rellena sola. Cada día a las 06:17 UTC, la tarea `.github/workflows/social.yml` ejecuta `scripts/update-social.mjs`, que guarda los datos en `src/data/social.json` y las miniaturas en `public/social/`. Si hay algo nuevo, lo sube al repositorio y vuelve a publicar la web. También se puede lanzar a mano desde GitHub: Actions → «Actualiza las redes en la web» → Run workflow. En local: `node scripts/update-social.mjs`.

- **YouTube**: los 3 últimos vídeos del canal, leídos de su feed público (sin claves). El vídeo de la cabecera no se repite.
- **Instagram**: las 6 últimas publicaciones y reels, leídos con la API oficial. Solo funciona con un token (ver abajo); sin él, la fila muestra únicamente YouTube.
- Las miniaturas se sirven desde la propia web: al abrir la portada no se conecta nada con YouTube ni con Meta. Los vídeos se reproducen en la propia web si se aceptan las cookies (ver «Privacidad y cookies»); las publicaciones de Instagram enlazan a Instagram.
- Si una fuente falla un día, se conserva lo último guardado. Si no hay nada que mostrar, la fila no aparece.
- Para ocultar un vídeo o una publicación concreta, añadir su id a `HIDDEN` al principio de `scripts/update-social.mjs`.

### Activar Instagram (una sola vez)

1. La cuenta @simropa.ugr tiene que ser profesional: en la app, Configuración → Tipo de cuenta y herramientas → Cambiar a cuenta profesional (Creador o Empresa). Es gratis.
2. En [Meta for Developers](https://developers.facebook.com/), crear una app con el caso de uso de Instagram «Gestionar mensajes y contenido en Instagram» (API con inicio de sesión de Instagram). En Roles de la app → Roles → Evaluadores de Instagram, añadir simropa.ugr y aceptar la invitación en Instagram (Configuración → Apps y sitios web → Invitaciones de evaluador).
3. En la app, Instagram → Configuración de la API con inicio de sesión de Instagram → Generar identificadores de acceso → añadir la cuenta → Generar token.
4. En GitHub, en el repositorio: Settings → Secrets and variables → Actions → New repository secret. Nombre `IG_ACCESS_TOKEN`; valor, el token. No enviarlo por correo ni mensajería.
5. Para que el token no caduque (dura 60 días): crear un [token de GitHub de grano fino](https://github.com/settings/personal-access-tokens/new) solo para este repositorio, con el permiso «Secrets: Read and write», y guardarlo como secreto `SECRETS_PAT`. Con él, la tarea renueva cada día el token de Instagram. Sin él, habrá que repetir el paso 3 y 4 cada dos meses.

La web solo lee las publicaciones: no puede publicar nada en la cuenta.

## Previsualización

Con Node 24 o posterior, ejecutar `npm ci` y `npm run dev`. `npm run build` genera la web en `dist/`. `npm run preview` sirve esa compilación.

Los textos están en `src/content.ts` y las fichas y enlaces institucionales en `src/project.ts`. Los dos idiomas comparten las mismas plantillas; la cabecera y el pie son `SiteHeader.astro` y `SiteFooter.astro`. Por defecto, la dirección de publicación es `https://simropa.github.io/` y el flujo de GitHub Actions está en `.github/workflows/pages.yml`. `sharp` (dependencia de desarrollo) solo lo usa el script de redes para generar las miniaturas.

## Registro interno de recursos y licencias

- Miniaturas de redes (`public/social/*`): generadas automáticamente a partir de las publicaciones propias del proyecto en YouTube e Instagram.
- Póster del vídeo (`public/video/*`) e imagen para redes (`public/og-simropa.jpg`): miniatura del vídeo propio del proyecto «Recuperar el poder sobre lo que vestimos» ([YouTube](https://www.youtube.com/watch?v=BXCN2S1LhVE)), recortada y comprimida.
- Tipografía: Archivo Variable vía Fontsource (SIL Open Font License 1.1).
- Iconos de plataformas: Simple Icons (Instagram, YouTube, ORCID), GitHub Brand Toolkit, Zenodo y Biblioteca de la UGR (DIGIBUG).
- Logotipos de financiación: [guía oficial de comunicación de la AEI](https://www.aei.gob.es/ayudas-concedidas/comunicacion-publicidad-ayudas-concedidas).
