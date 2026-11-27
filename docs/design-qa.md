# Revisión visual · Katauro

**Resultado: passed**

## Capturas y entorno

- Referencia: `Design-reference-2.png`, dirección visual seleccionada para esta implementación, 1536 × 1024.
- Implementación: captura visual del navegador Codex In-app Browser en `http://localhost:3000/`, viewport 1536 × 1024. La captura se revisó inline durante esta tarea; la interfaz de navegador no permitió guardarla como archivo del proyecto.
- Revisión móvil: viewport 390 × 844.

## Hallazgos finales

- La cabecera, división del hero, paleta marfil y verde azulado, tipografía sans y márgenes del catálogo siguen la referencia seleccionada.
- El primer pliegue muestra el hero y las tres primeras luminarias. La primera tarjeta comienza cerca del mismo punto que en la referencia.
- El modelo de fibras naturales rota, admite exploración manual y cambia entre tres acabados. El visor se puede ampliar.
- Las fichas de Trama Natural, Cúpula Brass y Gota Minimal muestran modelos 3D distintos para fibras, cúpula y cono; las demás fichas conservan fotografía de producto.
- La búsqueda, categorías, orden, fichas de producto, favoritos y navegación móvil responden. La categoría elegida queda reflejada en la URL.
- A 390 px no aparece desbordamiento horizontal; los controles del menú y del catálogo siguen siendo alcanzables.
- No se observaron errores de consola durante la revisión. Three.js/R3F emite un aviso de deprecación de `THREE.Clock` en modo desarrollo.

## Iteraciones

1. **P1 — Jerarquía del primer pliegue:** se eliminó la franja de beneficios repetida y se redujo la altura del hero para que la colección aparezca antes.
2. **P1 — Catálogo:** filtros y búsqueda se agruparon junto al encabezado; se ajustaron los márgenes, el ancho de contenido y la proporción de las fotos para acercarse a la referencia.
3. **P2 — Visor 3D:** la pantalla se reconstruyó con fibras verticales, aros estructurales y un perfil más cilíndrico; se reajustaron escala y posición. Las fichas de tres productos incluyen geometrías 3D propias.
4. **P2 — Adaptación móvil:** se comprobó menú, acabado y distribución a 390 × 844; se mantuvieron controles táctiles grandes y estados accesibles.

## Validación

- `npm run build`: completado correctamente después de añadir las geometrías 3D de las fichas.
- Interacciones revisadas en el navegador: filtro de categoría, búsqueda, apertura y cierre de ficha, navegación móvil y cambio de acabado.
