"use client";

import { useLang } from "@/lib/lang";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

const PHRASES = { fr: "Je construis des outils que les gens utilisent vraiment", en: "I build tools that people actually use" };

/**
 * Grande phrase qui glisse de droite à gauche pendant le défilement (épinglée environ 1,6 écran).
 * Avec « réduire les animations » (bascule en CSS, sans écart de rendu serveur) :
 * la phrase s'affiche simplement sur plusieurs lignes.
 */
export function Phrase() {
  const lang = useLang();
  const PHRASE = PHRASES[lang];
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const textRef = useRef<HTMLParagraphElement>(null);
  // Distance réelle à parcourir : largeur de la phrase moins l'écran (mesurée, pas en pourcentage),
  // pour que le dernier mot arrive toujours en entier, sur téléphone comme sur ordinateur.
  const dist = useRef(0);
  useEffect(() => {
    const measure = () => {
      const p = textRef.current;
      if (p) dist.current = Math.max(0, p.scrollWidth - window.innerWidth * 0.86);
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => undefined);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const x = useTransform(scrollYProgress, (v) => {
    const start = typeof window === "undefined" ? 0 : window.innerWidth * 0.04;
    return start - v * (dist.current + start);
  });

  return (
    <>
      <section aria-label={lang === "en" ? "What I do" : "Ce que je fais"} className="hidden bg-ink px-5 py-24 text-creme motion-reduce:block sm:px-8">
        <p className="display text-[clamp(3.5rem,11vw,11rem)]">{PHRASE}.</p>
      </section>
      <section ref={ref} aria-label={lang === "en" ? "What I do" : "Ce que je fais"} className="relative h-[300vh] bg-ink text-creme motion-reduce:hidden">
        <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
          <p className="sr-only">{PHRASE}.</p>
          <motion.p ref={textRef} aria-hidden="true" style={{ x }} className="display whitespace-nowrap text-[clamp(7rem,26vw,24rem)]">
            {PHRASE}<span className="text-rouge">.</span>
          </motion.p>
        </div>
      </section>
    </>
  );
}
