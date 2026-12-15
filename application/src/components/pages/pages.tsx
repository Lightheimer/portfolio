/**
 * Les pages du site, écrites une fois et rendues dans les deux langues :
 * /… en français (groupe (fr)) et /en/… en anglais (groupe (en)).
 */
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Methode, Stats } from "@/components/dev/dev-sections";
import { Contact, Savoirs } from "@/components/fin";
import { HeroHome } from "@/components/home/hero-home";
import { INTRO_SCRIPT, Intro } from "@/components/home/intro";
import { Portes } from "@/components/home/portes";
import { ImageSections } from "@/components/image/image-page";
import { Parcours } from "@/components/parcours-timeline";
import { Phrase } from "@/components/phrase";
import { Projets } from "@/components/projets";
import { Radiance, VoixBleue } from "@/components/creations";
import { ScrollMarquee } from "@/components/site/marquee";
import { NextPage, PageHero } from "@/components/site/page-parts";
import { Rise, Unveil } from "@/components/site/reveal";
import { localHref, type Lang } from "@/lib/i18n";

const pick = (lang: Lang, fr: string, en: string) => (lang === "en" ? en : fr);

/** Métadonnées d'une page, avec les liens vers l'autre langue. */
export function pageMeta(lang: Lang, path: string, fr: { title?: string; description: string }, en: { title?: string; description: string }): Metadata {
  const m = lang === "en" ? en : fr;
  return {
    ...(m.title ? { title: m.title } : {}),
    description: m.description,
    alternates: {
      canonical: localHref(lang, path),
      languages: { fr: path, en: localHref("en", path), "x-default": path },
    },
  };
}

export function HomePage({ lang }: { lang: Lang }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      <Intro />
      <HeroHome />
      <ScrollMarquee
        words={
          lang === "en"
            ? ["Development", "Image", "Story", "Paris", "Lomé", "From Serenity"]
            : ["Développement", "Image", "Récit", "Paris", "Lomé", "From Serenity"]
        }
      />
      <Portes />
      <section
        aria-label={pick(lang, "En une phrase", "In one sentence")}
        className="grid gap-10 bg-paper px-5 py-24 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:items-center"
      >
        <Rise>
          {lang === "en" ? (
            <p className="display text-[clamp(3.25rem,8vw,8rem)]">
              Code to <span className="text-rouge">build</span>, image to <span className="text-rouge">show</span>, story to{" "}
              <span className="text-rouge">last</span>.
            </p>
          ) : (
            <p className="display text-[clamp(3.25rem,8vw,8rem)]">
              Le code pour <span className="text-rouge">construire</span>, l&apos;image pour <span className="text-rouge">montrer</span>, le récit pour{" "}
              <span className="text-rouge">rester</span>.
            </p>
          )}
          <Link
            href={localHref(lang, "/contact")}
            data-cursor={pick(lang, "Écrire", "Write")}
            className="mt-10 inline-flex min-h-12 items-center bg-ink px-7 text-sm font-semibold uppercase tracking-[0.08em] text-creme transition-transform duration-300 hover:-translate-y-0.5"
          >
            {pick(lang, "Travailler ensemble", "Work together")}
          </Link>
        </Rise>
        <Unveil from="right" className="frame mx-auto w-[min(78vw,380px)] rotate-2">
          <Image
            src="/photos/12-tenue-pull-creme.jpg"
            alt={pick(lang, "Samuel en pull crème et cravate rose", "Samuel in a cream jumper and pink tie")}
            width={1122}
            height={1402}
            sizes="(max-width: 768px) 78vw, 380px"
            className="h-auto w-full"
          />
        </Unveil>
      </section>
    </>
  );
}

export const devMeta = (lang: Lang) =>
  pageMeta(
    lang,
    "/developpement",
    { title: "Développement", description: "Produits, boutiques en ligne et outils métier : Espace entreprise ITIC, Wesley World Shoes, Hack4Children, The Book." },
    { title: "Development", description: "Products, online shops and business tools: ITIC Company space, Wesley World Shoes, Hack4Children, The Book." },
  );

export function DevPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageHero
        n={pick(lang, "01 · Développement", "01 · Development")}
        title="Code"
        kicker="Next.js · React · Laravel · Spring Boot · PostgreSQL"
        lead={
          lang === "en" ? (
            <>
              I build products <span className="serif-it">from idea to launch</span>: shops that sell, platforms for
              institutions, tools for teams. Tested, fast, beautiful on phones.
            </>
          ) : (
            <>
              Je construis des produits <span className="serif-it">de l&apos;idée à la mise en ligne</span> : boutiques qui vendent,
              plateformes pour des institutions, outils pour des équipes. Testés, rapides, beaux sur téléphone.
            </>
          )
        }
        photo={{ src: "/photos/06-au-bureau-ordinateur.jpg", w: 1086, h: 1448, alt: pick(lang, "Samuel à son bureau devant un ordinateur", "Samuel at his desk in front of a computer") }}
      />
      <Stats />
      <Projets />
      <Methode />
      <Savoirs lang={lang} />
      <NextPage href="/image" label="Image" n="02" />
    </>
  );
}

export const imageMeta = (lang: Lang) =>
  pageMeta(
    lang,
    "/image",
    { title: "Image", description: "Portraits, mode et lumière. 1,90 m, Paris. Ouvert aux collaborations mode et image." },
    { title: "Image", description: "Portraits, fashion and light. 1.90 m, Paris. Open to fashion and image collaborations." },
  );

export function ImagePage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageHero
        n="02 · Image"
        title="Image"
        kicker={pick(lang, "Portraits · mode · lumière", "Portraits · fashion · light")}
        tone="ink"
        lead={
          lang === "en" ? (
            <>
              The same care as for an interface, <span className="serif-it">but in front of the camera</span>. Simple framing,
              textures, bold colours.
            </>
          ) : (
            <>
              Le même soin que pour une interface, <span className="serif-it">mais devant l&apos;objectif</span>. Des cadrages
              simples, des matières, des couleurs franches.
            </>
          )
        }
        photo={{ src: "/photos/10-echarpe-creme.jpg", w: 1122, h: 1402, alt: pick(lang, "Écharpe crème remontée sur le visage", "Cream scarf pulled up over the face") }}
      />
      <ImageSections />
      <NextPage href="/creations" label={pick(lang, "Créations", "Creations")} n="03" />
    </>
  );
}

export const creationsMeta = (lang: Lang) =>
  pageMeta(
    lang,
    "/creations",
    { title: "Créations", description: "RADIANCE, un roman en cours, l'atelier The Book, et la pochette de La Voix Bleue." },
    { title: "Creations", description: "RADIANCE, a novel in progress, The Book workshop, and the La Voix Bleue cover." },
  );

export function CreationsPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageHero
        n={pick(lang, "03 · Créations", "03 · Creations")}
        title={pick(lang, "Récit", "Story")}
        kicker={pick(lang, "Roman · pochette · atelier", "Novel · cover · workshop")}
        tone="rouge"
        lead={
          lang === "en" ? (
            <>
              What I do when nobody asks me to: <span className="serif-it">write, stage, draw</span>.
            </>
          ) : (
            <>
              Ce que je fais quand personne ne me le demande : <span className="serif-it">écrire, mettre en scène, dessiner</span>.
            </>
          )
        }
        photo={{ src: "/photos/07-dos-noir-et-blanc.jpg", w: 1086, h: 1448, alt: pick(lang, "Samuel de dos, en noir et blanc", "Samuel from behind, in black and white") }}
      />
      <Radiance />
      <VoixBleue />
      <NextPage href="/parcours" label={pick(lang, "Parcours", "Journey")} n="04" />
    </>
  );
}

export const parcoursMeta = (lang: Lang) =>
  pageMeta(
    lang,
    "/parcours",
    { title: "Parcours", description: "IAI-Togo, CEET, CAMEG, UNICEF Togo, Hack4Children, ITIC Paris, Serenity : de Lomé à Paris, année par année." },
    { title: "Journey", description: "IAI-Togo, CEET, CAMEG, UNICEF Togo, Hack4Children, ITIC Paris, Serenity: from Lomé to Paris, year by year." },
  );

export function ParcoursPage() {
  return (
    <>
      <Parcours />
      <Phrase />
      <NextPage href="/contact" label="Contact" n="05" />
    </>
  );
}

export const contactMeta = (lang: Lang) =>
  pageMeta(
    lang,
    "/contact",
    { title: "Contact", description: "Recrutement, projet freelance ou collaboration image : écrivez-moi." },
    { title: "Contact", description: "Hiring, a freelance project or an image collaboration: write to me." },
  );

export function ContactPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageHero
        n="05 · Contact"
        title={pick(lang, "Écrivez-moi", "Write to me")}
        kicker={pick(lang, "Paris · Lomé · en ligne", "Paris · Lomé · online")}
        lead={
          lang === "en" ? (
            <>
              A role, a project, an image collaboration: <span className="serif-it">tell me what you have in mind</span>.
            </>
          ) : (
            <>
              Un poste, un projet, une collaboration image : <span className="serif-it">dites-moi ce que vous avez en tête</span>.
            </>
          )
        }
        photo={{ src: "/photos/13-tenue-veste-kaki.jpg", w: 1089, h: 1445, alt: pick(lang, "Samuel en veste kaki", "Samuel in a khaki jacket") }}
      />
      <Contact lang={lang} />
    </>
  );
}
