# Configuración de acceso de Katauro

El inicio de sesión usa cuentas propias de esta aplicación mediante Supabase Auth. Las cuentas de katauro.com no se importan ni se comparten.

## Variables locales

1. Crea un proyecto de Supabase.
2. Copia `.env.example` como `.env.local`.
3. En **Project Settings → API**, añade la Project URL y la clave pública `anon` (o `publishable`) a las variables `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Reinicia `npm run dev` después de guardar las variables. No pongas una clave `service_role` en variables `NEXT_PUBLIC_*`.

Mientras estas variables no existan, el sitio público sigue funcionando y las pantallas de acceso muestran el aviso de configuración pendiente.

## URL de retorno y correo

En **Authentication → URL Configuration**, configura la URL local `http://localhost:3000` y cada dominio de producción en **Site URL** y **Redirect URLs**. Permite las rutas de retorno `/auth/callback` para OAuth, confirmación y recuperación; puedes usar `http://localhost:3000/auth/callback` en desarrollo y el dominio real en producción.

Las pantallas usan estos flujos:

- Alta de cuenta: `/auth/callback?next=/catalogo` después de confirmar el correo.
- Recuperación: `/auth/callback?next=/auth/nueva-contrasena`, y luego retorno al catálogo al guardar.
- OAuth de Google: `/auth/callback?next=/catalogo`.
- Alternativa de verificación por plantilla OTP: `/auth/verificar`.

En **Authentication → Email Templates**, conserva el enlace de confirmación Supabase (`{{ .ConfirmationURL }}`) si usas el flujo normal. Para personalizar plantillas con token OTP, el enlace debe dirigir a `/auth/verificar?token_hash={{ .TokenHash }}&type=email` (para altas); usa `type=recovery` para recuperación.

Configura SMTP de producción en **Project Settings → Authentication → SMTP Settings** para que los correos lleguen con fiabilidad. La cuota de correo de prueba de Supabase sirve solo para desarrollo.

## Google OAuth

1. En Google Cloud Console crea un cliente OAuth de tipo aplicación web.
2. Añade los orígenes autorizados para `http://localhost:3000` y el dominio de producción.
3. Como URI de redirección autorizada en Google, copia la **Callback URL** mostrada por Supabase en **Authentication → Providers → Google** (suele tener el formato `https://<project-ref>.supabase.co/auth/v1/callback`).
4. Pega el Client ID y Client Secret de Google en el proveedor Google de Supabase y activa el proveedor.
5. Revisa que los dominios de retorno de la aplicación estén permitidos en Supabase.

No se guardan secretos de Google ni claves privadas en este repositorio. Los secretos OAuth viven en Supabase; el frontend solo utiliza la clave pública del proyecto.

## Referencias técnicas

- Cliente de navegador y servidor: `@supabase/ssr` y `@supabase/supabase-js`.
- `proxy.ts` renueva las cookies de sesión en Next.js 16 mediante `getClaims()` y no restringe las rutas públicas.
- Las sesiones se guardan en cookies; las acciones de inicio y salida se reflejan en la navegación.
- La pantalla de inicio redirige al catálogo. El catálogo y las demás páginas siguen disponibles sin autenticación.
