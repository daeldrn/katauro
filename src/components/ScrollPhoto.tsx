"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export default function ScrollPhoto({ className, src, alt, sizes, priority = false }: { className: string; src: string; alt: string; sizes: string; priority?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  return <motion.div ref={ref} className={className} initial={reduced ? false : { opacity: 0.72, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.65 }}>
    <motion.div className="mp-scroll-photo" style={reduced ? undefined : { y }}><Image src={src} alt={alt} fill priority={priority} sizes={sizes} /></motion.div>
  </motion.div>;
}
