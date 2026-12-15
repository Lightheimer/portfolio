"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { useState } from "react";
import { useT } from "@/lib/lang";

const DOORS = [
  {
    href: "/developpement",
    n: "01",
    title: { fr: "Développement", en: "Development" },
    line: { fr: "Produits, boutiques, outils métier", en: "Products, shops, business tools" },
    photo: "/photos/06-au-bureau-ordinateur.jpg",
    w: 1086,
    h: 1448,
  },
  {
    href: "/image",
    n: "02",
    title: { fr: "Image", en: "Image" },
    line: { fr: "Portraits, mode, lumière", en: "Portraits, fashion, light" },
    photo: "/photos/09-casquette-rouge.jpg",
    w: 1122,
    h: 1402,
  },
  {
    href: "/creations",
    n: "03",
    title: { fr: "Créations", en: "Creations" },
    line: { fr: "Un roman, une pochette, un atelier", en: "A novel, a cover, a workshop" },
    photo: "/photos/21-cover-la-voix-bleue.jpg",
    w: 1122,
    h: 1402,
  },
  {
    href: "/parcours",
    n: "04",
    title: { fr: "Parcours", en: "Journey" },
    line: { fr: "De Lomé à Paris, année par année", en: "From Lomé to Paris, year by year" },
    photo: "/photos/15-fauteuil-ambiance.jpg",
    w: 1086,
    h: 1448,
  },
];

/**
 * Les portes : quatre panneaux. Sur ordinateur, celui survolé s'ouvre (largeur, couleur,
 * texte), les autres se resserrent. Sur téléphone, les panneaux s'empilent et se dévoilent.
 */
export function Portes() {
  const [active, setActive] = useState(0);
  const t = useT();
  return (
    <section id="portes" aria-labelledby="portes-titre" className="bg-ink px-3 pb-3 pt-24 text-creme sm:px-4">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 px-2 sm:px-4">
        <h2 id="portes-titre" className="display text-[clamp(3.5rem,10vw,9rem)]">
          {t("Quatre portes", "Four doors")}
        </h2>
        <p className="serif-it max-w-xs text-lg text-muted-on-ink">{t("Entrez par celle qui vous ressemble.", "Walk through the one that feels like you.")}</p>
      </div>

      {/* Ordinateur */}
      <ul className="hidden h-[78svh] gap-3 lg:flex" onMouseLeave={() => undefined}>
        {DOORS.map((d, i) => {
          const on = active === i;
          return (
            <motion.li
              key={d.href}
              layout
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              animate={{ flexGrow: on ? 3.2 : 1 }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              className="relative basis-0 overflow-hidden"
            >
              <Link href={t.href(d.href)} className="group absolute inset-0 block" data-cursor={t("Entrer", "Enter")}>
                <Image
                  src={d.photo}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className={`object-cover transition-[filter,transform] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    on ? "scale-100 grayscale-0" : "scale-110 grayscale"
                  }`}
                />
                <span className={`absolute inset-0 transition-colors duration-700 ${on ? "bg-ink/25" : "bg-ink/60"}`} />
                <span className="absolute left-5 top-5 text-sm font-semibold tracking-[0.1em] text-rouge">{d.n}</span>
                {/* Bouton « Entrer » : on voit tout de suite que la porte s'ouvre. */}
                <span
                  aria-hidden="true"
                  className={`absolute right-5 top-5 flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-500 ${
                    on ? "bg-creme px-4 py-3 text-ink shadow-[5px_5px_0_#d2231b]" : "h-11 w-11 justify-center bg-creme/90 text-ink"
                  }`}
                >
                  {on ? <>{t("Entrer", "Enter")} <span className="transition-transform group-hover:translate-x-1">→</span></> : <span className="relative flex h-full w-full items-center justify-center"><span className="absolute inset-0 animate-ping bg-creme/60 motion-reduce:animate-none" />+</span>}
                </span>
                <span
                  className={`display absolute bottom-6 left-5 origin-bottom-left whitespace-nowrap text-[clamp(3rem,5.5vw,6.5rem)] transition-transform duration-700 ${
                    on ? "rotate-0" : "-rotate-90 translate-x-[0.9em]"
                  }`}
                >
                  {d.title[t.lang]}
                </span>
                <span
                  className={`absolute bottom-7 right-5 max-w-[14rem] text-right text-base transition-opacity duration-500 ${
                    on ? "opacity-100 delay-300" : "opacity-0"
                  }`}
                >
                  {d.line[t.lang]} <span aria-hidden="true">→</span>
                </span>
              </Link>
            </motion.li>
          );
        })}
      </ul>

      {/* Téléphone et tablette */}
      <ul className="flex flex-col gap-3 lg:hidden">
        {DOORS.map((d, i) => (
          <motion.li
            key={d.href}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="relative h-[46svh]"
          >
            <motion.div
              className="absolute inset-0 overflow-hidden"
              variants={{
                hidden: { clipPath: "inset(0 0 100% 0)" },
                show: { clipPath: "inset(0 0 0% 0)", transition: { duration: 1, delay: i * 0.05, ease: [0.76, 0, 0.24, 1] } },
              }}
            >
              <Link href={t.href(d.href)} className="absolute inset-0 block">
                <Image src={d.photo} alt="" fill sizes="100vw" className="object-cover" />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                <span className="absolute left-4 top-4 text-sm font-semibold tracking-[0.1em] text-rouge">{d.n}</span>
                <span aria-hidden="true" className="absolute right-4 top-4 flex items-center gap-2 bg-creme px-4 py-3 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-ink shadow-[5px_5px_0_#d2231b]">
                  {t("Entrer", "Enter")} <span>→</span>
                </span>
                <span className="absolute bottom-5 left-4 right-4">
                  <span className="display block text-[clamp(3.25rem,14vw,6rem)]">{d.title[t.lang]}</span>
                  <span className="mt-1 block text-base">
                    {d.line[t.lang]} <span aria-hidden="true">→</span>
                  </span>
                </span>
              </Link>
            </motion.div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
