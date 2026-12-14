"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const PHRASE = "Je construis des outils que les gens utilisent vraiment";

/**
 * Grande phrase qui glisse de droite à gauche pendant le défilement (épinglée environ 1,6 écran).
 * Avec « réduire les animations » (bascule en CSS, sans écart de rendu serveur) :
 * la phrase s'affiche simplement sur plusieurs lignes.
 */
export function Phrase() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["4%", "-68%"]);

  return (
    <>
      <section aria-label="Ce que je fais" className="hidden bg-ink px-5 py-24 text-creme motion-reduce:block sm:px-8">
        <p className="display text-[clamp(3.5rem,11vw,11rem)]">{PHRASE}.</p>
      </section>
      <section ref={ref} aria-label="Ce que je fais" className="relative h-[260vh] bg-ink text-creme motion-reduce:hidden">
        <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
          <p className="sr-only">{PHRASE}.</p>
          <motion.p aria-hidden="true" style={{ x }} className="display whitespace-nowrap text-[clamp(7rem,26vw,24rem)]">
            {PHRASE} <span className="text-rouge">—</span>
          </motion.p>
        </div>
      </section>
    </>
  );
}
