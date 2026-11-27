"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, Eye, EyeSlash, EnvelopeSimple, LockKey, WarningCircle } from "@phosphor-icons/react";
import { createBrowserSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/client";

type AuthMode = "login" | "signup" | "forgot" | "new-password";

const content = {
  login: { title: "Iniciar sesión", subtitle: "¡Bienvenido de nuevo! Introduce tus datos.", submit: "Iniciar sesión" },
  signup: { title: "Crea tu cuenta", subtitle: "Regístrate para guardar las piezas que te inspiran.", submit: "Crear cuenta" },
  forgot: { title: "Recupera tu contraseña", subtitle: "Te enviaremos un enlace para crear una nueva.", submit: "Enviar enlace" },
  "new-password": { title: "Nueva contraseña", subtitle: "Elige una contraseña segura para tu cuenta.", submit: "Guardar contraseña" },
} satisfies Record<AuthMode, { title: string; subtitle: string; submit: string }>;

function getAuthBaseUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const url = new URL(configuredUrl || window.location.origin);
  if (url.hostname === "0.0.0.0" || url.hostname === "127.0.0.1") url.hostname = "localhost";
  return url.origin;
}

function readableError(message: string) {
  const lower = message.toLowerCase();
  if (lower.includes("invalid login credentials")) return "El correo o la contraseña no son correctos.";
  if (lower.includes("email not confirmed")) return "Confirma tu correo electrónico antes de iniciar sesión.";
  if (lower.includes("user already registered")) return "Ya existe una cuenta con ese correo. Inicia sesión.";
  if (lower.includes("password should be at least")) return "La contraseña debe tener al menos 8 caracteres.";
  if (lower.includes("rate limit")) return "Se han enviado demasiadas solicitudes. Espera un momento e inténtalo otra vez.";
  return "No se pudo completar la solicitud. Comprueba los datos e inténtalo de nuevo.";
}

export default function AuthPanel({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const configured = isSupabaseConfigured();
  const safeNext = "/catalogo";
  const details = content[mode];

  useEffect(() => {
    const queryError = new URLSearchParams(window.location.search).get("error");
    if (queryError) setError(queryError);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(""); setMessage("");
    if (!configured) { setError("El acceso aún no está configurado. Consulta SUPABASE_AUTH.md para activar el servicio."); return; }
    if (password && password.length < 8) { setError("La contraseña debe tener al menos 8 caracteres."); return; }
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;
    setBusy(true);
    try {
      if (mode === "login") {
        const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (authError) throw authError;
        router.replace(safeNext); router.refresh();
      } else if (mode === "signup") {
        const { data, error: authError } = await supabase.auth.signUp({
          email: email.trim(), password,
          options: { data: { full_name: name.trim() }, emailRedirectTo: `${getAuthBaseUrl()}/auth/callback?next=/catalogo` },
        });
        if (authError) throw authError;
        if (!data.session) setMessage("Revisa tu correo y confirma la cuenta para continuar.");
        else { router.replace("/catalogo"); router.refresh(); }
      } else if (mode === "forgot") {
        const { error: authError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${getAuthBaseUrl()}/auth/callback?next=/auth/nueva-contrasena`,
        });
        if (authError) throw authError;
        setMessage("Si existe una cuenta asociada, recibirás un correo con los pasos para cambiar la contraseña.");
      } else {
        const { error: authError } = await supabase.auth.updateUser({ password });
        if (authError) throw authError;
        setMessage("Tu contraseña quedó actualizada. Ya puedes continuar al catálogo.");
        window.setTimeout(() => { router.replace("/catalogo"); router.refresh(); }, 1200);
      }
    } catch (cause) {
      setError(readableError(cause instanceof Error ? cause.message : ""));
    } finally { setBusy(false); }
  }

  async function signInWithGoogle() {
    setError("");
    if (!configured) { setError("El acceso aún no está configurado. Consulta SUPABASE_AUTH.md."); return; }
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;
    setBusy(true);
    const { error: authError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${getAuthBaseUrl()}/auth/callback?next=${encodeURIComponent(safeNext)}`,
        queryParams: { prompt: "select_account" },
      },
    });
    if (authError) { setBusy(false); setError(readableError(authError.message)); }
  }

  return <section className="auth-page">
    <div className="auth-brand"><Link href="/" aria-label="Katauro, inicio"><Image src="/images/Katauro.svg" alt="Katauro Luminarias" width={166} height={48} priority /></Link></div>
    <div className="auth-layout">
      <div className="auth-photo" aria-hidden="true"><Image src="/images/hero-sombrero.jpg" alt="" fill priority sizes="(max-width: 800px) 100vw, 52vw" /><span>Diseño que ilumina<br />tus historias.</span></div>
      <div className="auth-form-wrap">
        <div className="auth-form-inner">
          {mode !== "login" && <Link className="auth-back" href={mode === "new-password" ? "/auth/iniciar-sesion" : "/auth/iniciar-sesion"}><ArrowLeft size={16} /> Volver a iniciar sesión</Link>}
          <span className="auth-eyebrow">Katauro · Luminarias</span>
          <h1>{details.title}</h1><p className="auth-subtitle">{details.subtitle}</p>
          {!configured && <div className="auth-notice" role="status"><WarningCircle size={18} /> El servicio de autenticación no está activo. La interfaz está lista, pero requiere configurar Supabase.</div>}
          {error && <div className="auth-alert" role="alert"><WarningCircle size={18} />{error}</div>}
          {message && <div className="auth-success" role="status">{message}</div>}
          <form className="auth-form" onSubmit={submit}>
            {mode === "signup" && <label>Nombre completo<input autoComplete="name" value={name} onChange={event => setName(event.target.value)} placeholder="Tu nombre" required /></label>}
            {mode !== "new-password" && <label>Correo electrónico<span className="auth-input"><EnvelopeSimple size={18} /><input type="email" autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="Introduce tu correo electrónico" required /></span></label>}
            {(mode === "login" || mode === "signup" || mode === "new-password") && <label>{mode === "new-password" ? "Nueva contraseña" : "Contraseña"}<span className="auth-input"><LockKey size={18} /><input type={showPassword ? "text" : "password"} autoComplete={mode === "login" ? "current-password" : "new-password"} value={password} onChange={event => setPassword(event.target.value)} placeholder={mode === "login" ? "Introduce tu contraseña" : "Mínimo 8 caracteres"} minLength={8} required /><button type="button" className="auth-eye" onClick={() => setShowPassword(value => !value)} aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}>{showPassword ? <EyeSlash size={19} /> : <Eye size={19} />}</button></span></label>}
            {mode === "login" && <div className="auth-forgot"><Link href="/auth/recuperar">¿Has olvidado tu contraseña?</Link></div>}
            <button className="auth-submit" type="submit" disabled={busy}>{busy ? <span className="auth-spinner" aria-hidden="true" /> : details.submit}</button>
          </form>
          {(mode === "login" || mode === "signup") && <>
            <div className="auth-divider"><span />o continúa con<span /></div>
            <button type="button" className="auth-google" onClick={signInWithGoogle} disabled={busy}><GoogleMark /> Continuar con Google</button>
          </>}
          {mode === "login" && <p className="auth-switch">¿No tienes una cuenta? <Link href="/auth/registro">Regístrate</Link></p>}
          {mode === "signup" && <p className="auth-switch">¿Ya tienes una cuenta? <Link href="/auth/iniciar-sesion">Inicia sesión</Link></p>}
          {mode === "forgot" && <p className="auth-switch">¿Recuerdas tu contraseña? <Link href="/auth/iniciar-sesion">Inicia sesión</Link></p>}
        </div>
      </div>
    </div>
    <footer className="auth-footer"><span>Katauro Luminarias</span><a href="mailto:luminarias@katauro.com"><EnvelopeSimple size={17} /> luminarias@katauro.com</a></footer>
  </section>;
}

function GoogleMark() {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 48 48"><path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z"/><path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.5H5.8v5.3A20 20 0 0 0 24 44Z"/><path fill="#FBBC05" d="M12.6 27.5a12 12 0 0 1 0-7v-5.3H5.8a20 20 0 0 0 0 17.6l6.8-5.3Z"/><path fill="#EA4335" d="M24 12c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6 29.5 4 24 4A20 20 0 0 0 5.8 15.2l6.8 5.3C14.2 15.6 18.7 12 24 12Z"/></svg>;
}
