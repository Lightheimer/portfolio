"use client";

import { useLang } from "@/lib/lang";
import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * Ouverture façon bande-annonce : coupes rapides de portraits dans un cadre, compteur,
 * puis l'œil en noir et blanc, puis le rideau s'ouvre en deux.
 * Une fois par session, 2,2 s au plus, passable (clic, touche, molette, toucher),
 * jamais avec « réduire les animations » (décidé avant le premier rendu, sans flash).
 */
export const INTRO_SCRIPT = `try{if(sessionStorage.getItem('intro-vu')||matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.intro='off'}}catch(e){document.documentElement.dataset.intro='off'}`;

const CUTS = [
  "/photos/09-casquette-rouge.jpg",
  "/photos/07-dos-noir-et-blanc.jpg",
  "/photos/13-tenue-veste-kaki.jpg",
  "/photos/10-echarpe-creme.jpg",
  "/photos/14-tenue-doudoune-noire.jpg",
  "/photos/04-portrait-face-naturel.jpg",
];
const WORDS = ["Code", "Image", "Récit", "Lomé", "Paris", "Samuel"];
const WORDS_EN = ["Code", "Image", "Story", "Lomé", "Paris", "Samuel"];

export function Intro() {
  const [count, setCount] = useState(0);
  const lang = useLang();
  const [phase, setPhase] = useState<"cuts" | "eye" | "open" | "gone">("cuts");

  useEffect(() => {
    if (document.documentElement.dataset.intro === "off") return;
    try {
      sessionStorage.setItem("intro-vu", "1");
    } catch {}
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1500);
      setCount(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const t1 = setTimeout(() => setPhase("eye"), 1000);
    const t2 = setTimeout(() => setPhase("open"), 1600);
    const t3 = setTimeout(() => setPhase("gone"), 2400);
    const skip = () => {
      setPhase((p) => (p === "gone" ? p : "open"));
      setTimeout(() => setPhase("gone"), 800);
    };
    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("wheel", skip, { once: true, passive: true });
    window.addEventListener("touchstart", skip, { once: true, passive: true });
    return () => {
      cancelAnimationFrame(raf);
      [t1, t2, t3].forEach(clearTimeout);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchstart", skip);
    };
  }, []);

  if (phase === "gone") return null;
  const cutIndex = Math.min(CUTS.length - 1, Math.floor((count / 66) * CUTS.length));
  const opening = phase === "open";

  return (
    <div aria-hidden="true" className="intro fixed inset-0 z-[80]" onClick={() => setPhase("open")}>
      {/* deux battants qui s'ouvrent */}
      <div
        className="absolute inset-y-0 left-0 w-1/2 bg-ink transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{ transform: opening ? "translateX(-100%)" : "translateX(0)" }}
      />
      <div
        className="absolute inset-y-0 right-0 w-1/2 bg-ink transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
        style={{ transform: opening ? "translateX(100%)" : "translateX(0)" }}
      />
      <div
        className="absolute inset-0 flex items-center justify-center text-creme transition-opacity duration-300"
        style={{ opacity: opening ? 0 : 1 }}
      >
        <div className="relative aspect-[4/5] w-[min(46vw,300px)] overflow-hidden bg-ink-2">
          {phase === "cuts" &&
            CUTS.map((src, i) => (
              <Image
                key={src}
                src={src}
                alt=""
                fill
                sizes="300px"
                preload={i < 2}
                className="object-cover"
                style={{ opacity: i === cutIndex ? 1 : 0 }}
              />
            ))}
          {phase !== "cuts" && (
            <Image src="/photos/02-intro-oeil-nb.jpg" alt="" fill sizes="300px" className="scale-[1.6] object-cover" />
          )}
        </div>
        <p className="display absolute left-5 top-5 text-sm tracking-[0.2em] sm:left-8">Portfolio · 2026</p>
        <p className="display absolute bottom-5 left-5 text-[clamp(3rem,9vw,7rem)] sm:left-8">
          {phase === "cuts" ? (lang === "en" ? WORDS_EN : WORDS)[Math.min(WORDS.length - 1, cutIndex)] : "Samuel Koudji"}
        </p>
        <p className="display absolute bottom-5 right-5 text-[clamp(3rem,9vw,7rem)] tabular-nums text-rouge sm:right-8">
          {String(count).padStart(3, "0")}
        </p>
      </div>
    </div>
  );
}
