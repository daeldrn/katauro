import Link from "next/link";
export default function NotFound() { return <div className="mp-width mp-not-found"><span className="mp-kicker">404 / Página no encontrada</span><h1>Esta luz tomó<br /><em>otro camino.</em></h1><p>La página que buscas no está disponible.</p><Link href="/" className="mp-button">Volver al inicio ↗</Link></div>; }
