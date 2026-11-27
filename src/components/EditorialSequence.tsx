"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

export default function EditorialSequence() {
  const section = useRef<HTMLElement>(null);
  const image = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !section.current) return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    const observer = new IntersectionObserver(async entries => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled || !section.current || !image.current || !glow.current || !copy.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const copyElements = copy.current.children;
      const context = gsap.context(() => {
        gsap.fromTo(image.current, { scale: 1.1, yPercent: -4 }, {
          scale: 1, yPercent: 4, ease: "none",
          scrollTrigger: { trigger: section.current, start: "top bottom", end: "bottom top", scrub: 0.8 },
        });
        gsap.fromTo(glow.current, { opacity: 0.1, xPercent: -18 }, {
          opacity: 0.56, xPercent: 12, ease: "none",
          scrollTrigger: { trigger: section.current, start: "top 85%", end: "bottom 20%", scrub: 0.8 },
        });
        gsap.fromTo(copyElements, { y: 20, opacity: 0.55 }, {
          y: 0, opacity: 1, duration: 0.75, stagger: 0.1, ease: "power2.out",
          scrollTrigger: { trigger: section.current, start: "top 78%", once: true },
        });
      }, section);
      cleanup = () => context.revert();
    }, { rootMargin: "200px" });
    observer.observe(section.current);
    return () => { cancelled = true; observer.disconnect(); cleanup?.(); };
  }, [reduced]);

  return <section ref={section} className="mp-editorial mp-width">
    <div className="mp-editorial-image"><div ref={image} className="mp-editorial-photo"><Image src="/images/_DER3651.jpg.jpeg" alt="Detalle de una luminaria tejida en fibras naturales" fill sizes="(max-width: 800px) 100vw, 54vw" /></div><div ref={glow} className="mp-editorial-glow" aria-hidden="true" /></div>
    <div ref={copy} className="mp-editorial-copy"><span className="mp-kicker">Artesanía contemporánea</span><h2>Formas que<br />hablan de lo natural.</h2><p>Texturas, tramas y materiales que conectan la luz con la calidez de los espacios reales.</p><Link className="mp-text-link" href="/catalogo">Descubrir colección <ArrowRight size={18} /></Link></div>
  </section>;
}
