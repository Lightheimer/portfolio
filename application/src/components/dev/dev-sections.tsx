"use client";

import Image from "next/image";
import { animate, motion, useInView, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Rise } from "@/components/site/reveal";
import { useLang } from "@/lib/lang";

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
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
  { to: 3, suffix: { fr: " ans", en: " yrs" }, label: { fr: "à livrer pour de vrais clients", en: "shipping for real clients" } },
  { to: 15, suffix: { fr: "+", en: "+" }, label: { fr: "applications construites", en: "applications built" } },
  { to: 8, suffix: { fr: "", en: "" }, label: { fr: "produits en ligne aujourd'hui", en: "products live today" } },
  { to: 18, suffix: { fr: "/20", en: "/20" }, label: { fr: "à la soutenance CAMEG", en: "at the CAMEG thesis defence" } },
];

/** Chiffres qui défilent en entrant dans l'écran. */
export function Stats() {
  const lang = useLang();
  return (
    <section aria-label={lang === "en" ? "In numbers" : "En chiffres"} className="bg-ink px-5 py-20 text-creme sm:px-8 sm:py-28">
      <ul className="grid gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <li key={s.label.fr} className="border-t border-creme/20 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <Rise delay={i * 0.08}>
              <p className="display text-[clamp(4.5rem,9vw,8.5rem)] text-rouge">
                <Counter to={s.to} suffix={s.suffix[lang]} />
              </p>
              <p className="mt-2 max-w-[14rem] text-lg leading-snug">{s.label[lang]}</p>
            </Rise>
          </li>
        ))}
      </ul>
    </section>
  );
}

const STEPS = [
  {
    t: { fr: "Écouter", en: "Listen" },
    d: {
      fr: "Ce qui vous fait perdre du temps, ce que vos clients demandent, ce qui doit marcher le premier jour.",
      en: "What wastes your time, what your customers ask for, what has to work on day one.",
    },
    shot: "/projets/h4c-mobile.jpg",
    who: "Hack4Children · UNICEF Togo",
  },
  {
    t: { fr: "Dessiner", en: "Design" },
    d: {
      fr: "Un parcours simple, une maquette qu'on peut cliquer, des choix écrits noir sur blanc.",
      en: "A simple flow, a clickable mock-up, decisions written down in black and white.",
    },
    shot: "/projets/thebook-mobile.jpg",
    who: "The Book",
  },
  {
    t: { fr: "Construire", en: "Build" },
    d: {
      fr: "Du code testé à chaque étape, livré par petites versions, jamais d'effet tunnel.",
      en: "Code tested at every step, shipped in small releases, never disappearing for months.",
    },
    shot: "/projets/wesley-mobile.jpg",
    who: "Wesley World Shoes",
  },
  {
    t: { fr: "Mettre en ligne", en: "Ship" },
    d: {
      fr: "Production surveillée, sauvegardes, explications claires pour l'équipe qui l'utilise.",
      en: "Monitored production, backups, clear explanations for the team that uses it.",
    },
    shot: "/projets/cre-accueil-mobile.jpg",
    who: "Espace entreprise · ITIC Paris",
  },
];

/**
 * La méthode : les étapes défilent pendant qu'un téléphone reste épinglé. Son écran change
 * à chaque étape et montre un vrai produit livré, comme une preuve à côté de la promesse.
 */
export function Methode() {
  const lang = useLang();
  const ref = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  const tilt = useTransform(scrollYProgress, [0, 1], [-4, 4]);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length))));
  });
  return (
    <section aria-labelledby="methode-titre" className="bg-paper px-5 py-24 text-ink sm:px-8 sm:py-32">
      <h2 id="methode-titre" className="display text-[clamp(4rem,12vw,11rem)]">
        {lang === "en" ? "The method" : "La méthode"}
      </h2>
      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="relative hidden lg:block" aria-hidden="true">
          <div className="sticky top-[12svh] flex flex-col items-center">
            <motion.div
              style={{ rotate: tilt }}
              className="relative aspect-[390/844] w-[min(22vw,300px)] overflow-hidden rounded-[2.4rem] border-[10px] border-ink bg-ink shadow-[24px_24px_0_#d2231b]"
            >
              {STEPS.map((s, i) => (
                <motion.div
                  key={s.shot}
                  className="absolute inset-0"
                  initial={false}
                  animate={{ clipPath: i <= active ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)" }}
                  transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                  style={{ zIndex: i }}
                >
                  <Image src={s.shot} alt="" fill sizes="300px" className="object-cover object-top" />
                </motion.div>
              ))}
            </motion.div>
            <p className="mt-8 h-6 text-sm font-semibold uppercase tracking-[0.12em] text-rouge">{STEPS[active].who}</p>
          </div>
        </div>
        <ol ref={ref} className="flex flex-col">
          {STEPS.map((s, i) => (
            <li key={s.t.fr} className="border-t border-ink/25 py-10 lg:min-h-[48svh]">
              <Rise>
                <p className="text-sm font-semibold tracking-[0.1em] text-rouge">0{i + 1}</p>
                <h3
                  className={`display mt-2 text-[clamp(3rem,7vw,6.5rem)] transition-opacity duration-500 ${i === active ? "lg:opacity-100" : "lg:opacity-30"}`}
                >
                  {s.t[lang]}
                </h3>
                <p className="mt-3 max-w-md text-[1.25rem] leading-snug">{s.d[lang]}</p>
                <div className="mt-6 flex items-center gap-4 lg:hidden">
                  <div className="relative aspect-[390/844] w-28 shrink-0 overflow-hidden rounded-2xl border-[5px] border-ink">
                    <Image src={s.shot} alt={lang === "en" ? `${s.who} screen` : `Écran de ${s.who}`} fill sizes="112px" className="object-cover object-top" />
                  </div>
                  <p className="text-sm font-semibold uppercase tracking-[0.1em] text-rouge">{s.who}</p>
                </div>
              </Rise>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
