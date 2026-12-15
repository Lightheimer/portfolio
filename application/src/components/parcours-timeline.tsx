"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { type Tone } from "@/content/site";
import { contentFor } from "@/content/i18n-content";
import { useLang } from "@/lib/lang";
import { LetterRise } from "@/components/site/reveal";
import { TornEdge } from "@/components/site/torn-edge";

const TONES: Record<Tone, { bg: string; fill: string; text: string; muted: string; year: string; rule: string }> = {
  paper: { bg: "bg-paper", fill: "#ece6da", text: "text-ink", muted: "text-muted", year: "text-ink", rule: "bg-ink/25" },
  rouge: { bg: "bg-rouge on-rouge", fill: "#d2231b", text: "text-creme", muted: "text-creme/80", year: "text-creme", rule: "bg-creme/40" },
  ink: { bg: "bg-ink", fill: "#0f0e0c", text: "text-creme", muted: "text-muted-on-ink", year: "text-creme", rule: "bg-creme/25" },
};

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Le parcours raconté en chapitres puis en années (référence : daddyyankee) :
 * année géante, filet vertical, texte court, photo encadrée ; bords déchirés entre les couleurs.
 */
export function Parcours() {
  const lang = useLang();
  const { chapters, moments } = contentFor(lang);
  // Avec « réduire les animations », MotionConfig (reducedMotion="user") ne garde que le fondu.
  const enter = (delay = 0) => ({
    initial: { opacity: 0, y: 48 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 as const },
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section id="parcours" aria-labelledby="parcours-titre" className="relative">
      <div className="relative bg-paper px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <h1 id="parcours-titre" className="text-center">
          <LetterRise text={lang === "en" ? "Journey" : "Parcours"} delay={0.55} className="display block text-[clamp(4.5rem,19vw,20rem)] text-rouge" />
        </h1>
        <ol className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-1">
          {chapters.map((c) => (
            <li key={c.n} className="flex items-baseline gap-3">
              <span className="display text-[clamp(2.25rem,6vw,4rem)]">
                {c.n}. {c.title}
              </span>
              <span className="serif-it text-base text-muted sm:text-lg">{c.dates}</span>
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-12 max-w-2xl text-center text-[1.375rem] leading-snug sm:text-[1.75rem]">
          {lang === "en" ? (
            <>
              From Lomé to Paris: internships, clients, a national hackathon and a school. Always the same thing at the
              centre, <span className="serif-it">shipping useful tools</span>.
            </>
          ) : (
            <>
              De Lomé à Paris : des stages, des clients, un hackathon national et une école. Toujours la même chose au
              centre, <span className="serif-it">livrer des outils utiles</span>.
            </>
          )}
        </p>
      </div>

      {moments.map((m, i) => {
        const t = TONES[m.tone];
        const prev = i === 0 ? "paper" : moments[i - 1].tone;
        const edge = m.tone !== prev;
        const photoLeft = i % 2 === 1;
        return (
          <article
            key={`${m.year}-${m.title}`}
            aria-labelledby={`moment-${i}`}
            className={`relative ${t.bg} ${t.text} px-5 py-20 sm:px-8 sm:py-28`}
          >
            {edge && <TornEdge color={t.fill} variant={(i % 2) as 0 | 1} />}
            <div className="mx-auto grid max-w-[1400px] gap-8 md:grid-cols-[minmax(0,1.1fr)_1px_minmax(0,1fr)] md:gap-12">
              <motion.div {...enter()} className={photoLeft ? "md:order-3" : ""}>
                <p className={`serif-it text-lg ${t.muted}`}>{m.chapter}</p>
                <p aria-hidden="true" className={`display text-[clamp(7rem,20vw,19rem)] ${t.year}`}>
                  {m.year}
                </p>
              </motion.div>
              <div aria-hidden="true" className={`hidden md:order-2 md:block ${t.rule}`} />
              <motion.div {...enter(0.1)} className={`flex flex-col justify-end ${photoLeft ? "md:order-1" : "md:order-3"}`}>
                {m.photo && (
                  <div className={`frame mb-8 w-[min(62vw,280px)] ${photoLeft ? "-rotate-2" : "rotate-2 self-end"}`}>
                    <Image
                      src={m.photo.src}
                      alt={m.photo.alt}
                      width={m.photo.w}
                      height={m.photo.h}
                      sizes="(max-width: 768px) 62vw, 280px"
                      className="h-auto w-full"
                    />
                  </div>
                )}
                <h3 id={`moment-${i}`} className="display text-[clamp(2.75rem,6vw,5rem)]">
                  {m.title}
                </h3>
                <p className="mt-4 max-w-xl text-[1.25rem] leading-snug sm:text-[1.5rem]">{m.body}</p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label={lang === "en" ? "Keywords" : "Mots-clés"}>
                  {m.tags.map((tag) => (
                    <li key={tag} className={`border px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] ${m.tone === "paper" ? "border-ink/30" : "border-creme/40"}`}>
                      {tag}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
