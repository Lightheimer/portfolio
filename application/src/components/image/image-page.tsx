"use client";

import { Film, Lightbox, Mosaique, PleinCadre, useLightbox } from "./image-sections";

/** Page Image : le film, la mosaïque, le plein cadre, une seule ligne d'information. */
export function ImageSections() {
  const { index, setIndex, open, close } = useLightbox();
  return (
    <>
      <Film onOpen={open} />
      <Mosaique onOpen={open} />
      <PleinCadre />
      <section className="bg-paper px-5 py-20 sm:px-8">
        <p className="display text-[clamp(3rem,9vw,8rem)]">1,90 m · Paris</p>
        <p className="mt-4 max-w-xl text-[1.25rem] leading-snug">
          Ouvert aux collaborations mode et image : shootings, campagnes, contenus de marque.{" "}
          <a href="/contact" className="underline decoration-rouge decoration-2 underline-offset-4">
            On en parle
          </a>
          .
        </p>
      </section>
      <Lightbox index={index} setIndex={setIndex} close={close} />
    </>
  );
}
