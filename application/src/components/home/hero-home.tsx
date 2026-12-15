"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { LetterRise } from "@/components/site/reveal";
import { useT } from "@/lib/lang";

/** Délai d'entrée : après l'ouverture si elle est jouée, tout de suite sinon. */
function useEntryDelay() {
  const [delay, setDelay] = useState<number | null>(null);
  useEffect(() => {
    const off = document.documentElement.dataset.intro === "off";
    const id = requestAnimationFrame(() => setDelay(off ? 0.35 : 2.25));
    return () => cancelAnimationFrame(id);
  }, []);
  return delay;
}

/**
 * Accueil : nom en lettres qui montent, portrait qui s'incline avec la souris,
 * badge rond qui tourne, noms qui s'écartent au défilement.
 */
export function HeroHome() {
  const ref = useRef<HTMLElement>(null);
  const delay = useEntryDelay();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const left = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const right = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);

  // inclinaison du portrait selon la souris
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 120, damping: 14 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 14 });

  const ready = delay !== null;
  const t = useT();

  return (
    <section
      ref={ref}
      aria-label={t("Présentation", "Introduction")}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-paper px-5 pb-8 pt-20 sm:px-8"
    >
      <h1 className="sr-only">{t("Junior Samuel Koudji, développeur full-stack, image et récit", "Junior Samuel Koudji, full-stack developer, image and storytelling")}</h1>

      <motion.div aria-hidden="true" style={{ x: left }} className="relative z-0">
        {ready ? (
          <LetterRise text="Samuel" delay={delay} className="display block text-[clamp(5.5rem,25vw,28rem)] text-ink" />
        ) : (
          <span className="display block text-[clamp(5.5rem,25vw,28rem)] opacity-0">Samuel</span>
        )}
      </motion.div>

      <motion.div
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        animate={ready ? { clipPath: "inset(0% 0 0 0)" } : undefined}
        transition={{ duration: 1.1, delay: (delay ?? 0) + 0.35, ease: [0.76, 0, 0.24, 1] }}
        className="relative z-10 mx-auto my-4 w-[min(56vw,240px)] sm:absolute sm:left-[5%] sm:top-[54%] sm:my-0 sm:w-[min(25vw,330px,32svh)] sm:-translate-y-1/2"
        style={{ perspective: 900 }}
      >
        <motion.div style={{ rotateX: rx, rotateY: ry }} className="frame -rotate-2" data-cursor={t("Moi", "Me")}>
          <Image
            src="/photos/03-portrait-sherpa-cravate.jpg"
            alt={t("Portrait de Samuel Koudji en veste sherpa et cravate", "Portrait of Samuel Koudji in a sherpa jacket and tie")}
            width={1122}
            height={1402}
            preload
            sizes="(max-width: 640px) 56vw, 330px"
            className="h-auto w-full"
          />
        </motion.div>
      </motion.div>

      {/* badge rond qui tourne */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={ready ? { opacity: 1, scale: 1 } : undefined}
        transition={{ duration: 0.8, delay: (delay ?? 0) + 0.9 }}
        className="absolute right-6 top-24 z-20 hidden h-32 w-32 md:block"
      >
        <svg viewBox="0 0 120 120" className="h-full w-full animate-[spin_16s_linear_infinite] motion-reduce:animate-none">
          <defs>
            <path id="cercle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
          </defs>
          <text className="fill-ink text-[10.5px] font-semibold uppercase tracking-[0.22em]">
            <textPath href="#cercle">From Serenity · Paris · Lomé ·</textPath>
          </text>
        </svg>
        <span className="display absolute inset-0 flex items-center justify-center text-3xl text-rouge">✦</span>
      </motion.div>

      <motion.div aria-hidden="true" style={{ x: right }} className="relative z-0 self-end text-right">
        {ready ? (
          <LetterRise text="Koudji" delay={(delay ?? 0) + 0.15} className="display block text-[clamp(5.5rem,25vw,28rem)] text-rouge" />
        ) : (
          <span className="display block text-[clamp(5.5rem,25vw,28rem)] opacity-0">Koudji</span>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={ready ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.9, delay: (delay ?? 0) + 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 mt-6 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end"
      >
        <p className="max-w-md text-[1.375rem] font-medium leading-tight sm:text-[1.625rem]">
          {t("Je code des produits, je pose devant l’objectif, j’écris des histoires.", "I build products, I stand in front of the camera, I write stories.")}{" "}
          <span className="serif-it">{t("Trois façons de raconter la même personne.", "Three ways of telling the same person.")}</span>
        </p>
        <Link
          href="#portes"
          className="inline-flex min-h-12 items-center gap-3 text-sm font-semibold uppercase tracking-[0.08em]"
        >
          <span className="inline-block h-px w-10 bg-ink" aria-hidden="true" /> {t("Choisir une porte", "Pick a door")}
        </Link>
      </motion.div>
    </section>
  );
}
