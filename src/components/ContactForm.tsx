"use client";

import { ArrowUpRight, WhatsappLogo } from "@phosphor-icons/react";
import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); if (!message.trim()) return; window.open(`https://wa.me/5353789828?text=${encodeURIComponent(`Hola, escribo desde la web de Katauro. ${message.trim()}`)}`, "_blank", "noopener,noreferrer"); setStatus("Tu consulta se abrió en WhatsApp."); };
  return <form className="mp-contact-form" onSubmit={submit}><label htmlFor="mp-message">Cuéntanos qué espacio quieres iluminar</label><textarea id="mp-message" value={message} onChange={event => setMessage(event.target.value)} placeholder="Estoy buscando una luminaria para…" rows={5} required /><button className="mp-button" type="submit"><WhatsappLogo size={19} weight="fill" /> Enviar consulta <ArrowUpRight size={17} /></button><p className="mp-form-note" role="status">{status || "La consulta se prepara en WhatsApp para que puedas revisarla antes de enviarla."}</p></form>;
}
