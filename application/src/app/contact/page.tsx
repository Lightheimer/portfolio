import type { Metadata } from "next";
import { Contact } from "@/components/fin";
import { PageHero } from "@/components/site/page-parts";

export const metadata: Metadata = {
  title: "Contact",
  description: "Recrutement, projet freelance ou collaboration image : écrivez-moi.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        n="05 · Contact"
        title="Écrivez-moi"
        kicker="Paris · Lomé · en ligne"
        lead={
          <>
            Un poste, un projet, une collaboration image : <span className="serif-it">dites-moi ce que vous avez en tête</span>.
          </>
        }
        photo={{ src: "/photos/13-tenue-veste-kaki.jpg", w: 1089, h: 1445, alt: "Samuel en veste kaki" }}
      />
      <Contact />
    </>
  );
}
