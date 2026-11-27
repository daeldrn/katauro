"use client";

import { useRef, useState } from "react";

const stores = [
  {
    name: "Playa",
    address: "Calle 7ma esquina 18, Miramar, Playa",
    query: "Tienda Katauro Luminarias, 4HCJ+FMP, Calle 18, La Habana, Cuba",
    mapQuery: "Tienda Katauro Luminarias, 4HCJ+FMP, Calle 18, La Habana, Cuba"
  },
  {
    name: "Centro Habana",
    address: "Boulevard de San Rafael, esquina calle Industria, Centro Habana",
    query: "23.137087,-82.360728",
    mapQuery: "23.137087,-82.360728"
  }
] as const;

function Icon({ kind }: { kind: "whatsapp" | "catalog" | "pin" | "instagram" | "facebook" | "globe" }) {
  if (kind === "facebook") return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14.2 21v-8.1H17l.4-3.2h-3.2V7.6c0-.9.3-1.5 1.6-1.5h1.7V3.2a23 23 0 0 0-2.5-.1c-2.5 0-4.2 1.5-4.2 4.3v2.4H8v3.2h2.8V21h3.4Z"/></svg>;
  if (kind === "instagram") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.6" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>;
  if (kind === "globe") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 2.4 4.5 5.4 4.5 9s-1.5 6.6-4.5 9c-3-2.4-4.5-5.4-4.5-9S9 5.4 12 3Z"/></svg>;
  if (kind === "pin") return <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 28S5.5 18.3 5.5 12a10.5 10.5 0 0 1 21 0C26.5 18.3 16 28 16 28Z"/><circle cx="16" cy="12" r="4.1"/><path d="M10 27c-2.2.4-3.5 1-3.5 1.8 0 1.3 4.2 2.2 9.5 2.2s9.5-.9 9.5-2.2c0-.8-1.3-1.4-3.5-1.8"/></svg>;
  if (kind === "catalog") return <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M50 29C40 22 29 20 18 25c-2 1-3 3-3 6v47c0 2 2 3 4 2 8-3 16-3 24-1M50 29c10-7 21-9 32-4 2 1 3 3 3 6v29M50 29v24"/><g transform="translate(19 17) scale(.75)" strokeWidth="5.3"><path d="m59 73-16-16c-2-2-5-2-7 0s-2 5 0 7l17 16c-6-2-11 0-15 5 8-1 14 1 22 5 7 4 13 2 18-3l7-7c5-5 5-10 1-15L73 54c-3-3-7-2-9 1-3-3-7-3-10 1-3-2-6-2-8 1"/><path d="m54 56 11 11m-1-12 10 10"/></g></svg>;
  return <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 3.5a12.5 12.5 0 0 0-10.7 19L3.5 28l5.7-1.7A12.5 12.5 0 1 0 16 3.5Z"/><path d="M11 9.5c-.7-.3-1.2 0-1.7.7-.7 1-.5 2.7.3 4.5 1.4 3 4.5 5.9 7.6 7.1 1.7.7 3.4.8 4.5-.2.6-.6 1.2-1.6.8-2.2l-3.2-1.5c-.5-.2-.8-.1-1.1.3l-1.3 1.4a11 11 0 0 1-4.5-4.3l1-1.1c.3-.4.4-.8.2-1.3L11 9.5Z"/></svg>;
}

export default function Home() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [mapsVisible, setMapsVisible] = useState(false);

  const openStores = () => { setMapsVisible(true); dialogRef.current?.showModal(); };
  const closeStores = () => dialogRef.current?.close();

  return <main className="landing">
    <h1 className="sr-only">Katauro Luminarias: catálogo y tiendas en La Habana</h1>
    <div className="landing-content">
      <img className="brand brand-light" src="/qr/logo.svg" alt="Katauro Luminarias" width="434" height="124" />
      <p className="intro">
        <span className="mobile-line">Explora nuestra colección</span>{" "}
        <span className="mobile-line">de luminarias, descubre nuestras</span>{" "}
        <span className="mobile-line">novedades y mantente conectado</span>{" "}
        <span className="mobile-line">con nosotros a través de este espacio.</span>
        <span className="mobile-line"></span>
      </p>
      <nav className="actions" aria-label="Enlaces principales">
        <a className="action" href="https://chat.whatsapp.com/G0IEUbWgEjqL49wtN8I5kV?s=sw&p=a&iam=2" target="_blank" rel="noopener noreferrer"><span>Conversa con nosotros</span><span className="action-icon"><Icon kind="whatsapp" /></span></a>
        <a className="action" href="https://elyerromenu.com/b/katauro-luminarias?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAb21jcAVe6cVleHRuA2FlbQIxMQBwZG9mAnNydGMGYXBwX2lkDzU2NzA2NzM0MzM1MjQyNwABp3Gxp9QF8LmGb-ptuU1MUUdyr18R_foGUsi1OHIdJ12B1XuEVd9GufxjKQTT_aem_3UApyxteCMayD8evcAw5QQ" target="_blank" rel="noopener noreferrer"><span>Consulta nuestro catálogo</span><span className="action-icon"><Icon kind="catalog" /></span></a>
        <button className="action" type="button" onClick={openStores}><span>Visita nuestras tiendas</span><span className="action-icon"><Icon kind="pin" /></span></button>
      </nav>
      <footer className="social"><p>SÍGUENOS EN NUESTRAS REDES</p><div className="social-links">
        <a href="https://www.instagram.com/katauroluminarias/" target="_blank" rel="noopener noreferrer"><span className="social-icon"><Icon kind="instagram" /></span><span>Instagram</span></a>
        <a href="https://www.facebook.com/p/Katauro-Luminarias-100064229641413" target="_blank" rel="noopener noreferrer"><span className="social-icon"><Icon kind="facebook" /></span><span>Facebook</span></a>
        <a href="https://katauro.com/"><span className="social-icon"><Icon kind="globe" /></span><span>katauro.com</span></a>
      </div></footer>
    </div>
    <dialog className="stores-dialog" ref={dialogRef} onClose={() => setMapsVisible(false)} aria-label="Visita nuestras tiendas">
      <div className="stores-content"><button className="dialog-close" type="button" onClick={closeStores} aria-label="Cerrar tiendas">×</button>
        <img className="brand brand-color" src="/qr/logo.svg" alt="Katauro Luminarias" width="434" height="124" />
        {stores.map((store) => <section className="store" key={store.name}>
          <h2>{store.name}</h2><p className="store-address"><span className="store-pin"><Icon kind="pin" /></span>{store.address}</p>
          {mapsVisible && <iframe title={`Mapa de la tienda de ${store.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://maps.google.com/maps?q=${encodeURIComponent(store.mapQuery)}&z=18&output=embed`} />}
          <a className="directions" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.query)}`} target="_blank" rel="noopener noreferrer">Cómo llegar ↗</a>
        </section>)}
      </div>
    </dialog>
  </main>;
}
