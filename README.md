# Katauro · Luminarias

Sitio multipágina de Katauro creado con Next.js, React, Three.js, React Three Fiber y Motion.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). Para generar la versión optimizada, ejecuta `npm run build`.

## Páginas

- `/`: portada de la marca con banner fotográfico, colección destacada e historias.
- `/catalogo`: catálogo independiente con filtros por categoría, favoritos locales y fichas interactivas. Trama Natural, Cúpula Brass y Gota Minimal incluyen una vista 3D en su ficha.
- `/blog`: artículos filtrables por tema, con páginas de lectura en `/blog/[slug]`.
- `/equipo`: enfoque del estudio, valores e información de contacto.
- `/terminos` y `/privacidad`: información sobre el uso del catálogo y las interacciones del sitio.

Las fotografías de `Img/` se sirven desde `public/images/`. La interfaz comparte navegación, pie, indicador de progreso, animaciones al entrar en pantalla, estados de carga y diseño adaptable. Respeta la preferencia de movimiento reducido.

El contenido de equipo evita nombres o perfiles no verificados. Los textos de términos y privacidad describen el funcionamiento de esta versión del sitio; antes de publicarla como canal oficial, Katauro debe confirmar sus condiciones comerciales y legales.

## Herramientas para trabajar con Codex

Se instalaron estas [Agent Skills oficiales de Vercel](https://github.com/vercel-labs/agent-skills) en la configuración personal de Codex:

- `vercel-react-best-practices`: rendimiento de React y Next.js.
- `vercel-composition-patterns`: componentes reutilizables y organización del estado.
- `web-design-guidelines`: accesibilidad, interacción y calidad de la interfaz.

El servidor MCP `react-bits` está configurado en `~/.codex/config.toml` y arranca el MCP oficial de shadcn con este proyecto como directorio de trabajo. El registro `@react-bits` está definido en `components.json`. La conexión se comprobó mediante el protocolo MCP: listado de herramientas, lectura de registros y búsqueda de `TiltedCard`.

Las skills estarán disponibles en el siguiente turno. Reinicia Codex para cargar el nuevo servidor MCP. Puedes pedir: «Busca tarjetas y galerías en @react-bits para el catálogo de Katauro».

Este proyecto usa TypeScript y CSS convencional: al elegir componentes de React Bits, prioriza la variante `TS-CSS`. Los componentes se deben adaptar a la paleta, tipografía y movimiento reducido del sitio. El MCP permite consultar también los bloques de `@shadcn`; las plantillas de React Bits Pro requieren una licencia independiente.

Referencias: [React Bits MCP](https://reactbits.dev/get-started/mcp) · [Configuración de shadcn para Codex](https://ui.shadcn.com/docs/mcp#codex).
