"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";
import { articles } from "@/data/articles";

const groups = ["Todos", "Guías", "Materiales", "Espacios"];
export default function BlogClient() {
  const [group, setGroup] = useState("Todos");
  const reduced = useReducedMotion();
  const visible = useMemo(() => articles.filter(item => group === "Todos" || item.category === group), [group]);
  return <><div className="mp-catalog-bar"><div className="mp-filters" role="group" aria-label="Filtrar artículos">{groups.map(item => <button key={item} type="button" aria-pressed={item === group} className={item === group ? "is-active" : ""} onClick={() => setGroup(item)}>{item}</button>)}</div><p aria-live="polite">{visible.length} lecturas</p></div><motion.div layout className="mp-article-grid"><AnimatePresence mode="popLayout">{visible.map((item, index) => <motion.article key={item.slug} layout className="mp-article-card" initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3, delay: index * 0.05 }}><Link href={`/blog/${item.slug}`} className="mp-article-image"><Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 100vw, 33vw" /></Link><div className="mp-article-info"><span className="mp-card-kicker">{item.category} · {item.reading}</span><h2><Link href={`/blog/${item.slug}`}>{item.title}</Link></h2><p>{item.excerpt}</p><Link href={`/blog/${item.slug}`} className="mp-text-link">Leer artículo <ArrowUpRight size={16} /></Link></div></motion.article>)}</AnimatePresence></motion.div></>;
}
