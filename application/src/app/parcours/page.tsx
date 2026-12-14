import type { Metadata } from "next";
import { Parcours } from "@/components/parcours-timeline";
import { Phrase } from "@/components/phrase";
import { NextPage } from "@/components/site/page-parts";

export const metadata: Metadata = {
  title: "Parcours",
  description: "IAI-Togo, CEET, CAMEG, UNICEF Togo, Hack4Children, ITIC Paris, Serenity : de Lomé à Paris, année par année.",
};

export default function ParcoursPage() {
  return (
    <>
      <Parcours />
      <Phrase />
      <NextPage href="/contact" label="Contact" n="05" />
    </>
  );
}
