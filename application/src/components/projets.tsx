"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { type Project } from "@/content/site";
import { contentFor } from "@/content/i18n-content";
import { useT } from "@/lib/lang";
import { TornEdge } from "@/components/site/torn-edge";

function Poster({ p, className = "" }: { p: Project; className?: string }) {
  if (!p.image && p.poster) {
    return (
      <div
        className={`flex aspect-[4/5] w-full flex-col justify-between p-4 ${className}`}
        style={{ background: p.poster.bg, color: p.poster.fg }}
      >
        <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em]">{p.kind}</span>
        <span className="display text-[clamp(3.5rem,9vw,7rem)]">{p.poster.word}</span>
        <span className="serif-it text-sm">{p.title}</span>
      </div>
    );
  }
  return (
    <div className={`relative aspect-[4/5] w-full overflow-hidden bg-ink-2 ${className}`}>
      <Image
        src={p.imageMobile ?? p.image}
        alt=""
        fill
        sizes="(max-width: 768px) 40vw, 240px"
        className="object-cover object-top"
      />
    </div>
  );
}

/** Anneau d'affiches qui tourne au défilement (référence : premotio). Coupé si mouvement réduit. */
function Ring() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [30, -210]);
  const projects = contentFor(useT().lang).projects;
  const n = projects.length;
  return (
    <div ref={ref} aria-hidden="true" className="relative h-[70svh] overflow-hidden motion-reduce:hidden md:h-[92svh]" style={{ perspective: "1600px" }}>
      <motion.div
        className="absolute left-1/2 top-1/2 h-0 w-0"
        style={{ rotateY: rotate, rotateX: -8, transformStyle: "preserve-3d" }}
      >
        {projects.map((p, i) => (
          <div
            key={p.slug}
            className="absolute -left-[clamp(60px,9vw,120px)] -top-[clamp(75px,11vw,150px)] w-[clamp(120px,18vw,240px)]"
            style={{ transform: `rotateY(${(360 / n) * i}deg) translateZ(clamp(220px, 34vw, 520px))`, backfaceVisibility: "hidden" }}
          >
            <Poster p={p} />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * Réalisations : anneau d'affiches, puis liste à flèche avec aperçu collant (bureau)
 * et cartes empilées (téléphone).
 */
export function Projets() {
  const t = useT();
  const projects = contentFor(t.lang).projects;
  const [active, setActive] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    itemRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const p = projects[active];

  return (
    <section id="projets" aria-labelledby="projets-titre" className="relative bg-ink text-creme">
      <TornEdge color="#0f0e0c" variant={1} />
      <div className="px-5 pt-24 sm:px-8 sm:pt-32">
        <h2 id="projets-titre" className="display text-[clamp(4.5rem,17vw,17rem)]">
          {t("Réalisations", "Work")} <span className="align-top font-sans text-2xl tracking-normal text-rouge">({projects.length})</span>
        </h2>
        <p className="mt-4 max-w-xl text-[1.25rem] leading-snug text-muted-on-ink sm:text-[1.5rem]">
          {t("Des produits en ligne, utilisés par de vraies personnes.", "Live products, used by real people.")}{" "}
          <span className="serif-it text-creme">{t("Choisissez-en un.", "Pick one.")}</span>
        </p>
      </div>

      <Ring />

      {/* Bureau : liste + aperçu collant */}
      <div className="mx-auto hidden max-w-[1400px] grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] gap-12 px-8 pb-32 md:grid">
        <ol>
          {projects.map((proj, i) => (
            <li
              key={proj.slug}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              data-index={i}
              className="py-[6svh]"
            >
              <Link
                href={t.href(`/projets/${proj.slug}`)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                data-cursor={t("Lire", "Read")}
                className={`display flex items-center gap-4 text-left text-[clamp(3rem,6.2vw,6.5rem)] transition-colors duration-300 ${
                  active === i ? "text-creme" : "text-creme/30 hover:text-creme/60"
                }`}
              >
                <span aria-hidden="true" className={`transition-[width,opacity] duration-300 ${active === i ? "w-[0.8em] opacity-100" : "w-0 opacity-0"} overflow-hidden text-rouge`}>
                  →
                </span>
                {proj.title}
              </Link>
            </li>
          ))}
        </ol>
        <div className="sticky top-[12svh] h-fit self-start" aria-live="polite">
          <div className="frame">
            {p.image ? (
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink-2">
                <Image key={p.slug} src={p.image} alt={t(`Aperçu de ${p.title}`, `${p.title} preview`)} fill sizes="45vw" className="object-cover object-top" />
              </div>
            ) : (
              <Poster p={p} className="!aspect-[16/10]" />
            )}
          </div>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.12em] text-rouge">
            {p.kind} · {p.year} · {p.status}
          </p>
          <p className="mt-3 text-[1.375rem] leading-snug">{p.summary}</p>
          <p className="mt-3 text-sm text-muted-on-ink">{p.stack}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={t.href(`/projets/${p.slug}`)}
              className="inline-flex min-h-12 items-center gap-2 bg-rouge px-6 text-sm font-semibold uppercase tracking-[0.08em] text-creme shadow-[5px_5px_0_#f5f0e6] transition-transform hover:-translate-y-0.5"
            >
              {t("Lire l’histoire", "Read the story")} <span aria-hidden="true">→</span>
            </Link>
            {p.href && (
              <a href={p.href} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center bg-creme px-6 text-sm font-semibold uppercase tracking-[0.08em] text-ink">
                {t("Voir en ligne", "See it live")} <span className="sr-only">{t("(nouvel onglet)", "(new tab)")}</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Téléphone : cartes */}
      <ol className="flex flex-col gap-14 px-5 pb-24 md:hidden">
        {projects.map((proj) => (
          <li key={proj.slug}>
            <Link href={t.href(`/projets/${proj.slug}`)} className="block frame">
              {proj.image ? (
                <Image src={proj.image} alt={t(`Aperçu de ${proj.title}`, `${proj.title} preview`)} width={1600} height={1000} sizes="92vw" className="aspect-[16/10] h-auto w-full object-cover object-top" />
              ) : (
                <Poster p={proj} className="!aspect-[16/10]" />
              )}
            </Link>
            <h3 className="display mt-5 text-[3.25rem]">
              <Link href={t.href(`/projets/${proj.slug}`)}>{proj.title}</Link>
            </h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-rouge">
              {proj.kind} · {proj.status}
            </p>
            <p className="mt-3 text-lg leading-snug">{proj.summary}</p>
            <p className="mt-2 text-sm text-muted-on-ink">{proj.stack}</p>
            <div className="mt-5 flex flex-wrap items-center gap-5">
              <Link
                href={t.href(`/projets/${proj.slug}`)}
                className="inline-flex min-h-11 items-center gap-2 bg-rouge px-5 text-xs font-semibold uppercase tracking-[0.1em] text-creme shadow-[4px_4px_0_#f5f0e6]"
              >
                {t("Lire l’histoire", "Read the story")} <span aria-hidden="true">→</span>
              </Link>
              {proj.href && (
                <a href={proj.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center underline decoration-rouge decoration-2 underline-offset-4">
                  {t("Voir en ligne", "See it live")} <span className="sr-only">{t("(nouvel onglet)", "(new tab)")}</span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
