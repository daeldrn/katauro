import Image from "next/image";
import Link from "next/link";
import { EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";

export default function AuthNotice({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="auth-page auth-notice-page"><div className="auth-brand"><Link href="/" aria-label="Katauro, inicio"><Image src="/images/Katauro.svg" alt="Katauro Luminarias" width={166} height={48} priority /></Link></div><div className="auth-message-card"><span className="auth-message-icon"><EnvelopeSimple size={28} /></span><span className="auth-eyebrow">Katauro · Luminarias</span><h1>{title}</h1><p>{children}</p><Link href="/catalogo" className="auth-submit auth-message-link">Ir al catálogo</Link></div><footer className="auth-footer"><span>Katauro Luminarias</span><a href="mailto:luminarias@katauro.com"><EnvelopeSimple size={17} /> luminarias@katauro.com</a></footer></section>;
}
