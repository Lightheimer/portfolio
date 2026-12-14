import Image from "next/image";
import { capabilities, identity, stack } from "@/content/site";
import { TornEdge } from "./torn-edge";

/** Ce que je fais + bandeau des outils (défilé CSS, figé si mouvement réduit). */
export function Savoirs() {
  const row = [...stack, ...stack];
  return (
    <section aria-labelledby="savoirs-titre" className="relative bg-paper text-ink">
      <div className="px-5 pb-16 pt-24 sm:px-8">
        <h2 id="savoirs-titre" className="sr-only">
          Ce que je fais
        </h2>
        <ul className="border-t border-ink/25">
          {capabilities.map((c, i) => (
            <li key={c.word} className="grid gap-2 border-b border-ink/25 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end">
              <p className="display text-[clamp(3rem,9vw,8.5rem)]">
                <span className="mr-4 align-top font-sans text-sm tracking-normal text-rouge">0{i + 1}</span>
                {c.word}
              </p>
              <p className="max-w-md text-[1.25rem] leading-snug md:justify-self-end">{c.line}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="overflow-hidden bg-rouge py-5 text-creme" aria-label="Outils utilisés">
        <ul className="marquee-track flex w-max gap-10 motion-reduce:flex-wrap motion-reduce:w-auto motion-reduce:px-5">
          {row.map((s, i) => (
            <li key={`${s}-${i}`} aria-hidden={i >= stack.length} className="display whitespace-nowrap text-[clamp(2rem,4vw,3.25rem)]">
              {s} <span className="text-ink">✦</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Créations : RADIANCE et la pochette de La Voix Bleue, présentée comme une pochette. */
export function Creations() {
  return (
    <section aria-labelledby="creations-titre" className="relative bg-ink px-5 py-24 text-creme sm:px-8 sm:py-32">
      <TornEdge color="#0f0e0c" />
      <h2 id="creations-titre" className="display text-[clamp(4rem,13vw,12rem)]">
        À côté du code
      </h2>
      <div className="mt-12 grid gap-12 md:grid-cols-2">
        <article>
          <p className="serif-it text-lg text-muted-on-ink">Roman · en cours</p>
          <h3 className="display mt-2 text-[clamp(3rem,7vw,6rem)] text-rouge">Radiance</h3>
          <p className="mt-4 max-w-lg text-[1.25rem] leading-snug">
            Un shōnen écrit à la main, chapitre après chapitre. Je l&apos;écris et je le lis dans The Book, l&apos;atelier
            que j&apos;ai construit pour lui, bientôt avec des voix et de la musique.
          </p>
        </article>
        <article className="flex flex-col items-start gap-4 md:items-end">
          <div className="frame w-[min(80vw,360px)] rotate-2">
            <Image
              src="/photos/21-cover-la-voix-bleue.jpg"
              alt="Pochette de La Voix Bleue"
              width={1122}
              height={1402}
              sizes="(max-width: 768px) 80vw, 360px"
              className="h-auto w-full"
            />
          </div>
          <p className="text-sm uppercase tracking-[0.08em] text-muted-on-ink">La Voix Bleue · pochette</p>
        </article>
      </div>
    </section>
  );
}

/** Contact : deux chemins, recruteurs et clients. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-titre" className="on-rouge relative bg-rouge px-5 pb-16 pt-24 text-creme sm:px-8 sm:pt-32">
      <TornEdge color="#d2231b" variant={1} />
      <h2 id="contact-titre" className="display text-[clamp(4.5rem,15vw,15rem)]">
        On travaille ensemble ?
      </h2>
      <div className="mt-14 grid gap-12 md:grid-cols-2">
        <div>
          <p className="serif-it text-xl">Vous recrutez</p>
          <ul className="mt-4 flex flex-col gap-3 text-[1.25rem]">
            <li>
              <a href={identity.cv} className="inline-flex min-h-11 items-center underline decoration-2 underline-offset-4" download>
                Télécharger mon CV (PDF)
              </a>
            </li>
            <li>
              <a href={identity.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center underline decoration-2 underline-offset-4">
                LinkedIn <span className="sr-only">(nouvel onglet)</span>
              </a>
            </li>
            <li>
              <a href={identity.github} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center underline decoration-2 underline-offset-4">
                GitHub <span className="sr-only">(nouvel onglet)</span>
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="serif-it text-xl">Vous avez un projet</p>
          <p className="mt-4 max-w-md text-[1.25rem] leading-snug">
            Une boutique, une appli, un outil pour votre équipe : dites-moi ce qui vous fait perdre du temps.
          </p>
          <a
            href={`mailto:${identity.email}?subject=${encodeURIComponent("Un projet avec Serenity")}`}
            className="mt-6 inline-flex min-h-12 items-center bg-creme px-6 text-sm font-semibold uppercase tracking-[0.08em] text-ink transition-transform duration-200 hover:-translate-y-0.5"
          >
            Écrire à {identity.email}
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink px-5 py-10 text-sm text-muted-on-ink sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p>© 2026 {identity.fullName} · From Serenity</p>
        <a href="#haut" className="inline-flex min-h-11 items-center uppercase tracking-[0.08em] text-creme">
          Revenir en haut ↑
        </a>
      </div>
    </footer>
  );
}
