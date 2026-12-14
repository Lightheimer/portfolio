import Image from "next/image";
import Link from "next/link";
import { HeroHome } from "@/components/home/hero-home";
import { INTRO_SCRIPT, Intro } from "@/components/home/intro";
import { Portes } from "@/components/home/portes";
import { ScrollMarquee } from "@/components/site/marquee";
import { Rise, Unveil } from "@/components/site/reveal";

/** Accueil court : ouverture, affiche, bandeau, quatre portes, un mot et un contact. */
export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      <Intro />
      <HeroHome />
      <ScrollMarquee words={["Développement", "Image", "Récit", "Paris", "Lomé", "From Serenity"]} />
      <Portes />
      <section aria-label="En une phrase" className="grid gap-10 bg-paper px-5 py-24 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:items-center">
        <Rise>
          <p className="display text-[clamp(3.25rem,8vw,8rem)]">
            Le code pour <span className="text-rouge">construire</span>, l&apos;image pour <span className="text-rouge">montrer</span>, le récit pour{" "}
            <span className="text-rouge">rester</span>.
          </p>
          <Link
            href="/contact"
            data-cursor="Écrire"
            className="mt-10 inline-flex min-h-12 items-center bg-ink px-7 text-sm font-semibold uppercase tracking-[0.08em] text-creme transition-transform duration-300 hover:-translate-y-0.5"
          >
            Travailler ensemble
          </Link>
        </Rise>
        <Unveil from="right" className="frame mx-auto w-[min(78vw,380px)] rotate-2">
          <Image src="/photos/03-portrait-sherpa-cravate.jpg" alt="Portrait de Samuel en veste sherpa et cravate" width={1122} height={1402} sizes="(max-width: 768px) 78vw, 380px" className="h-auto w-full" />
        </Unveil>
      </section>
    </>
  );
}
