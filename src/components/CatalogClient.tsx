"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowUpRight, ArrowCounterClockwise, Check, Cube, Heart, Lightbulb, WhatsappLogo, X } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { categories, products, type Category, type Product } from "@/data/products";
import type { LampVariant } from "./LampScene";

const LampScene = dynamic(() => import("./LampScene"), { ssr: false, loading: () => <div className="mp-skeleton mp-model-skeleton" aria-label="Cargando modelo 3D" /> });
const variants: Partial<Record<string, LampVariant>> = { "trama-natural": "woven", "cupula-brass": "dome", "gota-minimal": "cone" };
const message = (name: string) => `https://wa.me/5353789828?text=${encodeURIComponent(`Hola, me interesa la luminaria ${name}. ¿Podrían compartir disponibilidad, medidas y precio?`)}`;

class ModelBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function supportsWebGL() {
  try { const canvas = document.createElement("canvas"); return !!(canvas.getContext("webgl2") || canvas.getContext("webgl")); }
  catch { return false; }
}

export default function CatalogClient() {
  const reduced = useReducedMotion();
  const [category, setCategory] = useState<Category>("Todas");
  const [selected, setSelected] = useState<Product | null>(null);
  const [view3D, setView3D] = useState(false);
  const [lightOn, setLightOn] = useState(true);
  const [modelKey, setModelKey] = useState(0);
  const [modelError, setModelError] = useState(false);
  const dialogRef = useRef<HTMLElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  useEffect(() => {
    const incoming = new URLSearchParams(location.search).get("categoria");
    if (incoming && categories.includes(incoming as Category)) setCategory(incoming as Category);
    try { setFavorites(JSON.parse(localStorage.getItem("katauro-favoritos") || "[]")); } catch { /* Ignore malformed local data. */ }
  }, []);
  useEffect(() => {
    if (!selected) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus({ preventScroll: true });
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]'));
      if (!focusable.length) return;
      if (event.shiftKey && (document.activeElement === focusable[0] || document.activeElement === dialogRef.current)) { event.preventDefault(); focusable[focusable.length - 1].focus(); }
      else if (!event.shiftKey && document.activeElement === focusable[focusable.length - 1]) { event.preventDefault(); focusable[0].focus(); }
    };
    window.addEventListener("keydown", close);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", close); returnFocus.current?.focus(); };
  }, [selected]);
  const visible = useMemo(() => products.filter(item => category === "Todas" || item.category === category), [category]);
  const choose = (next: Category) => { setCategory(next); const url = new URL(location.href); if (next === "Todas") url.searchParams.delete("categoria"); else url.searchParams.set("categoria", next); history.replaceState(null, "", url); };
  const toggleFavorite = (id: string) => setFavorites(current => { const next = current.includes(id) ? current.filter(item => item !== id) : [...current, id]; localStorage.setItem("katauro-favoritos", JSON.stringify(next)); return next; });
  const openProduct = (item: Product) => { returnFocus.current = document.activeElement as HTMLElement; setView3D(false); setLightOn(true); setModelError(false); setSelected(item); };
  const open3D = () => { if (supportsWebGL()) { setModelError(false); setView3D(true); } else setModelError(true); };
  return <>
    <div className="mp-catalog-bar"><div className="mp-filters" role="group" aria-label="Filtrar por categoría">{categories.map(item => <button className={category === item ? "is-active" : ""} type="button" aria-pressed={category === item} onClick={() => choose(item)} key={item}>{item}</button>)}</div><p aria-live="polite">{visible.length} {visible.length === 1 ? "pieza" : "piezas"}</p></div>
    <motion.div layout className="mp-product-grid"><AnimatePresence mode="popLayout">{visible.map((item, index) => <motion.article key={item.id} layout className="mp-product-card" initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3, delay: Math.min(index * 0.025, 0.15) }}>
      <button className="mp-product-image" type="button" onClick={() => openProduct(item)} aria-label={`Ver ${item.name}`}><Image src={item.image} alt={item.alt} style={{ objectPosition: item.imagePosition }} fill sizes="(max-width: 640px) 50vw, (max-width: 900px) 45vw, 30vw" /><span className="mp-image-arrow"><ArrowUpRight size={20} /></span></button>
      <div className="mp-product-info"><div><span className="mp-card-kicker">{item.category} · {item.material}</span><button type="button" className="mp-card-title-button" onClick={() => openProduct(item)}><h2>{item.name}</h2></button><p>{item.description}</p><Link href={`/catalogo/${item.id}`} className="mp-text-link mp-product-card-link">Ver ficha completa <ArrowUpRight size={16} /></Link></div><motion.button whileTap={reduced ? undefined : { scale: 0.82 }} type="button" className="mp-favorite" aria-label={favorites.includes(item.id) ? `Quitar ${item.name} de favoritos` : `Guardar ${item.name} en favoritos`} aria-pressed={favorites.includes(item.id)} onClick={() => toggleFavorite(item.id)}><Heart size={21} weight={favorites.includes(item.id) ? "fill" : "regular"} /></motion.button></div>
    </motion.article>)}</AnimatePresence></motion.div>
    <AnimatePresence>{selected && <motion.div className="mp-modal-backdrop mp-glass-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={event => { if (event.target === event.currentTarget) setSelected(null); }}><motion.section ref={dialogRef} className="mp-product-modal mp-glass-panel" role="dialog" tabIndex={-1} aria-modal="true" aria-labelledby="mp-modal-title" initial={reduced ? false : { opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }}><button type="button" className="mp-modal-close" onClick={() => setSelected(null)} aria-label="Cerrar ficha"><X size={22} weight="regular" color="var(--teal)" aria-hidden="true" /></button><div className="mp-modal-image">{view3D && variants[selected.id] && !modelError ? <ModelBoundary key={modelKey} onError={() => setModelError(true)}><LampScene variant={variants[selected.id]} finish="natural" autoRotate={!reduced} lightOn={lightOn} /></ModelBoundary> : <Image src={selected.image} alt={selected.alt} style={{ objectPosition: selected.imagePosition }} fill sizes="(max-width: 760px) 100vw, 45vw" />}</div><div className="mp-modal-copy"><span className="mp-card-kicker">{selected.category} / {selected.material}</span><h2 id="mp-modal-title">{selected.name}</h2><p>{selected.description}</p>{variants[selected.id] && <div className="mp-model-tools"><button type="button" onClick={view3D ? () => setView3D(false) : open3D} aria-pressed={view3D && !modelError}><Cube size={17} />{view3D && !modelError ? "Ver fotografía" : "Ver en 3D"}</button>{view3D && !modelError && <><button type="button" onClick={() => setModelKey(value => value + 1)}><ArrowCounterClockwise size={17} />Reiniciar vista</button><button type="button" onClick={() => setLightOn(value => !value)} aria-pressed={lightOn}><Lightbulb size={17} />{lightOn ? "Apagar luz" : "Encender luz"}</button></>}</div>}{modelError && <p className="mp-model-error" role="status">La vista 3D no está disponible en este dispositivo. Puedes seguir explorando la fotografía.</p>}{view3D && !modelError && <p className="mp-model-caption">Modelo ilustrativo. Arrastra para girar; la fotografía muestra el producto real.</p>}<ul>{selected.details.map(detail => <li key={detail}><Check size={16} />{detail}</li>)}</ul><p className="mp-modal-note">Consulta disponibilidad, medidas, acabados y precio con nuestro equipo.</p><a className="mp-button" href={message(selected.name)} target="_blank" rel="noreferrer"><WhatsappLogo size={19} weight="fill" /> Consultar esta pieza <ArrowUpRight size={17} /></a></div></motion.section></motion.div>}</AnimatePresence>
  </>;
}
