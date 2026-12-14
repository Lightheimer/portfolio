import type { Metadata } from "next";
import { Methode, Stats } from "@/components/dev/dev-sections";
import { Savoirs } from "@/components/fin";
import { Projets } from "@/components/projets";
import { NextPage, PageHero } from "@/components/site/page-parts";

export const metadata: Metadata = {
  title: "Développement",
  description: "Produits, boutiques en ligne et outils métier : Espace entreprise ITIC, Wesley World Shoes, Hack4Children, The Book.",
};

export default function DeveloppementPage() {
  return (
    <>
      <PageHero
        n="01 · Développement"
        title="Code"
        kicker="Next.js · React · Laravel · Spring Boot · PostgreSQL"
        lead={
          <>
            Je construis des produits <span className="serif-it">de l&apos;idée à la mise en ligne</span> : boutiques qui vendent,
            plateformes pour des institutions, outils pour des équipes. Testés, rapides, beaux sur téléphone.
          </>
        }
        photo={{ src: "/photos/06-au-bureau-ordinateur.jpg", w: 1086, h: 1448, alt: "Samuel à son bureau devant un ordinateur" }}
      />
      <Stats />
      <Projets />
      <Methode />
      <Savoirs />
      <NextPage href="/image" label="Image" n="02" />
    </>
  );
}
