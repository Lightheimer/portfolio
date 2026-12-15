"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { LetterRise } from "./reveal";
import { Scramble } from "./scramble";
import { localHref } from "@/lib/i18n";
import { useLang } from "@/lib/lang";

/**
 * En-tête de page : numéro, titre géant aux lettres qui montent, phrase brouillée,
 * photo dévoilée par un volet qui glisse plus lentement que la page (parallaxe).
 */
export function PageHero({
  n,
  title,
  kicker,
  lead,
  photo,
  tone = "paper",
}: {
  n: string;
  title: string;
  kicker: string;
  lead: React.ReactNode;
  photo?: { src: string; w: number; h: number; alt: string };
  tone?: "paper" | "ink" | "rouge";
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const titleX = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const colors = { paper: "bg-paper text-ink", ink: "bg-ink text-creme", rouge: "on-rouge bg-rouge text-creme" }[tone];

  return (
    <section ref={ref} className={`relative min-h-[100svh] overflow-hidden px-5 pb-12 pt-24 sm:px-8 ${colors}`}>
      <div className="flex items-start justify-between gap-6 text-sm font-semibold uppercase tracking-[0.1em]">
        <span className={tone === "rouge" ? "text-ink" : "text-rouge"}>{n}</span>
        <Scramble text={kicker} className="text-right" />
      </div>
      <motion.div style={{ x: titleX }} className="relative z-20 mt-10">
        <LetterRise as="h1" text={title} delay={0.55} className="display block text-[clamp(4.5rem,19vw,22rem)]" />
      </motion.div>
      <div className="relative mt-8 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:items-end">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl text-[1.375rem] leading-snug sm:text-[1.75rem]"
        >
          {lead}
        </motion.div>
        {photo && (
          <motion.div
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="relative ml-auto w-[min(78vw,420px)] overflow-hidden md:-mt-[30vh]"
          >
            <motion.div style={{ y }}>
              <Image src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} preload sizes="(max-width: 768px) 78vw, 420px" className="h-auto w-full" />
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

/** Grande bande « page suivante » en bas de chaque page. */
export function NextPage({ href, label, n }: { href: string; label: string; n: string }) {
  const lang = useLang();
  return (
    <Link
      href={localHref(lang, href)}
      data-cursor={lang === "en" ? "Next" : "Suivant"}
      className="group relative block overflow-hidden bg-ink px-5 py-16 text-creme sm:px-8 sm:py-24"
    >
      <span className="text-sm font-semibold uppercase tracking-[0.1em] text-rouge">{lang === "en" ? "Next page" : "Page suivante"} · {n}</span>
      <span className="display mt-3 flex items-center gap-6 text-[clamp(4rem,14vw,14rem)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4">
        {label} <span aria-hidden="true" className="text-rouge transition-transform duration-700 group-hover:translate-x-6">→</span>
      </span>
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2 origin-left scale-x-0 bg-rouge transition-transform duration-700 group-hover:scale-x-100" />
    </Link>
  );
}
