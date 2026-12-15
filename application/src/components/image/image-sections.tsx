"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { portraits as portraitsFr, type Portrait } from "@/content/site";
import { contentFor } from "@/content/i18n-content";
import { useLang } from "@/lib/lang";

const FILM_INDEX: { i: number; fr: string; en: string }[] = [
  { i: 0, fr: "Lumière du jour", en: "Daylight" },
  { i: 2, fr: "En pied", en: "Full length" },
  { i: 4, fr: "Gris doux", en: "Soft grey" },
  { i: 7, fr: "Rouge", en: "Red" },
  { i: 6, fr: "Kaki", en: "Khaki" },
  { i: 10, fr: "Nuit", en: "Night" },
  { i: 8, fr: "Crème", en: "Cream" },
];

/** Portraits dans la langue de la page (textes alternatifs traduits). */
function usePortraits(): Portrait[] {
  return contentFor(useLang()).portraits;
}

/**
 * Le film : une bande de portraits qui défile horizontalement pendant qu'on descend
 * (section épinglée). Avec « réduire les animations », la bande devient une rangée qu'on fait glisser.
 */
export function Film({ onOpen }: { onOpen: (src: string) => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["2%", "-74%"]);
  const lang = useLang();
  const portraits = usePortraits();
  const FILM = FILM_INDEX.map((f) => ({ p: portraits[f.i], caption: f[lang] }));
  return (
    <section ref={ref} aria-label={lang === "en" ? "The film" : "Le film"} className="relative h-[320vh] bg-ink text-creme motion-reduce:h-auto">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden motion-reduce:static motion-reduce:h-auto motion-reduce:overflow-x-auto motion-reduce:py-16">
        <p className="mb-6 px-5 text-sm font-semibold uppercase tracking-[0.1em] text-rouge sm:px-8">{lang === "en" ? "The film · scroll" : "Le film · défile"}</p>
        <motion.ul style={{ x }} className="flex w-max gap-6 px-5 motion-reduce:!transform-none sm:px-8">
          {FILM.map(({ p, caption }, i) => (
            <li key={p.src} className="w-[min(70vw,440px)] shrink-0">
              <button type="button" onClick={() => onOpen(p.src)} className="block w-full" data-cursor={lang === "en" ? "View" : "Voir"} aria-label={lang === "en" ? `Enlarge: ${p.alt}` : `Agrandir : ${p.alt}`}>
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image src={p.src} alt={p.alt} fill sizes="(max-width: 768px) 70vw, 440px" className="object-cover" />
                </div>
              </button>
              <p className="mt-3 flex items-baseline justify-between">
                <span className="display text-4xl">{caption}</span>
                <span className="text-sm tabular-nums text-muted-on-ink">{String(i + 1).padStart(2, "0")}</span>
              </p>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

function Column({ items, y, onOpen }: { items: Portrait[]; y: MotionValue<string>; onOpen: (src: string) => void }) {
  const lang = useLang();
  return (
    <motion.ul style={{ y }} className="flex flex-col gap-4 motion-reduce:!transform-none">
      {items.map((p) => (
        <li key={p.src}>
          <button type="button" onClick={() => onOpen(p.src)} className="group block w-full overflow-hidden" data-cursor={lang === "en" ? "View" : "Voir"} aria-label={lang === "en" ? `Enlarge: ${p.alt}` : `Agrandir : ${p.alt}`}>
            <Image
              src={p.src}
              alt={p.alt}
              width={p.w}
              height={p.h}
              sizes="(max-width: 768px) 50vw, 33vw"
              className="h-auto w-full grayscale-[35%] transition-[transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:grayscale-0"
            />
          </button>
        </li>
      ))}
    </motion.ul>
  );
}

/** Mosaïque à trois colonnes qui glissent à des vitesses différentes. */
export function Mosaique({ onOpen }: { onOpen: (src: string) => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], ["6%", "-10%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["-4%", "8%"]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["10%", "-14%"]);
  const lang = useLang();
  const portraits = usePortraits();
  const rest = [portraits[1], portraits[3], portraits[5], portraits[9], portraits[11], portraits[12], portraits[13], portraits[14], portraits[15]];
  const cols = [rest.filter((_, i) => i % 3 === 0), rest.filter((_, i) => i % 3 === 1), rest.filter((_, i) => i % 3 === 2)];
  return (
    <section ref={ref} aria-label={lang === "en" ? "Mosaic" : "Mosaïque"} className="overflow-hidden bg-paper px-3 py-24 sm:px-6">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        <Column items={cols[0]} y={y1} onOpen={onOpen} />
        <Column items={cols[1]} y={y2} onOpen={onOpen} />
        <div className="hidden md:block">
          <Column items={cols[2]} y={y3} onOpen={onOpen} />
        </div>
        <div className="md:hidden">
          <Column items={cols[2]} y={y1} onOpen={onOpen} />
        </div>
      </div>
    </section>
  );
}

/** Une seule photo plein écran avec des mots géants qui passent devant. */
export function PleinCadre() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);
  const x1 = useTransform(scrollYProgress, [0, 1], ["30%", "-30%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-30%", "30%"]);
  const en = useLang() === "en";
  return (
    <section ref={ref} aria-label={en ? "Full frame" : "Plein cadre"} className="relative h-[110svh] overflow-hidden bg-ink">
      <motion.div style={{ scale }} className="absolute inset-0 motion-reduce:!transform-none">
        <Image src="/photos/16-veste-kaki-mouvement.jpg" alt={en ? "Samuel in a khaki jacket, in motion" : "Samuel en veste kaki, en mouvement"} fill sizes="100vw" className="object-cover object-[50%_30%]" />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 flex flex-col justify-center gap-4 text-creme mix-blend-difference">
        <motion.p style={{ x: x1 }} className="display whitespace-nowrap text-[clamp(5rem,16vw,16rem)] motion-reduce:!transform-none">
          {en ? "Calm · Precise" : "Calme · Précis"}
        </motion.p>
        <motion.p style={{ x: x2 }} className="display whitespace-nowrap text-right text-[clamp(5rem,16vw,16rem)] motion-reduce:!transform-none">
          {en ? "Poised · Free" : "Tenu · Libre"}
        </motion.p>
      </div>
    </section>
  );
}

/** Grande image au clic : Échap, flèches, focus rendu. */
export function useLightbox() {
  const [index, setIndex] = useState<number | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const open = useCallback((src: string) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setIndex(portraitsFr.findIndex((p) => p.src === src));
  }, []);
  const close = useCallback(() => {
    setIndex(null);
    lastFocus.current?.focus();
  }, []);
  return { index, setIndex, open, close };
}

export function Lightbox({ index, setIndex, close }: { index: number | null; setIndex: (i: number) => void; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) d.close();
  }, [index]);
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setIndex((index + 1) % portraitsFr.length);
      if (e.key === "ArrowLeft") setIndex((index - 1 + portraitsFr.length) % portraitsFr.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, setIndex]);
  const lang = useLang();
  const portraits = usePortraits();
  const p = index === null ? null : portraits[index];
  return (
    <dialog
      ref={ref}
      onClose={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      aria-label={p?.alt ?? "Portrait"}
      className="m-auto max-h-[100svh] max-w-[100vw] bg-transparent p-0 backdrop:bg-ink/92"
    >
      {p && index !== null && (
        <div className="flex max-h-[100svh] flex-col items-center gap-3 p-4">
          <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="90vw" className="h-auto max-h-[82svh] w-auto max-w-[92vw] object-contain" />
          <div className="flex items-center gap-2 text-creme">
            <button type="button" onClick={() => setIndex((index - 1 + portraits.length) % portraits.length)} className="min-h-11 px-3 text-sm uppercase">
              {lang === "en" ? "Previous" : "Précédente"}
            </button>
            <span className="text-sm tabular-nums">
              {index + 1} / {portraits.length}
            </span>
            <button type="button" onClick={() => setIndex((index + 1) % portraits.length)} className="min-h-11 px-3 text-sm uppercase">
              {lang === "en" ? "Next" : "Suivante"}
            </button>
            <button type="button" onClick={close} autoFocus className="ml-4 min-h-11 bg-creme px-4 text-sm font-semibold uppercase text-ink">
              {lang === "en" ? "Close" : "Fermer"}
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
