import { Canaux, CanauxCompacts } from "@/components/site/canaux";
import { identity } from "@/content/site";
import { contentFor } from "@/content/i18n-content";
import type { Lang } from "@/lib/i18n";
import { TornEdge } from "@/components/site/torn-edge";

/** Ce que je fais + bandeau des outils (défilé CSS, figé si mouvement réduit). */
export function Savoirs({ lang = "fr" }: { lang?: Lang }) {
  const { capabilities, stack } = contentFor(lang);
  const en = lang === "en";
  const row = [...stack, ...stack];
  return (
    <section aria-labelledby="savoirs-titre" className="relative bg-paper text-ink">
      <div className="px-5 pb-16 pt-24 sm:px-8">
        <h2 id="savoirs-titre" className="sr-only">
          {en ? "What I do" : "Ce que je fais"}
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
      <div className="overflow-hidden bg-rouge py-5 text-creme" aria-label={en ? "Tools I use" : "Outils utilisés"}>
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

/** Contact : deux chemins, recruteurs et clients. */
export function Contact({ lang = "fr" }: { lang?: Lang }) {
  const en = lang === "en";
  return (
    <section id="contact" aria-label={en ? "Contact me" : "Me contacter"} className="on-rouge relative bg-rouge px-5 pb-16 pt-24 text-creme sm:px-8 sm:pt-28">
      <TornEdge color="#d2231b" variant={1} />
      <div className="mt-14 grid gap-8 md:grid-cols-2">
        <p className="max-w-md text-[1.25rem] leading-snug">
          {en ? (
            <>
              <span className="serif-it">Hiring?</span> My résumé, LinkedIn and GitHub are just below.
            </>
          ) : (
            <>
              <span className="serif-it">Vous recrutez :</span> mon CV, mon LinkedIn et mon GitHub sont juste en dessous.
            </>
          )}
        </p>
        <p className="max-w-md text-[1.25rem] leading-snug">
          {en ? (
            <>
              <span className="serif-it">Got a project?</span> A shop, an app, a tool for your team. Tell me what is wasting
              your time.
            </>
          ) : (
            <>
              <span className="serif-it">Vous avez un projet :</span> une boutique, une appli, un outil pour votre équipe.
              Dites-moi ce qui vous fait perdre du temps.
            </>
          )}
        </p>
      </div>
      <div className="mt-12">
        <Canaux />
      </div>
    </section>
  );
}

export function Footer({ lang = "fr" }: { lang?: Lang }) {
  return (
    <footer className="bg-ink px-5 py-10 text-sm text-muted-on-ink sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <CanauxCompacts />
          <p>© 2026 {identity.fullName} · From Serenity</p>
        </div>
        <a href="#haut" className="inline-flex min-h-11 items-center uppercase tracking-[0.08em] text-creme">
          {lang === "en" ? "Back to top ↑" : "Revenir en haut ↑"}
        </a>
      </div>
    </footer>
  );
}
