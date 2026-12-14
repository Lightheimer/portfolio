import type { Metadata } from "next";
import { Radiance, VoixBleue } from "@/components/creations";
import { NextPage, PageHero } from "@/components/site/page-parts";

export const metadata: Metadata = {
  title: "Créations",
  description: "RADIANCE, un roman en cours, l'atelier The Book, et la pochette de La Voix Bleue.",
};

export default function CreationsPage() {
  return (
    <>
      <PageHero
        n="03 · Créations"
        title="Récit"
        kicker="Roman · pochette · atelier"
        tone="rouge"
        lead={
          <>
            Ce que je fais quand personne ne me le demande : <span className="serif-it">écrire, mettre en scène, dessiner</span>.
          </>
        }
        photo={{ src: "/photos/07-dos-noir-et-blanc.jpg", w: 1086, h: 1448, alt: "Samuel de dos, en noir et blanc" }}
      />
      <Radiance />
      <VoixBleue />
      <NextPage href="/parcours" label="Parcours" n="04" />
    </>
  );
}
