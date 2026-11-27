# Sistema de diseño Katauro

Este documento fija los criterios visuales que deben seguir las nuevas páginas y componentes. La referencia principal es la web viva de Katauro y los prototipos `Imagen de ChatGPT 16 oct 2026, 15_17_11.png` (portada) y `Imagen de ChatGPT 16 oct 2026, 15_17_44.png` (catálogo). `Design-reference-2.png` sirve como apoyo para controles y presentación del producto.

## Dirección

- Sensación: cálida, artesanal, contemporánea, luminosa y editorial; seguir composición, fotografía, navegación y proporción de espacios de los prototipos.
- Prioridad de color: fondos claros; teal como color de marca en controles, enlaces, navegación activa y acciones; latón en pequeños detalles; tinta cálida para lectura.
- Evitar negro puro, grandes superficies carbón, gradientes oscuros, exceso de sombras, cromados de vidrio o glass aplicado a toda tarjeta.
- Mantener títulos, descripciones y contenido de tarjetas alineados a la izquierda.

## Paleta de cuatro colores

| Rol | Token CSS | Valor | Uso |
|---|---|---|---|
| Neutro | `--color-neutral` | `#F7F5F0` | Fondo general cálido |
| Base | `--color-base` | `#117C7C` | Marca, navegación, CTA, enlaces y estados activos |
| Contraste | `--color-contrast` | `#30322D` | Texto principal y lectura |
| Acento | `--color-accent` | `#AB7841` | Detalles editoriales y pequeños acentos |

Colores de superficie derivados: `--paper-deep: #EEEAE2`, `--surface: #FFFEFA`, `--teal-dark: #0D686A`, `--teal-soft: #D9ECE9`, `--muted: #76736C`, `--line: #DEDBD4`. No introducir colores de marca nuevos sin documentar el motivo.

## Tipografía

- La página original de Katauro declara `Montserrat, sans-serif` en el cuerpo y los títulos, verificado con sus estilos calculados en navegador el 5 de noviembre de 2026.
- Usar Montserrat en títulos, texto y controles, con fallback `Aptos`, `Segoe UI`, `sans-serif`. No sustituir la tipografía del logotipo dibujado por una fuente de texto.
- Pesos permitidos: 300, 400, 500, 600 y 700. Reservar 600–700 para títulos/acciones y 300–500 para texto.
- Escala: cuerpo 16px como base; títulos de sección aproximadamente 1.618× el cuerpo; título principal fluido, con saltos de línea pensados para cada ancho. Evitar titulares enormes que aparten el catálogo del primer pliegue.

## Espaciado, formas y estructura

- Usar múltiplos de 4px: 4, 8, 16, 24, 32 y sus múltiplos superiores.
- Contenedor de lectura entre 720–880px; contenedor de catálogo hasta 1200px.
- Separar claramente encabezado, contenido y CTA; sostener el mismo ritmo entre las rutas.
- Radio de control: píldora solo para filtros/acciones compactas. Radio de tarjeta y panel: 12px. No redondear cada bloque por igual.
- Imágenes de producto grandes, recortadas con intención y sin superponer controles al texto.

## Enlaces y acciones de navegación

- Las acciones de navegación y descubrimiento, como «Iniciar sesión», «Explorar luminarias» y «Conoce nuestro estudio», usan texto y una flecha de trazo en el teal principal (`--teal`).
- Presentarlas sin fondo ni borde de botón; al pasar el cursor, mostrar una línea inferior teal y una separación ligeramente mayor entre el texto y la flecha. Usar `.mp-text-link` o el estilo equivalente de `.mp-header-login`.
- Mantener un nombre accesible, foco visible y un área táctil suficiente, también en el menú móvil. Usar enlaces reales para acciones que llevan a otra página.

## Glassy

- Usar vidrio con moderación en superficies sobrepuestas: cabecera fija, barra de filtros o controles flotantes.
- Superficie clara traslúcida (blanco cálido con 72–88% de opacidad), `backdrop-filter` de 12–18px, borde blanco de bajo contraste y sombra teñida sutilmente con verde/teal.
- Los modales y paneles flotantes comparten `.mp-glass-panel` y, cuando oscurecen el fondo, `.mp-glass-backdrop`; sus zonas de lectura mantienen contraste suficiente y el botón de cierre conserva foco visible.
- No poner párrafos extensos sobre fondos traslúcidos. Las fichas y formularios conservan superficie opaca suficiente para lectura.
- Definir siempre una alternativa opaca con `@supports not`; el contenido debe seguir distinguiéndose sin desenfoque.

## Interacción y movimiento

- Hover: elevación leve o zoom contenido de imagen; foco de teclado visible con contorno teal.
- Transiciones ordinarias de 160–240ms; entradas de sección hasta 600ms. Evitar movimiento decorativo continuo.
- Respetar `prefers-reduced-motion`. No depender del color solamente para indicar foco, selección o estado.
- Skeletons con tonos derivados de la paleta y animación discreta; estados vacíos y error deben mantener el mismo lenguaje visual.
- La portada conserva siempre el banner fotográfico. Su entrada usa Motion y un paralaje corto (máximo 32px) en la fotografía; el destello ámbar no tapa texto ni controles.
- La escena editorial de materiales usa GSAP + ScrollTrigger con desplazamiento natural, sin fijar ni bloquear la página. GSAP se carga cuando el bloque se acerca al viewport.
- El catálogo usa Motion para transiciones de filtro y respuesta de favoritos. El zoom de imágenes es moderado y solo responde al hover donde existe puntero.
- Las imágenes de equipo y artículo usan entradas suaves y un desplazamiento vertical de hasta 14px durante el scroll. El contenido de lectura permanece estable.
- El 3D usa Three.js y React Three Fiber únicamente dentro de tres fichas compatibles y después de pulsar «Ver en 3D». La foto real aparece primero. Mostrar la indicación «Modelo ilustrativo» y ofrecer volver a la foto, reiniciar la vista y controlar la luz.
- Con movimiento reducido, cancelar paralaje, secuencia de scroll, rotación y `Float` del modelo. El Canvas usa renderizado bajo demanda cuando está quieto; si WebGL falla, conservar la foto y un mensaje claro.

## Responsive y accesibilidad

- Diseñar primero para contenido real a 390px y ampliar a tablet y escritorio; evitar desbordamiento horizontal.
- Mantener mínimo 44px para controles táctiles y permitir que los filtros se envuelvan.
- Mantener contraste WCAG AA para texto normal y grande; confirmar combinaciones reales, especialmente teal sobre marfil y blanco sobre teal.
- Imágenes con `alt` útil, formularios etiquetados, botones con nombre accesible, navegación por teclado, encabezados en orden y foco visible.

## Componentes y referencias

- Los prototipos de Katauro y la web viva tienen prioridad sobre referencias externas.
- Referencias secundarias: [Next.js Commerce en 21st.dev](https://news.21st.dev/%40larsen66/templates/vercel-nextjs-commerce) para composición del catálogo, [Product Feature Card](https://docs.21st.dev/%40kavikatiyar/components/product-feature-card) para interacción de producto y [Content Grid Section](https://mcp.21st.dev/%40felipemenezes098/components/content-04) para bloques editoriales.
- Adaptar esos patrones a fotografía, paleta y tipografía Katauro; no importar colores o tratamientos que sustituyan el estilo de marca.

## Verificación de cambios visuales

Antes de cerrar una revisión, comprobar en navegador inicio, catálogo, blog, artículo, equipo, contacto, términos, privacidad y estados de carga/error a 1440px y 390px. Confirmar que no hay overflow, que las imágenes y textos se recortan con intención, que los estados activos/focus son visibles y que el glass conserva legibilidad.
