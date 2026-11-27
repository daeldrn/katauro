"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

const slides = [
  { image: "/images/hero-esfera.jpg", alt: "Bombillos decorativos Esfera Vintage encendidos en un interior", title: "Esfera Vintage: Bombillos Retro XL", description: "Iluminación retro moderna para transformar tus espacios con estilo, presencia escultórica y diseño de alto impacto" },
  { image: "/images/hero-faro.jpg", alt: "Lámpara de mesa Faro encendida sobre un aparador", title: "Faro: Lámpara de Mesa Moderna", description: "Iluminación decorativa con diseño minimalista y presencia elegante para realzar cualquier espacio interior." },
  { image: "/images/hero-sombrero.jpg", alt: "Lámparas de techo Sombrero iluminando una pared", title: "Sombrero: Elegancia en Lámparas de Techo", description: "Diseño contemporáneo con presencia decorativa para transformar tus interiores con iluminación moderna." },
];

export default function ImmersiveHero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!visible) return;
    const timer = window.setInterval(() => { if (!document.hidden) setIndex(current => (current + 1) % slides.length); }, 6000);
    return () => window.clearInterval(timer);
  }, [visible]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const glowOpacity = useTransform(scrollYProgress, [0, 1], [0.18, 0.46]);
  const enter = (delay: number) => ({
    initial: reduced ? false as const : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  });

  return <section ref={ref} className="mp-hero mp-width">
    <div className="mp-hero-copy">
      <motion.span className="mp-eyebrow" {...enter(0.05)}><span className="mp-eyebrow-line" />Luz que transforma</motion.span>
      <motion.h1 {...enter(0.16)}>Materiales reales<br />para espacios únicos.</motion.h1>
      <motion.p {...enter(0.28)}>Luminarias que combinan diseño, materia y calidez para crear ambientes con personalidad.</motion.p>
      <motion.div className="mp-hero-actions" {...enter(0.4)}><Link className="mp-text-link" href="/catalogo">Explorar luminarias <ArrowRight size={18} /></Link></motion.div>
    </div>
    <div className="mp-hero-visual" role="region" aria-roledescription="carrusel" aria-label="Luminarias destacadas">
      <motion.div className="mp-hero-photo" style={reduced ? undefined : { y: photoY }}><AnimatePresence initial={false}>{slides.map((slide, slideIndex) => slideIndex === index && <motion.div key={slide.image} className="mp-hero-slide-image" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.8 }}><Image src={slide.image} alt={slide.alt} fill priority={slideIndex === 0} sizes="(max-width: 800px) 100vw, 58vw" /></motion.div>)}</AnimatePresence></motion.div>
      <motion.div className="mp-hero-glow" style={reduced ? undefined : { opacity: glowOpacity }} aria-hidden="true" />
      <div className="mp-hero-slide-shade" aria-hidden="true" />
      <div className="mp-hero-slide-content" aria-live="off"><h2>{slides[index].title}</h2><p>{slides[index].description}</p></div>
      <div className="mp-hero-slide-controls" aria-label="Elegir diapositiva">{slides.map((slide, slideIndex) => <button key={slide.image} type="button" className={slideIndex === index ? "is-active" : ""} onClick={() => setIndex(slideIndex)} aria-label={`Mostrar ${slide.title}`} aria-current={slideIndex === index ? "true" : undefined}><span /></button>)}</div>
    </div>
  </section>;
}
