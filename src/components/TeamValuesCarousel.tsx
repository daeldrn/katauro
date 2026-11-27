"use client";

import Image from "next/image";
import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";

const slides = [
  {
    number: "01",
    title: "Diseño con intención",
    description: "Cada forma responde al lugar y a la luz que queremos crear.",
    image: "/images/equipo-original/team-banner-1.jpg",
    alt: "Lijado a mano de bases de madera para luminarias en el taller de Katauro",
    position: "50% 58%",
  },
  {
    number: "02",
    title: "Materia honesta",
    description: "Texturas y acabados que dan carácter a cada pieza.",
    image: "/images/equipo-original/team-banner-2.jpg",
    alt: "Manos trabajando fibras naturales sobre la estructura de una pantalla",
    position: "50% 65%",
  },
  {
    number: "03",
    title: "Diálogo cercano",
    description: "Escuchamos tu espacio antes de recomendar una luminaria.",
    image: "/images/equipo-original/team-banner-3.jpg",
    alt: "Colocación de la identificación de Katauro durante el montaje de una luminaria",
    position: "50% 55%",
  },
];

export default function TeamValuesCarousel() {
  const ref = useRef<HTMLElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.2 });
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!visible || reduced || focused) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((current) => (current + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [visible, reduced, focused, index]);

  function navigateWithKeyboard(event: KeyboardEvent<HTMLDivElement>) {
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % slides.length; break;
      case "ArrowLeft": next = (index + slides.length - 1) % slides.length; break;
      case "Home": next = 0; break;
      case "End": next = slides.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setIndex(next);
    controlsRef.current?.querySelectorAll("button")[next]?.focus();
  }

  return (
    <section
      ref={ref}
      className="mp-hero-visual mp-team-values-carousel"
      aria-roledescription="carrusel"
      aria-label="Los valores y el trabajo artesanal de Katauro"
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      {/* Keep every slide mounted so images load before the next crossfade. */}
      {slides.map((slide, slideIndex) => (
        <div
          key={slide.image}
          id={`team-value-${slide.number}`}
          className={`mp-team-values-slide${slideIndex === index ? " is-active" : ""}`}
          role="group"
          aria-roledescription="diapositiva"
          aria-label={`${slideIndex + 1} de ${slides.length}: ${slide.title}`}
          aria-hidden={slideIndex !== index}
        >
          <div className="mp-team-values-photo">
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              sizes="(max-width: 700px) calc(100vw - 32px), (max-width: 1264px) calc(100vw - 64px), 1200px"
              style={{ objectPosition: slide.position }}
            />
          </div>
          <div className="mp-hero-slide-shade" aria-hidden="true" />
          <div className="mp-hero-slide-content mp-team-values-copy">
            <span className="mp-kicker">Nuestro oficio</span>
            <h2>{slide.title}</h2>
            <p>{slide.description}</p>
          </div>
        </div>
      ))}
      <div
        ref={controlsRef}
        className="mp-hero-slide-controls"
        role="group"
        aria-label="Elegir diapositiva"
        onKeyDown={navigateWithKeyboard}
      >
        {slides.map((slide, slideIndex) => (
          <button
            key={slide.image}
            type="button"
            className={slideIndex === index ? "is-active" : ""}
            onClick={() => setIndex(slideIndex)}
            aria-label={`Mostrar ${slide.title}`}
            aria-controls={`team-value-${slide.number}`}
            aria-current={slideIndex === index ? "true" : undefined}
          >
            <span />
          </button>
        ))}
      </div>
    </section>
  );
}
