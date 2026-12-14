import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { INTRO_SCRIPT, Intro } from "@/components/intro";
import { MotionRoot } from "@/components/motion-root";
import { Parcours } from "@/components/parcours";
import { Phrase } from "@/components/phrase";
import { Portraits } from "@/components/portraits";
import { Projets } from "@/components/projets";
import { Contact, Creations, Footer, Savoirs } from "@/components/fin";

export default function Home() {
  return (
    <MotionRoot>
      <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      <Intro />
      <Header />
      <main id="contenu">
        <Hero />
        <Phrase />
        <Parcours />
        <Projets />
        <Savoirs />
        <Portraits />
        <Creations />
        <Contact />
      </main>
      <Footer />
    </MotionRoot>
  );
}
