import type { Metadata } from "next";
import { ImageSections } from "@/components/image/image-page";
import { NextPage, PageHero } from "@/components/site/page-parts";

export const metadata: Metadata = {
  title: "Image",
  description: "Portraits, mode et lumière. 1,90 m, Paris. Ouvert aux collaborations mode et image.",
};

export default function ImagePage() {
  return (
    <>
      <PageHero
        n="02 · Image"
        title="Image"
        kicker="Portraits · mode · lumière"
        tone="ink"
        lead={
          <>
            Le même soin que pour une interface, <span className="serif-it">mais devant l&apos;objectif</span>. Des cadrages
            simples, des matières, des couleurs franches.
          </>
        }
        photo={{ src: "/photos/10-echarpe-creme.jpg", w: 1122, h: 1402, alt: "Écharpe crème remontée sur le visage" }}
      />
      <ImageSections />
      <NextPage href="/creations" label="Créations" n="03" />
    </>
  );
}
