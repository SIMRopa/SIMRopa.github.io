# Dirección visual «Hilo»

Web muy limpia, con mucho aire y la tipografía como protagonista. La personalidad sale de dos cosas reales del proyecto: los colores del logotipo y el bordado del vídeo. Nada de ilustraciones de relleno ni fotografías genéricas.

## Rasgo propio: la puntada

- Una línea de pespunte coral (`--stitch`: trazos de 12 px y huecos de 10 px, 2,5 px de grosor) separa las secciones de la portada y cierra la cabecera de las páginas interiores.
- Es el único adorno del sistema. No se usa como subrayado, marco ni fondo. En la 404 dibuja la ruta de la prenda sobre el mapa.

## Color

- Tres modos: claro, automático (el del sistema, por defecto) y oscuro. Lo que sigue describe el claro.
- Fondo blanco `#FFFFFF`. Pie y bloques de contacto en papel `#F6F6F3`.
- Tinta: azul marino del logotipo `#102552` para texto y botones. Texto secundario `#5A6475`. Filetes `#DFE3E8`.
- Coral `#E2475E` solo para la puntada, el subrayado activo de la navegación, el botón de reproducir y el color de los subrayados al pasar el cursor. Para el foco del teclado se usa `#C0354F`.
- Teal, menta y lima aparecen solo dentro del logotipo.

### Modo oscuro: «Hilo de noche»

- La misma web de noche: azul vaquero profundo `#0C142A` (no negro), tinta clara `#E6EBF5`, texto secundario `#A5B1C7` y filetes `#34446B`. No es una inversión de colores: cada uno está elegido y medido (texto a 6:1 o más; WCAG AA pide 4,5:1).
- Las superficies se aclaran al elevarse: fondo → pie y bloques en papel `#121C37` → botones, avisos y tarjetas `#192543` → selección `#213053`.
- La puntada sube a `#F2647A` para conservar su viveza. El botón principal se invierte: fondo claro `#D3DEF6` con letra azul marino.
- No cambian el logotipo, el botón de reproducir sobre el póster ni los logotipos de financiación, que van tal como los publica cada entidad. Los retratos, portadas y miniaturas bajan un 10 % de brillo; el póster del vídeo principal, no.
- Al imprimir, siempre en claro.
- El selector es un botón con icono, del mismo tamaño y trazo que el del idioma. Sin desplegable: cada clic pasa al siguiente modo y el primero lleva al contrario de lo que se ve. Nunca lleva texto visible, tampoco en el menú móvil ni al pasar el ratón.

## Tipografía

- Archivo Variable (una sola fuente, autoalojada y precargada, `font-display: optional`).
- Titulares con peso 600 y tracking negativo moderado (hasta −0,04 em en el título de portada). Nada de pesos extremos.
- Texto de lectura con peso 400, interlineado de 1,6 y medida máxima de unos 62 caracteres.

## Composición

- Portada:
  1. El vídeo, a sangre y casi a pantalla completa, nada más pasar la cabecera (alto: la pantalla menos la franja de abajo, con tope de 38vw para que el recuadro de financiación incrustado en el póster quede fuera; en portátiles de poca altura baja a 28vw para no partir por la mitad el subtítulo del póster). Botón en píldora abajo a la derecha, alineado con la retícula (reproducir y duración). Al reproducir, el marco recupera el 16:9.
  2. Franja bajo el vídeo: el título oficial (pregunta y subtítulo), la mención de financiación y el botón «Información del proyecto».
  3. En móvil y tableta (hasta 52rem), el póster cambia a un primer plano del bordado sin los textos incrustados (`public/video/simropa-video-crop-*`), tan alto como deje la primera pantalla sin esconder la financiación (hasta cuadrado). La píldora va abajo a la izquierda con su texto y la franja se apila.
  4. Filas editoriales.
- Una sola retícula de secciones en toda la web (variables `--section-cols`, `--section-gap` y `--section-title` en `site.css`): el título en el tercio izquierdo y el contenido en los dos tercios derechos, con el mismo espacio entre columnas y el mismo tamaño de título que Equipo. El texto corrido se limita a medida de lectura dentro de su columna. Por debajo de 48rem todo se apila.
- En escritorio, solo en las secciones más altas que la pantalla, el título (con su entradilla, si la tiene) se queda fijo mientras se desplaza el contenido, para que la columna izquierda no quede vacía. En las secciones cortas (Contacto, palabras clave…) el título no se mueve. La cronología horizontal de CON&PRO tampoco, porque quedaría encima. La entradilla de una sección va bajo su título, no encima del contenido.
- Hay dos excepciones, con el título encima y el contenido a todo el ancho: la portada entera (filas `.row-stack`: últimas publicaciones en tres columnas con el enlace a todas a la derecha del título, equipo con las caras junto al texto, «En redes» con tres vídeos y seis miniaturas cuadradas de Instagram y los enlaces a los perfiles a la derecha del título) y la cronología de Proyectos anteriores en CON&PRO (cinco columnas unidas por un hilo horizontal; vertical por debajo de 64rem). En ellas el título no se queda fijo.
- Las páginas de varias secciones (portada, Proyecto, Contacto, CON&PRO) separan las secciones con la puntada coral. Los índices (Publicaciones y Equipo) solo con espacio.
- Orden de la portada: últimas noticias (solo si hay alguna, las tres más recientes), últimas publicaciones, equipo, canales. Hipótesis, objetivos y metodología viven solo en la página del proyecto.
- Botón principal rectangular (radio de 6 px) en azul marino. Los enlaces secundarios son texto subrayado con flecha.
- Se evitan los antetítulos («kickers»), las tarjetas con icono, las cifras destacadas, los números decorativos, las píldoras, los degradados y las sombras de adorno.

## Vídeo

Fachada ligera: póster propio en AVIF y WebP, y el reproductor de `youtube-nocookie.com` solo se carga al pulsar. Depende del aviso general de cookies: una franja fina al pie de la pantalla, texto gris pequeño y dos opciones de texto iguales; no tapa ni oscurece la página. Sin JavaScript, el enlace abre YouTube en una pestaña nueva.

## Página 404

El rastreador GPS que sigue la ropa ha perdido la señal de la página: un mapa en papel y blanco, la puntada coral como ruta y una tarjeta con el aviso y el botón a la portada. Usa la cabecera, el pie y los botones del resto de la web. La búsqueda dura dos segundos, se detiene sola y no se anima si se pide menos movimiento.

## Financiación (obligatorio)

- La guía de comunicación de la AEI exige la mención con texto y logotipos en todas las páginas y, en la portada, en la parte superior, visible sin desplazarse.
- En todas las páginas, la última línea del pie (`FundingNotice`, variante `footer`). En la portada, además, integrado en el bloque principal, a la izquierda del botón y bajo la puntada (variante `hero`), visible sin desplazarse en escritorio y móvil.
- Lo mínimo que pide la norma y nada más: logotipos oficiales (12 rem de ancho, 10,5 rem en móvil) y el texto oficial en letra pequeña gris, sin enlaces, iconos, fondos ni recuadros.
- Texto oficial para «Generación de Conocimiento» 2023: «Proyecto PID2023-148791NB-I00 financiado por MICIU/AEI/10.13039/501100011033 y por FEDER, UE».
