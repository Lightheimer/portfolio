"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { LetterRise, Rise, Unveil } from "@/components/site/reveal";
import { TornEdge } from "@/components/site/torn-edge";

/** RADIANCE : le roman, et l'atelier qui le porte (The Book). */
export function Radiance() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0.2, 1, 0.3]);
  return (
    <section ref={ref} aria-labelledby="radiance-titre" className="relative overflow-hidden bg-ink px-5 py-28 text-creme sm:px-8 sm:py-36">
      <motion.div
        aria-hidden="true"
        style={{ opacity: glow }}
        className="pointer-events-none absolute left-1/2 top-1/3 h-[70vw] w-[70vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(210,35,27,0.45),transparent_62%)] blur-2xl"
      />
      <p className="serif-it relative text-xl text-muted-on-ink">Roman · shōnen · en cours</p>
      <h2 id="radiance-titre" className="relative">
        <LetterRise inView text="Radiance" className="display block text-[clamp(5rem,22vw,24rem)] text-rouge" stagger={0.06} />
      </h2>
      <div className="relative mt-8 grid gap-12 md:grid-cols-2 md:items-end">
        <Rise>
          <p className="max-w-xl text-[1.375rem] leading-snug sm:text-[1.75rem]">
            Une héroïne, des sorts qui se lancent avec les mains, un narrateur qui en sait plus qu&apos;il ne le dit. Je l&apos;écris chapitre après chapitre, et je l&apos;écris <span className="serif-it">pour qu&apos;on le vive</span>.
          </p>
          <p className="mt-6 max-w-xl text-lg leading-snug text-muted-on-ink">
            Pour lui, j&apos;ai construit The Book : un atelier privé pour écrire, lire et annoter, qui marche même hors ligne.
            Prochaine étape : une lecture cinématique, avec de vraies voix, de la musique, et des images qui passent en flash.
          </p>
        </Rise>
        <Unveil from="right" className="frame">
          <Image src="/projets/thebook-desktop.jpg" alt="The Book, l'atelier d'écriture de Samuel" width={1600} height={1000} sizes="(max-width: 768px) 92vw, 45vw" className="h-auto w-full" />
        </Unveil>
      </div>
    </section>
  );
}

/** La pochette de La Voix Bleue : elle tourne doucement et grandit au défilement. */
export function VoixBleue() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-10, 6]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.86, 1, 0.94]);
  return (
    <section ref={ref} aria-labelledby="voix-titre" className="relative bg-paper px-5 py-28 sm:px-8 sm:py-36">
      <TornEdge color="#ece6da" />
      <div className="grid gap-12 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] md:items-center">
        <motion.div style={{ rotate, scale }} className="frame mx-auto w-[min(80vw,460px)] motion-reduce:!transform-none">
          <Image src="/photos/21-cover-la-voix-bleue.jpg" alt="Pochette de La Voix Bleue" width={1122} height={1402} sizes="(max-width: 768px) 80vw, 460px" className="h-auto w-full" />
        </motion.div>
        <Rise>
          <p className="serif-it text-xl text-muted">Pochette · direction artistique</p>
          <h2 id="voix-titre" className="display mt-2 text-[clamp(3.5rem,9vw,8.5rem)]">
            La Voix Bleue
          </h2>
          <p className="mt-4 max-w-lg text-[1.25rem] leading-snug">
            Une pochette pensée comme une affiche : trois mots en rouge, un dos, et la tension entre les deux. Le même
            soin que pour une interface, appliqué à une image.
          </p>
        </Rise>
      </div>
    </section>
  );
}
