"use client";

import { Film, Lightbox, Mosaique, PleinCadre, useLightbox } from "./image-sections";
import { localHref } from "@/lib/i18n";
import { useLang } from "@/lib/lang";

/** Page Image : le film, la mosaïque, le plein cadre, une seule ligne d'information. */
export function ImageSections() {
  const { index, setIndex, open, close } = useLightbox();
  const lang = useLang();
  return (
    <>
      <Film onOpen={open} />
      <Mosaique onOpen={open} />
      <PleinCadre />
      <section className="bg-paper px-5 py-20 sm:px-8">
        <p className="display text-[clamp(3rem,9vw,8rem)]">1,90 m · Paris</p>
        <p className="mt-4 max-w-xl text-[1.25rem] leading-snug">
          {lang === "en"
            ? "Open to fashion and image collaborations: shoots, campaigns, brand content."
            : "Ouvert aux collaborations mode et image : shootings, campagnes, contenus de marque."}{" "}
          <a href={localHref(lang, "/contact")} className="underline decoration-rouge decoration-2 underline-offset-4">
            {lang === "en" ? "Let’s talk" : "On en parle"}
          </a>
          .
        </p>
      </section>
      <Lightbox index={index} setIndex={setIndex} close={close} />
    </>
  );
}
