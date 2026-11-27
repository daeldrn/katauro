# Reglas SEO permanentes de Katauro

Estas reglas se aplican a toda ruta, componente y migración de contenido de Katauro. El dominio canónico previsto es `https://www.katauro.com`; se configura con `NEXT_PUBLIC_SITE_URL` en cada entorno. Desarrollo local debe usar `http://localhost:3000`. No publicar una URL de prueba como canónica.

## 1. Metadatos por página

- Cada ruta pública indexable define un título único, claro y descriptivo, además de una descripción propia que resume el contenido real.
- Usar `Metadata` y `generateMetadata` del App Router. No insertar etiquetas `title`, `description`, canonical u Open Graph manualmente dentro de componentes.
- Definir `metadataBase` una sola vez en el layout raíz. Usar `title` legible, sin repetir palabras clave ni crear títulos genéricos.
- Añadir Open Graph y Twitter cuando la página tenga una imagen representativa. Usar imágenes propias, accesibles, pertinentes y con texto alternativo descriptivo.
- Cada página pública debe definir una URL canónica absoluta o relativa al `metadataBase`.

## 2. URLs, canónicas e indexación

- Las rutas de páginas principales y fichas de luminarias deben ser estables, descriptivas, en minúsculas y sin parámetros de seguimiento.
- La página de catálogo tiene como canónica `/catalogo`. Las variantes `?categoria=` filtran la interfaz, pero no crean páginas SEO distintas.
- Toda luminaria con contenido propio debe disponer de una ruta individual renderizada en servidor y un enlace rastreable desde el catálogo.
- Rutas de autenticación, callback, confirmación, recuperación, búsqueda interna, estados temporales y errores no deben indexarse. Para autenticación, conservar acceso de rastreo para que se pueda leer `noindex`.
- Entornos de preview deben usar autenticación o `noindex`; jamás deben aparecer en el sitemap de producción.
- Al reemplazar URLs indexadas, inventariarlas y añadir redirecciones permanentes 301 hacia el equivalente más cercano. No redirigir todas las rutas a la portada ni mantener cadenas o ciclos.

## 3. Rastreo y sitemap

- `src/app/robots.ts` controla las directivas de rastreo y anuncia el sitemap absoluto del dominio configurado.
- `src/app/sitemap.ts` incluye únicamente páginas públicas canónicas, artículos publicados y fichas accesibles. Excluye auth, callbacks, filtros parametrizados y rutas inexistentes.
- Mantener la política robots alineada con `noindex`: no bloquear rutas cuya etiqueta `noindex` deba leer el buscador.
- Tras desplegar, verificar dominio en Google Search Console, enviar sitemap y revisar cobertura y errores.

## 4. Contenido y semántica

- Una página tiene un H1 principal que describe su asunto; los subtítulos siguen un orden lógico sin saltos arbitrarios.
- Redactar para ayudar a quien busca información. No añadir relleno, repeticiones de palabras clave, afirmaciones no verificadas ni contenido generado solo para posicionar.
- Los artículos deben tener autoría o responsable editorial verificable cuando corresponda, fecha real visible y contenido sustantivo. Fechas y especificaciones deben reflejar datos fuente.
- Usar enlaces internos con texto comprensible: catálogo ↔ ficha, artículos relacionados y páginas de contacto/legal. No depender únicamente de botones que abren modales para exponer contenido.
- Añadir alt útil a imágenes informativas. Para imágenes decorativas, usar alt vacío. No repetir el mismo texto en alt y pie sin motivo.
- Mantener precios, disponibilidad, dimensiones, materiales, dirección y horarios sincronizados con información comercial comprobada.

## 5. Datos estructurados

- Usar JSON-LD solo para información visible y comprobada en la página. Mantener datos estructurados sincronizados con el contenido visible.
- Organización puede incluir nombre, URL y logotipo oficiales. Añadir dirección, teléfono, perfiles sociales, ofertas, reseñas y horarios solo tras verificar sus destinos y vigencia.
- Las fichas pueden describir productos; no añadir `Offer`, precio, moneda, stock, valoración o reseñas hasta que estén confirmados y visibles.
- Los artículos pueden declarar `Article`/`BlogPosting` solo con titular, imagen y fechas editoriales reales. Validar JSON-LD con las herramientas de Google antes de publicar.
- Serializar JSON-LD de forma segura y escapar `<` para evitar que el contenido cierre la etiqueta `script`.

## 6. Imágenes y rendimiento

- Preferir `next/image`, tamaños responsivos, dimensiones conocidas y formatos eficientes. Mantener `alt` fiel al contenido de la imagen.
- Cargar con prioridad solo la imagen principal que aparece en el primer pliegue. No priorizar galerías completas.
- Cargar 3D, GSAP y módulos pesados bajo demanda; proveer fotografías alternativas. El SEO y el contenido principal no deben depender de WebGL o JavaScript cliente.
- Evitar CLS reservando proporciones; optimizar LCP en móvil, fuentes y scripts. Respetar `prefers-reduced-motion`.
- Medir Core Web Vitals con páginas desplegadas y datos de campo cuando estén disponibles; Lighthouse local sirve para diagnóstico, no sustituye métricas de campo.

## 7. Checklist para cada página nueva

- [ ] Título y descripción únicos, útiles y fieles al contenido.
- [ ] URL estable y canónica correcta; variantes parametrizadas sin duplicación.
- [ ] Open Graph/Twitter e imagen compartible cuando proceda.
- [ ] Un H1 claro, encabezados ordenados, texto legible y enlaces internos rastreables.
- [ ] Alt, carga y proporción correctos en todas las imágenes.
- [ ] Estado de indexación correcto (`index` o `noindex`) y sin bloqueo contradictorio en robots.
- [ ] Sitemap incluye la ruta pública; datos estructurados solo si son verificables.
- [ ] Móvil, teclado, rendimiento y contenido principal comprobados sin depender de animación/3D.
- [ ] La compilación y una comprobación de HTML confirman metadatos y canonical.

## 8. Migración y seguimiento

Antes de sustituir el sitio actual, exportar/inventariar sus URL desde Search Console, analytics y rastreo del dominio. Mapear cada URL antigua a su equivalente, conservar contenido relevante y desplegar 301 en la misma publicación que la nueva web. Confirmar el dominio preferido y HTTPS, enviar sitemap y supervisar 404, redirecciones, canónicas elegidas, indexación y consultas en Search Console.

## Estado implementado

- Sitemap y robots dinámicos con el dominio configurado por entorno.
- Canónicas y metadatos sociales en páginas públicas, artículos y fichas.
- Rutas renderizadas en servidor para las 16 luminarias, con metadatos y enlaces desde las tarjetas; el modal continúa como acceso rápido.
- Autenticación marcada `noindex` sin bloquear el rastreo.
- Redirecciones permanentes para las rutas antiguas verificadas `/dashboard/home`, `/dashboard/blog` y `/dashboard/team`.
- Los datos estructurados actuales no declaran precios, disponibilidad, direcciones ni reseñas sin confirmación.

La auditoría de indexación real, métricas de campo y el inventario final de URLs antiguas requieren dominio publicado y acceso a Search Console. Las rutas históricas adicionales deben añadirse al mapa de redirecciones cuando se verifiquen.
