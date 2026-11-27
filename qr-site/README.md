# Katauro QR

Proyecto Next.js independiente para `https://katauro.com/qr`.

## Desarrollo

```bash
npm ci
npm run dev
```

Vista local: `http://localhost:3001/qr`.

## Exportación y publicación

`npm run build` genera `out/`. El servidor de `katauro.com` utiliza CloudLinux Passenger y una regla de Apache que deja pasar los archivos y directorios existentes. Para desplegar esta exportación sin cambiar el `.htaccess` principal:

1. Ejecuta `npm run build` y `python scripts/package_cpanel.py`.
2. En cPanel, crea `public_html/qr` y sube allí `artifacts/katauro-qr-cpanel.zip`.
3. Extrae el ZIP **dentro de `public_html/qr`**. `index.html`, `.htaccess`, `logo.svg`, `social-card.png`, `sitemap.xml`, `fondo.webp` y `_next/` deben quedar directamente en esa carpeta; evita `public_html/qr/out/` o `public_html/qr/qr/`.
4. Comprueba `https://katauro.com/qr`, el modal, los enlaces y recursos de `/qr/_next/` antes de distribuir el QR.

El `.htaccess` incluido en `out/` desactiva Passenger solo para esta carpeta; el sitio principal conserva su configuración. La página QR no necesita proceso Node en producción.

Los QR imprimibles están en `artifacts/`; codifican `https://katauro.com/qr`. Las direcciones y los enlaces de Google Maps siguen visibles si los mapas incrustados no cargan. El catálogo enlaza al servicio externo El Yerro.

Para regenerar SVG y PNG: `python scripts/generate_qr.py` (requiere Pillow). `scripts/qrcodegen.py` es la biblioteca de Project Nayuki con licencia MIT incluida en el archivo.

## SEO y verificación después de publicar

- `npm run assets:seo` regenera `social-card.png` (1200 × 630), `logo.png` y los iconos a partir del fondo y logotipo del proyecto. Los archivos generados ya están incluidos; ejecuta ese comando solo si cambian los recursos de marca.
- La canónica y `og:url` son `https://katauro.com/qr/` por defecto, porque la página se sirve desde el directorio `public_html/qr`. Comprueba la redirección real de `https://katauro.com/qr`, `/qr/` y las variantes `www`. Si la URL final es otra, compila de nuevo con `$env:QR_CANONICAL_URL = 'https://katauro.com/qr'` (PowerShell) antes de generar el ZIP. La URL codificada en el QR impreso permanece `https://katauro.com/qr`.
- Comprueba que `https://katauro.com/qr/social-card.png`, `https://katauro.com/qr/sitemap.xml` y los iconos respondan correctamente. Prueba la tarjeta con un validador Open Graph y la página con la inspección de URL de Search Console.
- Revisa `https://katauro.com/robots.txt` y el sitemap **en la raíz del dominio** con quien administre la web principal. Permite el rastreo de `/qr/` e incorpora la URL canónica al sitemap raíz o registra `https://katauro.com/qr/sitemap.xml` en Search Console. No coloques un `robots.txt` dentro de `public_html/qr`: los rastreadores consultan el de la raíz del host.
- Tras publicar, solicita la indexación y revisa los informes de cobertura. El marcado `Organization` solo contiene nombre, URL, logotipo y perfiles sociales; los datos de tiendas se muestran en la página, sin añadir horarios ni coordenadas no confirmados al marcado.
