"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const slides = [
  { image: "/images/experience-beat.jpg", alt: "Lámparas colgantes Conjunto Beat en un interior", subtitle: "Conjunto Beat", title: "Diseño en techo", description: "Lámparas colgantes de Tom Dixon con estilo escultórico y presencia moderna para realzar tus interiores." },
  { image: "/images/experience-mushroom.jpg", alt: "Lámpara de mesa Mushroom en un espacio interior", subtitle: "Mushroom", title: "Diseño escultórico en mesa", description: "Lámpara contemporánea con silueta orgánica y presencia decorativa para realzar tus espacios interiores." },
  { image: "/images/experience-aplique.jpg", alt: "Aplique Cúbico iluminando una pared", subtitle: "Aplique Cúbico", title: "Diseño moderno para pared", description: "Apliques minimalistas para interior y exterior con estilo contemporáneo y luz direccional." },
];

export default function ExperienceCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!visible) return;
    const timer = window.setInterval(() => { if (!document.hidden) setIndex(current => (current + 1) % slides.length); }, 6000);
    return () => window.clearInterval(timer);
  }, [visible]);

  return <div ref={ref} className="mp-experience-image mp-hero-visual mp-experience-carousel" role="region" aria-roledescription="carrusel" aria-label="Diseños para cada espacio">
    <div className="mp-hero-photo"><AnimatePresence initial={false}>{slides.map((slide, slideIndex) => slideIndex === index && <motion.div key={slide.image} className={`mp-hero-slide-image mp-experience-slide-image-${slideIndex}`} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.8 }}><Image src={slide.image} alt={slide.alt} fill sizes="(max-width: 800px) 100vw, 58vw" /></motion.div>)}</AnimatePresence></div>
    <div className="mp-hero-slide-shade" aria-hidden="true" />
    <div className="mp-hero-slide-content mp-experience-slide-copy" aria-live="off"><span className="mp-experience-slide-subtitle">{slides[index].subtitle}</span><h2 className="mp-experience-slide-title">{slides[index].title}</h2><p className="mp-experience-slide-description">{slides[index].description}</p></div>
    <div className="mp-hero-slide-controls" aria-label="Elegir diapositiva">{slides.map((slide, slideIndex) => <button key={slide.image} type="button" className={slideIndex === index ? "is-active" : ""} onClick={() => setIndex(slideIndex)} aria-label={`Mostrar ${slide.title}`} aria-current={slideIndex === index ? "true" : undefined}><span /></button>)}</div>
  </div>;
}
