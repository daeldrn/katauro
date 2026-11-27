"use client";

import Image from "next/image";
import Link from "next/link";
import { EnvelopeSimple, FacebookLogo, InstagramLogo, MapPin, Phone, WhatsappLogo } from "@phosphor-icons/react";
import { useState, type FormEvent } from "react";

export default function SiteFooter() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!message.trim()) return;
    window.open(`https://wa.me/5353789828?text=${encodeURIComponent(`Hola, escribo desde la web de Katauro. ${message.trim()}`)}`, "_blank", "noopener,noreferrer");
    setStatus("Tu consulta se abrió en WhatsApp.");
  }

  return <footer className="katauro-footer">
    <Image className="katauro-footer-art" src="/images/Artboard_11.svg" alt="" width={932} height={947} aria-hidden="true" />
    <div className="mp-width katauro-footer-inner">
      <div className="katauro-footer-grid">
        <div className="katauro-footer-contact">
          <Link href="/" aria-label="Katauro, inicio" className="katauro-footer-logo"><Image src="/images/Katauro.svg" alt="Katauro Luminarias" width={160} height={46} /></Link>
          <Image className="katauro-footer-motto" src="/images/Ideas_con_luz.svg" alt="Ideas con luz" width={282} height={38} />
          <h2>¡Comunícate con nosotros!</h2>
          <p>Envíanos tus comentarios, preguntas o inquietudes. Estaremos encantados de atenderte y ponernos en contacto contigo.</p>
          <form className="katauro-footer-form" onSubmit={submit}>
            <label className="katauro-footer-label" htmlFor="footer-message">Escríbenos un mensaje</label>
            <input id="footer-message" value={message} onChange={event => setMessage(event.target.value)} placeholder="Escríbenos un mensaje" required />
            <button type="submit">Enviar</button>
          </form>
          <p className="katauro-footer-hint" role="status">{status || "Tu consulta se preparará en WhatsApp para que la revises antes de enviarla."}</p>
        </div>
        <div className="katauro-footer-column">
          <div className="katauro-footer-item"><MapPin size={26} aria-hidden="true" /><div><h2>Tienda</h2><p>Mira nuestros productos disponibles.</p><a href="https://maps.google.com/?q=7ma+y+18+Miramar+Playa+La+Habana" target="_blank" rel="noreferrer">Esq 7ma y 18, Miramar, Playa, La Habana, Cuba.</a></div></div>
          <div className="katauro-footer-item"><Phone size={26} aria-hidden="true" /><div><h2>Teléfono</h2><p>Todos los días de 9 am a 6 pm.</p><a href="tel:+5353789828">+53 53789828</a></div></div>
        </div>
        <div className="katauro-footer-column">
          <div className="katauro-footer-item"><MapPin size={26} aria-hidden="true" /><div><h2>Fábrica</h2><p>Conoce más sobre nuestro proceso de producción.</p><a href="https://maps.google.com/?q=Pedroso+102+esquina+Calle+Nueva+Cerro+La+Habana" target="_blank" rel="noreferrer">Pedroso no. 102. Esquina Calle Nueva. Cerro. La Habana. Cuba.</a></div></div>
          <div className="katauro-footer-item"><EnvelopeSimple size={26} aria-hidden="true" /><div><h2>Email</h2><p>Escríbenos tus dudas e inquietudes.</p><a href="mailto:luminarias@katauro.com">luminarias@katauro.com</a></div></div>
        </div>
      </div>
      <div className="katauro-footer-bottom"><span>© {new Date().getFullYear()} Katauro. Todos los derechos reservados.</span><div className="katauro-footer-legal"><Link href="/terminos">Términos y condiciones</Link><Link href="/privacidad">Privacidad</Link></div><div className="katauro-footer-social"><a href="https://wa.me/5353789828" target="_blank" rel="noreferrer" aria-label="Katauro en WhatsApp"><WhatsappLogo size={24} /></a><a href="https://www.facebook.com/p/Katauro-Luminarias-100064229641413" target="_blank" rel="noreferrer" aria-label="Katauro en Facebook"><FacebookLogo size={24} weight="fill" /></a><a href="https://www.instagram.com/katauroluminarias/" target="_blank" rel="noreferrer" aria-label="Katauro en Instagram"><InstagramLogo size={24} /></a></div></div>
    </div>
  </footer>;
}
