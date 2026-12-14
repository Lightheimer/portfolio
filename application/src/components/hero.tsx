"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { identity } from "@/content/site";

/**
 * Affiche d'ouverture : nom en capitales géantes qui s'écartent au défilement,
 * portrait encadré au centre, rôle et deux actions en bas.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const left = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const right = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  return (
    <section
      id="haut"
      ref={ref}
      aria-label="Présentation"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-paper px-5 pb-8 pt-20 sm:px-8"
    >
      <h1 className="sr-only">
        {identity.fullName}, {identity.role}
      </h1>

      <motion.p
        aria-hidden="true"
        style={reduce ? undefined : { x: left }}
        className="display relative z-0 -ml-[0.04em] text-[clamp(5.5rem,24vw,27rem)] text-ink"
      >
        {identity.firstName}
      </motion.p>

      <motion.div
        style={reduce ? undefined : { y: photoY }}
        className="frame relative z-10 mx-auto my-4 w-[min(56vw,240px)] -rotate-2 sm:absolute sm:left-[5%] sm:top-[54%] sm:my-0 sm:w-[min(25vw,330px,32svh)] sm:-translate-y-1/2"
      >
        <Image
          src="/photos/01-hero-capuche-echarpe.jpg"
          alt="Portrait de Samuel Koudji, capuche camouflage et écharpe crème"
          width={1088}
          height={1445}
          preload
          sizes="(max-width: 640px) 56vw, 330px"
          className="h-auto w-full"
        />
      </motion.div>

      <motion.p
        aria-hidden="true"
        style={reduce ? undefined : { x: right }}
        className="display relative z-20 -mr-[0.04em] self-end text-right text-[clamp(5.5rem,24vw,27rem)] text-rouge"
      >
        {identity.lastName}
      </motion.p>

      <div className="relative z-20 mt-6 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
        <div className="max-w-md">
          <p className="text-[1.375rem] font-medium leading-tight sm:text-[1.625rem]">
            {identity.role}. <span className="serif-it">Produits, boutiques et outils métier</span> qui tournent
            vraiment.
          </p>
          <p className="mt-3 text-sm uppercase tracking-[0.08em] text-muted">
            {identity.cities} · {identity.availability}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="#projets"
            className="inline-flex min-h-12 items-center bg-ink px-6 text-sm font-semibold uppercase tracking-[0.08em] text-creme transition-transform duration-200 hover:-translate-y-0.5"
          >
            Voir les projets
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-12 items-center border-2 border-ink px-6 text-sm font-semibold uppercase tracking-[0.08em] transition-colors duration-200 hover:bg-ink hover:text-creme"
          >
            Me contacter
          </a>
        </div>
      </div>
    </section>
  );
}
