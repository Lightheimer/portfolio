"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import type { Project } from "@/content/site";
import type { Shot, Story } from "@/content/stories";
import { Counter } from "@/components/dev/dev-sections";
import { LetterRise, Rise, Unveil } from "@/components/site/reveal";
import { TornEdge } from "@/components/site/torn-edge";
import { localHref, type Lang } from "@/lib/i18n";

const T = {
  back: { fr: "Tous les projets", en: "All projects" },
  project: { fr: "Projet", en: "Project" },
  role: { fr: "Rôle", en: "Role" },
  period: { fr: "Période", en: "Period" },
  status: { fr: "Statut", en: "Status" },
  start: { fr: "Le point de départ", en: "Where it started" },
  built: { fr: "Ce que j'ai construit", en: "What I built" },
  story: { fr: "L'histoire, commit après commit", en: "The story, commit by commit" },
  screens: { fr: "Les écrans", en: "The screens" },
  result: { fr: "Où on en est", en: "Where it stands" },
  live: { fr: "Voir en ligne", en: "See it live" },
  stack: { fr: "Construit avec", en: "Built with" },
  next: { fr: "Projet suivant", en: "Next project" },
  scroll: { fr: "Défiler", en: "Scroll" },
  numbers: { fr: "En chiffres", en: "By the numbers" },
} as const;

const ease = [0.16, 1, 0.3, 1] as const;

/** En-tête : titre géant, phrase d'accroche, écran principal qui se redresse pendant le défilement. */
function Hero({ story, project, lang, index, total }: { story: Story; project: Project; lang: Lang; index: number; total: number }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const tilt = useSpring(useTransform(scrollYProgress, [0, 0.6], [24, 0]), { stiffness: 90, damping: 22 });
  const scale = useTransform(scrollYProgress, [0, 0.6], [0.86, 1.04]);
  const titleX = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const main = story.shots.find((s) => !s.mobile) ?? story.shots[0];

  return (
    <section ref={ref} className="relative overflow-hidden bg-ink px-5 pb-24 pt-24 text-creme sm:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[20vw] -top-[20vw] h-[70vw] w-[70vw] rounded-full opacity-35 blur-[120px]"
        style={{ background: story.accent }}
      />
      <div className="relative flex items-start justify-between gap-6 text-sm font-semibold uppercase tracking-[0.1em]">
        <Link href={localHref(lang, "/developpement")} className="text-rouge underline-offset-4 hover:underline">
          ← {T.back[lang]}
        </Link>
        <span className="text-right text-muted-on-ink">
          {T.project[lang]} {String(index + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
        </span>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease }}
        className="relative mt-10 text-sm font-semibold uppercase tracking-[0.14em]"
        style={{ color: story.accent }}
      >
        {story.client[lang]}
      </motion.p>
      <motion.div style={{ x: titleX }} className="relative z-10">
        <LetterRise as="h1" text={project.title} delay={0.45} stagger={0.03} className="display mt-3 block text-[clamp(3.6rem,15vw,17rem)]" />
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1, ease }}
        className="serif-it relative mt-6 max-w-3xl text-[clamp(1.5rem,3.2vw,2.6rem)] leading-tight"
      >
        {story.hook[lang]}
      </motion.p>

      <motion.dl
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.3 }}
        className="relative mt-10 grid gap-6 border-t border-creme/20 pt-6 text-sm sm:grid-cols-3"
      >
        {[
          [T.role[lang], story.role[lang]],
          [T.period[lang], story.period[lang]],
          [T.status[lang], project.status],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="font-semibold uppercase tracking-[0.12em] text-muted-on-ink">{k}</dt>
            <dd className="mt-1 text-base">{v}</dd>
          </div>
        ))}
      </motion.dl>

      <div className="relative mt-16 [perspective:1400px]">
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.1, ease }}
          style={{ rotateX: tilt, scale, transformOrigin: "50% 0%" }}
          className="mx-auto max-w-6xl overflow-hidden border border-creme/20 motion-reduce:!transform-none"
        >
          <div className="flex h-7 items-center gap-1.5 bg-ink-2 px-3" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-creme/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-creme/25" />
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: story.accent }} />
          </div>
          <Image src={main.src} alt={main.alt[lang]} width={main.w} height={main.h} preload sizes="(max-width: 1200px) 100vw, 1152px" className="h-auto w-full" />
        </motion.div>
        <div
          aria-hidden="true"
          className="mx-auto -mt-2 h-24 max-w-5xl blur-3xl"
          style={{ background: `radial-gradient(closest-side, ${story.accent}88, transparent)` }}
        />
      </div>
    </section>
  );
}

/** Bande de chiffres sur la couleur du projet. */
function Numbers({ story, lang }: { story: Story; lang: Lang }) {
  return (
    <section aria-label={T.numbers[lang]} className="relative px-5 py-20 text-creme sm:px-8 sm:py-24" style={{ background: story.accent }}>
      <ul className={`grid gap-y-10 sm:grid-cols-2 ${story.numbers.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
        {story.numbers.map((n, i) => (
          <li key={i} className="border-l-2 border-creme/50 pl-5">
            <Rise delay={i * 0.08}>
              <p className="display text-[clamp(3.5rem,8vw,7rem)] [text-shadow:0_2px_24px_rgba(0,0,0,0.18)]">
                <Counter to={n.value} suffix={n.suffix?.[lang] ?? ""} />
              </p>
              <p className="mt-2 max-w-[22ch] text-lg leading-snug">{n.label[lang]}</p>
            </Rise>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Le problème de départ, en grand. */
function Problem({ story, lang }: { story: Story; lang: Lang }) {
  return (
    <section className="relative bg-paper px-5 py-24 text-ink sm:px-8 sm:py-32">
      <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-rouge">{T.start[lang]}</h2>
      <Rise>
        <p className="serif-it mt-6 max-w-5xl text-[clamp(1.7rem,4.2vw,3.6rem)] leading-[1.15]">{story.problem[lang]}</p>
      </Rise>
      <Rise delay={0.1}>
        <p className="mt-10 max-w-2xl text-[1.25rem] leading-relaxed text-muted">{story.context[lang]}</p>
      </Rise>
    </section>
  );
}

/** Ce que j'ai construit : titre épinglé à gauche, blocs qui montent à droite. */
function Built({ story, lang }: { story: Story; lang: Lang }) {
  return (
    <section className="relative bg-ink px-5 py-24 text-creme sm:px-8 sm:py-32">
      <TornEdge color="#0f0e0c" variant={1} />
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <div className="lg:sticky lg:top-28">
            <LetterRise as="h2" inView text={T.built[lang]} className="display block text-[clamp(3rem,7vw,6.5rem)]" />
          </div>
        </div>
        <ul className="flex flex-col">
          {story.built.map((b, i) => (
            <li key={i} className="group border-t border-creme/15 py-8">
              <Rise delay={i * 0.05}>
                <h3 className="flex items-center gap-4 text-[clamp(1.5rem,2.6vw,2.2rem)] font-semibold leading-tight">
                  <span aria-hidden="true" className="h-[3px] w-8 shrink-0 transition-all duration-500 group-hover:w-16" style={{ background: story.accent }} />
                  {b.title[lang]}
                </h3>
                <p className="mt-3 max-w-xl pl-12 text-[1.125rem] leading-relaxed text-muted-on-ink">{b.text[lang]}</p>
              </Rise>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Frise des étapes : horizontale et épinglée sur ordinateur, verticale sur téléphone. */
function Timeline({ story, lang }: { story: Story; lang: Lang }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = story.timeline.length;
  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${Math.max(0, (n - 2.4) * (100 / n))}%`]);
  const line = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <>
      {/* Ordinateur */}
      <section ref={ref} aria-label={T.story[lang]} className="relative hidden bg-paper-2 text-ink md:block" style={{ height: `${100 + n * 45}vh` }}>
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden px-8">
          <h2 className="display text-[clamp(3rem,6vw,6rem)]">{T.story[lang]}</h2>
          <div className="relative mt-16">
            <motion.div aria-hidden="true" style={{ scaleX: line, background: story.accent }} className="absolute left-0 right-0 top-[0.55rem] h-[3px] origin-left" />
            <motion.ol style={{ x }} className="relative flex gap-[6vw]" >
              {story.timeline.map((m, i) => (
                <li key={i} className="w-[34vw] max-w-[440px] shrink-0">
                  <span aria-hidden="true" className="block h-5 w-5 rounded-full border-4 border-paper-2" style={{ background: story.accent }} />
                  <p className="display mt-6 text-[clamp(2.5rem,5vw,4.5rem)]">{m.date[lang]}</p>
                  <p className="mt-3 text-[1.25rem] leading-snug">{m.label[lang]}</p>
                </li>
              ))}
            </motion.ol>
          </div>
        </div>
      </section>
      {/* Téléphone */}
      <section aria-label={T.story[lang]} className="bg-paper-2 px-5 py-20 text-ink md:hidden">
        <h2 className="display text-[clamp(2.6rem,12vw,4rem)]">{T.story[lang]}</h2>
        <ol className="mt-10 border-l-[3px] pl-6" style={{ borderColor: story.accent }}>
          {story.timeline.map((m, i) => (
            <li key={i} className="relative pb-10 last:pb-0">
              <span aria-hidden="true" className="absolute -left-[2.05rem] top-2 h-4 w-4 rounded-full" style={{ background: story.accent }} />
              <Rise>
                <p className="display text-4xl">{m.date[lang]}</p>
                <p className="mt-2 text-lg leading-snug">{m.label[lang]}</p>
              </Rise>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

function ShotFrame({ shot, lang, accent }: { shot: Shot; lang: Lang; accent: string }) {
  if (shot.mobile) {
    return (
      <div className="relative mx-auto w-[min(62vw,280px)] overflow-hidden rounded-[2.2rem] border-[9px] border-ink bg-ink" style={{ boxShadow: `18px 18px 0 ${accent}` }}>
        <Image src={shot.src} alt={shot.alt[lang]} width={shot.w} height={shot.h} sizes="280px" className="h-auto w-full" />
      </div>
    );
  }
  return (
    <div className="overflow-hidden border border-ink/15 bg-ink" style={{ boxShadow: `14px 14px 0 ${accent}` }}>
      <div className="flex h-6 items-center gap-1.5 bg-ink-2 px-3" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-creme/25" />
        <span className="h-2 w-2 rounded-full bg-creme/25" />
        <span className="h-2 w-2 rounded-full bg-creme/25" />
      </div>
      <Image src={shot.src} alt={shot.alt[lang]} width={shot.w} height={shot.h} sizes="(max-width: 768px) 92vw, 60vw" className="h-auto w-full" />
    </div>
  );
}

/** Galerie : grands écrans et téléphones en alternance, chacun dévoilé par un volet. */
function Gallery({ story, lang }: { story: Story; lang: Lang }) {
  return (
    <section aria-label={T.screens[lang]} className="bg-paper px-5 py-24 text-ink sm:px-8 sm:py-32">
      <LetterRise as="h2" inView text={T.screens[lang]} className="display block text-[clamp(3rem,9vw,8rem)]" />
      <div className="mt-16 flex flex-col gap-20">
        {story.shots.map((s, i) => (
          <figure key={s.src} className={`flex flex-col ${s.mobile ? "items-center" : i % 2 ? "md:items-end" : "md:items-start"}`}>
            <Unveil from={i % 2 ? "right" : "left"} className={s.mobile ? "" : "w-full md:w-[78%]"}>
              <ShotFrame shot={s} lang={lang} accent={story.accent} />
            </Unveil>
            <figcaption className="mt-6 text-sm font-semibold uppercase tracking-[0.12em] text-muted">{s.alt[lang]}</figcaption>
          </figure>
        ))}
      </div>
      {story.privacy && <p className="mt-16 text-sm text-muted">{story.privacy[lang]}</p>}
    </section>
  );
}

/** Où en est le projet, lien en ligne, outils. */
function Result({ story, lang }: { story: Story; lang: Lang }) {
  return (
    <section className="on-rouge relative bg-rouge px-5 py-24 text-creme sm:px-8 sm:py-32">
      <TornEdge color="#d2231b" variant={1} />
      <p className="text-sm font-semibold uppercase tracking-[0.12em] text-ink">{T.result[lang]}</p>
      <Rise>
        <p className="display mt-6 max-w-6xl text-[clamp(2.4rem,6vw,5.5rem)] leading-[0.95]">{story.result[lang]}</p>
      </Rise>
      {story.live && (
        <a
          href={story.live}
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-flex min-h-12 items-center gap-3 bg-creme px-6 text-sm font-semibold uppercase tracking-[0.1em] text-ink shadow-[6px_6px_0_#0f0e0c] transition-transform hover:-translate-y-0.5"
        >
          {T.live[lang]} <span aria-hidden="true">↗</span>
          <span className="sr-only"> (nouvel onglet)</span>
        </a>
      )}
      <div className="mt-14">
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-ink">{T.stack[lang]}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {story.stack.map((s) => (
            <li key={s} className="border border-creme/60 px-3 py-1.5 text-sm">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Next({ next, lang }: { next: Project; lang: Lang }) {
  return (
    <Link
      href={localHref(lang, `/projets/${next.slug}`)}
      data-cursor={lang === "fr" ? "Suivant" : "Next"}
      className="group relative block overflow-hidden bg-ink px-5 py-16 text-creme sm:px-8 sm:py-24"
    >
      <Image src={next.image} alt="" fill sizes="100vw" className="object-cover opacity-25 grayscale transition-all duration-700 group-hover:scale-105 group-hover:opacity-40 group-hover:grayscale-0" />
      <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,14,12,.92)_0%,rgba(15,14,12,.7)_55%,rgba(15,14,12,.4)_100%)]" />
      <span className="relative text-sm font-semibold uppercase tracking-[0.1em] text-rouge">{T.next[lang]}</span>
      <span className="display relative mt-3 flex items-center gap-6 text-[clamp(3.5rem,12vw,12rem)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4">
        {next.title} <span aria-hidden="true" className="text-rouge transition-transform duration-700 group-hover:translate-x-6">→</span>
      </span>
    </Link>
  );
}

export function ProjectStory({ story, project, next, lang, index, total }: { story: Story; project: Project; next: Project; lang: Lang; index: number; total: number }) {
  return (
    <>
      <Hero story={story} project={project} lang={lang} index={index} total={total} />
      <Numbers story={story} lang={lang} />
      <Problem story={story} lang={lang} />
      <Built story={story} lang={lang} />
      <Timeline story={story} lang={lang} />
      <Gallery story={story} lang={lang} />
      <Result story={story} lang={lang} />
      <Next next={next} lang={lang} />
    </>
  );
}
