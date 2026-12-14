"use client";

import Image from "next/image";
import { animate, motion, useInView, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Rise } from "@/components/site/reveal";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setV(to));
      return () => cancelAnimationFrame(id);
    }
    const c = animate(0, to, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {v}
      {suffix}
    </span>
  );
}

const STATS = [
  { to: 3, suffix: " ans", label: "à livrer pour de vrais clients" },
  { to: 15, suffix: "+", label: "applications construites" },
  { to: 8, suffix: "", label: "produits en ligne aujourd'hui" },
  { to: 18, suffix: "/20", label: "à la soutenance CAMEG" },
];

/** Chiffres qui défilent en entrant dans l'écran. */
export function Stats() {
  return (
    <section aria-label="En chiffres" className="bg-ink px-5 py-20 text-creme sm:px-8 sm:py-28">
      <ul className="grid gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <li key={s.label} className="border-t border-creme/20 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <Rise delay={i * 0.08}>
              <p className="display text-[clamp(4.5rem,9vw,8.5rem)] text-rouge">
                <Counter to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-2 max-w-[14rem] text-lg leading-snug">{s.label}</p>
            </Rise>
          </li>
        ))}
      </ul>
    </section>
  );
}

const STEPS = [
  { t: "Écouter", d: "Ce qui vous fait perdre du temps, ce que vos clients demandent, ce qui doit marcher le premier jour." },
  { t: "Dessiner", d: "Un parcours simple, une maquette qu'on peut cliquer, des choix écrits noir sur blanc." },
  { t: "Construire", d: "Du code testé à chaque étape, livré par petites versions, jamais d'effet tunnel." },
  { t: "Mettre en ligne", d: "Production surveillée, sauvegardes, explications claires pour l'équipe qui l'utilise." },
];

/**
 * La méthode : les étapes défilent pendant qu'une photo (détail de montre) reste épinglée
 * et tourne doucement : le temps, bien utilisé.
 */
export function Methode() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-8, 8]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1, 1.15]);
  return (
    <section ref={ref} aria-labelledby="methode-titre" className="bg-paper px-5 py-24 text-ink sm:px-8 sm:py-32">
      <h2 id="methode-titre" className="display text-[clamp(4rem,12vw,11rem)]">
        La méthode
      </h2>
      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="relative hidden lg:block">
          <div className="sticky top-[14svh]">
            <motion.div style={{ rotate, scale }} className="frame w-[min(32vw,440px)]">
              <Image src="/photos/17-detail-montre.jpg" alt="Détail d'une montre au poignet" width={1445} height={1088} sizes="440px" className="h-auto w-full" />
            </motion.div>
          </div>
        </div>
        <ol className="flex flex-col">
          {STEPS.map((s, i) => (
            <li key={s.t} className="border-t border-ink/25 py-10 lg:min-h-[42svh]">
              <Rise>
                <p className="text-sm font-semibold tracking-[0.1em] text-rouge">0{i + 1}</p>
                <h3 className="display mt-2 text-[clamp(3rem,7vw,6.5rem)]">{s.t}</h3>
                <p className="mt-3 max-w-md text-[1.25rem] leading-snug">{s.d}</p>
              </Rise>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
