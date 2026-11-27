# Análisis de katauro.com

**Fecha de revisión:** 15 de octubre de 2026  
**Alcance:** revisión visual y funcional de la portada, galería, equipo, blog, acceso y contacto en navegador de escritorio. Las capturas reflejan la ejecución observada; no se enviaron formularios ni se inició sesión.

## Resumen

Katauro comunica bien su especialidad: luminarias de diseño fabricadas en Cuba. La marca, la fotografía cálida y el color turquesa forman una identidad reconocible. La portada tiene buen material para inspirar y presentar productos, y la navegación permite encontrar las secciones principales.

La brecha principal está entre interés y acción. «Adquirir» no produjo un cambio visible al probarlo en la portada; no se encontró una ficha de producto, precio, disponibilidad, carrito ni un flujo de pedido. La galería permite filtrar, pero durante esta revisión mantuvo tarjetas esqueleto al aplicar un filtro; la página de equipo mostró «Cargando...» en sus perfiles. El blog tiene una promesa editorial, aunque su ruta muestra productos y no artículos.

**Valoración general:** buena base de marca y contenido visual; experiencia de catálogo y conversión incompleta o poco fiable en el recorrido observado. Recomiendo resolver primero las acciones de compra/consulta y los estados de carga; después, ordenar el catálogo y reforzar accesibilidad, SEO y móvil.

## Recorrido y capturas

1. **Portada — salud: buena presentación, CTA por verificar.** El titular, el producto y el botón destacan; el botón «Adquirir» no cambió la pantalla cuando se pulsó. El carrusel presenta otros dos botones deshabilitados en el estado observado. La captura inicial muestra una sola posición del carrusel.

   ![Portada de Katauro con el carrusel de Esfera Vintage](./01-inicio.png)

2. **Catálogo — salud: estructura útil, carga inestable.** Las categorías están claras y se pueden seleccionar. La cuadrícula combina tarjetas grandes y pequeñas, pero quedaron bloques grises de carga visibles durante la captura.

   ![Galería con productos y tarjetas todavía en carga](./04-catalogo-productos.png)

3. **Filtro de mesa — salud: interacción reconocida, resultados no confirmados.** Al pulsar «Luminarias de mesa», la URL pasó a incluir `?page=1&category=Luminarias%20de%20mesa` y el botón quedó resaltado. Las tarjetas permanecieron como esqueletos durante la comprobación; no pude confirmar el resultado filtrado.

   ![Filtro de luminarias de mesa seleccionado](./10-filtro-mesa.png)

4. **Equipo — salud: contenido institucional presente, perfiles pendientes.** La página comunica el equipo, años de experiencia y cifras del negocio; la lista de personas permanecía en «Cargando...» en el árbol accesible.

   ![Página de equipo y cifras](./05-equipo.png)

5. **Blog — salud: contenido editorial no visible en esta ruta.** El encabezado promete consejos y documentación, pero el bloque principal se titula «Descubre más» y presenta productos; la captura mostró esqueletos. En la portada sí se enumeran publicaciones recientes, pero no confirmé un artículo individual desde esta ruta.

   ![Página de blog con el bloque principal aún en carga](./06-blog.png)

6. **Inicio de sesión — salud: formulario claro, flujo parcial.** Se ven campos para correo y contraseña, acceso con Google, recuperación y registro. El botón de acceso aparece deshabilitado mientras los campos están vacíos. No introduje credenciales; no confirmé recuperación ni registro.

   ![Formulario de inicio de sesión](./07-login.png)

7. **Contacto — salud: información completa, formulario mínimo.** El pie muestra dirección de tienda y fábrica, teléfono, horario, correo y redes. El formulario solo muestra un campo de mensaje; ese campo aparece sin nombre accesible en el árbol observado. No envié el formulario.

   ![Pie de página con contacto y formulario](./14-footer.png)

## Diseño visual y maquetado

- **Fortalezas:** marca consistente; turquesa y fondos claros; fotografías de ambiente que dan contexto al producto; jerarquía visible entre titular, descripción y acción; la barra superior permanece visible al desplazarse.
- **Portada:** el hero es atractivo y el texto tiene buen contraste sobre la fotografía oscurecida. El área inicial es alta y deja poco espacio para demostrar inventario antes del primer scroll. Conviene acompañar la inspiración con señales prácticas: disponibilidad en Cuba, fabricación propia, atención y cómo pedir.
- **Catálogo:** la disposición asimétrica da ritmo y permite destacar piezas. Hay abundante espacio vertical en la cabecera y los filtros forman una fila horizontal que queda cortada en el borde derecho de la captura; «Accesorios» apenas asoma. Debe existir un desbordamiento horizontal claramente indicado o un ajuste que envuelva las categorías.
- **Portada, categorías:** las tarjetas de categoría también se extienden horizontalmente y la cuarta queda recortada. Si el desplazamiento lateral es intencional, faltan señales visibles de que se puede desplazar; si no, hay que adaptar la cuadrícula al ancho disponible.
- **Carga y estabilidad:** las capturas de galería, blog y equipo registraron estados grises o «Cargando...». No se puede determinar desde la imagen si la causa es latencia, un servicio remoto o un fallo de datos. En cualquier caso, el diseño necesita límites de espera, mensaje de error, opción de reintentar y alternativa sin imagen para que la página no parezca vacía.
- **Responsive:** no pude verificar anchos móvil/tableta con la superficie disponible. Los recortes horizontales del escritorio justifican una revisión explícita en móvil y en teclado.

## Arquitectura observable y tecnología

**Lo comprobable desde el sitio:** hay una zona pública con rutas `/dashboard/home`, `/dashboard/team`, `/dashboard/galery` y `/dashboard/blog`, además de acceso en `/login/signin`. El filtro de categoría conserva su estado en parámetros de URL (`page`, `category`), lo que favorece enlaces compartibles si el estado se restaura correctamente. Las páginas públicas comparten navegación y pie. El acceso muestra una integración de Google y hay enlaces de correo, teléfono y redes.

**Lo que no se puede afirmar:** la carpeta local `Katauro` no contiene código fuente; el índice del repositorio solo devolvió un nodo `Project` y cero relaciones. Por ello no hay evidencia para afirmar framework, estructura de componentes, backend, base de datos, proveedor de hosting, CMS, analítica o estrategia de renderizado. Las rutas sugieren una aplicación web con navegación organizada por secciones, pero no identifican la tecnología.

**Lectura funcional:** el sitio mezcla presentación de marca, catálogo, contenido editorial y autenticación. En el recorrido público no apareció una ficha de producto ni una transacción. La venta parece depender de un contacto externo o de un área privada, pero eso no queda explicado en las llamadas a la acción.

## Funciones y herramientas visibles

| Función | Observación |
|---|---|
| Navegación pública | Inicio, equipo, luminarias y blog |
| Carrusel de portada | Tres mensajes de producto; dos acciones se vieron deshabilitadas |
| Galería | Categorías (mesa, pared, pie, techo, accesorios), paginación y filtro por URL |
| Contenido editorial | Publicaciones recientes se anuncian en inicio; ruta Blog observada presenta productos |
| Contacto | Campo de mensaje, teléfono, email, direcciones y horario |
| Acceso | Email/contraseña, Google, recuperación y registro visibles; flujo no probado con cuenta |
| Canales externos | WhatsApp, Facebook, Instagram, `mailto` y teléfono visibles |
| Compra | No se observó ficha, precio, inventario, carrito, checkout ni confirmación de pedido |

## Mejoras recomendadas, por prioridad

### Prioridad 0 — permitir que el visitante actúe

1. Definir el modelo de venta: si se compra en línea, crear ficha de producto con precio, variantes, medidas, materiales, disponibilidad, entrega y botón de pedido. Si la venta es por consulta, cambiar «Adquirir» por una acción funcional como «Consultar por WhatsApp» o «Solicitar cotización», con el producto identificado en el mensaje.
2. Hacer que todas las tarjetas y acciones lleven a un destino útil. No mostrar CTA deshabilitados sin explicar por qué; ocultarlos si el producto no está disponible o mostrar disponibilidad/aviso.
3. En la página de galería, ofrecer vista sin resultados, carga con límite, error con reintento y paginación operativa; probar que un enlace con categoría restaura categoría y resultados al abrirlo directamente.

### Prioridad 1 — mejorar claridad y confianza

4. Convertir Blog en una lista de artículos con fecha, extracto y enlace a cada artículo. Separar las recomendaciones de luminarias del contenido editorial.
5. En «Nuestro equipo», reemplazar el estado de carga perpetuo por perfiles o por un mensaje de indisponibilidad; hacer que las cifras tengan contexto verificable.
6. En portada, subir antes los productos/categorías y añadir señales de fabricación local, servicio, garantía y formas de pedido. Mantener el hero como inspiración, pero dar una ruta comercial clara desde el primer pliegue.
7. Reorganizar filtros para móvil: envolver en varias filas o usar un selector accesible con el filtro activo y la acción «Limpiar». Añadir cantidad de resultados y, si el catálogo crece, búsqueda y ordenación.

### Prioridad 2 — robustez, accesibilidad y rendimiento

8. Dar nombre accesible al campo de contacto; asociar etiquetas a los campos de login; añadir nombres a los iconos de redes; revisar foco de teclado, contraste, orden de encabezados, mensajes de validación y controles del carrusel. Esta revisión no sustituye una prueba completa de accesibilidad.
9. Para imágenes, usar tamaños responsivos y formatos modernos, reservar dimensiones para evitar saltos de layout, cargar de forma prioritaria solo el hero y aplicar carga diferida al resto sin dejar esqueletos indefinidos.
10. Hacer que producto, categorías y artículos tengan URL compartibles, metadatos y datos estructurados apropiados. Si la aplicación depende de renderizado solo cliente, evaluar renderizado de servidor o pre generación para las páginas públicas.
11. Medir eventos de categoría seleccionada, producto abierto y contacto iniciado; vigilar fallos de carga de catálogo y contenido con monitorización sintética. La arquitectura concreta debe decidirse al disponer del código fuente y conocer cómo se sirven los datos.

## Limitaciones de la revisión

Las capturas son de escritorio y de una sola sesión. No se comprobaron móvil/tableta, envío del formulario, autenticación real, registro, recuperación de contraseña, enlaces externos, rendimiento con métricas, código fuente, API, SEO técnico, lector de pantalla ni funcionamiento de compra. Los estados de carga persistentes describen lo observado en esta sesión y requieren repetición en otro entorno para determinar si son intermitentes.
