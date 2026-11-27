"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, List, SignOut, X } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import SiteFooter from "./SiteFooter";
import type { User } from "@supabase/supabase-js";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Luminarias" },
  { href: "/blog", label: "Blog" },
  { href: "/equipo", label: "Nuestro equipo" },
];

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] }}>{children}</motion.div>;
}

export default function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const authRoute = pathname.startsWith("/auth");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 32 });
  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return;
    let alive = true;
    let unsubscribe: (() => void) | undefined;
    void import("@/lib/supabase/client").then(({ createBrowserSupabaseClient }) => {
      if (!alive) return;
      const supabase = createBrowserSupabaseClient();
      if (!supabase) return;
      void supabase.auth.getUser().then(({ data }) => { if (alive) setUser(data.user); });
      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user ?? null));
      unsubscribe = () => subscription.unsubscribe();
    });
    return () => { alive = false; unsubscribe?.(); };
  }, []);

  async function signOut() {
    const { createBrowserSupabaseClient } = await import("@/lib/supabase/client");
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    setOpen(false);
  }

  const metadataName = user?.user_metadata?.full_name ?? user?.user_metadata?.name;
  const accountName = typeof metadataName === "string" && metadataName.trim()
    ? metadataName.trim()
    : user?.email?.split("@")[0] || "Mi cuenta";
  const accountInitials = accountName.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

  return <div className="mp-shell">
    {!authRoute && <motion.div className="mp-progress" style={{ scaleX: progress }} aria-hidden="true" />}
    {!authRoute && <header className="mp-header">
      <div className="mp-header-inner mp-width">
        <Link href="/" className="brand-mark" aria-label="Katauro, inicio"><Image src="/images/Katauro.svg" alt="" width={112} height={32} priority /></Link>
        <nav className="mp-nav" aria-label="Navegación principal">{links.map(link => <Link key={link.href} href={link.href} className={pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href + "/")) ? "mp-nav-active" : ""}>{link.label}</Link>)}</nav>
        {user ? <div className="mp-account-group">
          <div className="mp-account-indicator" title={user.email ?? accountName}>
            <span className="mp-account-name">{accountName}</span>
            <span className="mp-account-avatar" aria-hidden="true">{accountInitials}</span>
          </div>
          <button className="mp-header-cta mp-header-account" onClick={signOut} type="button" title="Cerrar sesión" aria-label={`Cerrar sesión de ${user.email ?? "tu cuenta"}`}><SignOut size={18} aria-hidden="true" /></button>
        </div> : <Link className="mp-header-cta mp-header-login" href="/auth/iniciar-sesion">Iniciar sesión <ArrowUpRight size={16} /></Link>}
        <button type="button" className="mp-menu-toggle" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={24} /> : <List size={24} />}</button>
      </div>
      <AnimatePresence>{open && <motion.nav className="mp-mobile-nav" aria-label="Navegación móvil" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>{links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}<ArrowUpRight size={16} /></Link>)}{user ? <>
        <div className="mp-mobile-account">
          <span className="mp-account-avatar" aria-hidden="true">{accountInitials}</span>
          <span><small>Sesión iniciada como</small><strong>{accountName}</strong></span>
        </div>
        <button type="button" onClick={signOut}>Cerrar sesión <SignOut size={16} /></button>
      </> : <Link href="/auth/iniciar-sesion" onClick={() => setOpen(false)}>Iniciar sesión <ArrowUpRight size={16} /></Link>}</motion.nav>}</AnimatePresence>
    </header>}
    <main id="contenido">{children}</main>
    {!authRoute && <SiteFooter />}
  </div>;
}
