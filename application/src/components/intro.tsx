"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * Écran d'entrée : l'œil en noir et blanc, un compteur, puis le rideau monte.
 * Une seule fois par session, 1,4 s au plus, jamais avec « réduire les animations ».
 * Le choix d'afficher ou non est fait avant le premier rendu (script en tête de page),
 * donc pas de flash de contenu.
 */
export const INTRO_SCRIPT = `try{if(sessionStorage.getItem('intro-vu')||matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.intro='off'}}catch(e){document.documentElement.dataset.intro='off'}`;

export function Intro() {
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    // Déjà vu ou mouvement réduit : le CSS le masque déjà, on ne lance rien.
    if (document.documentElement.dataset.intro === "off") return;
    try {
      sessionStorage.setItem("intro-vu", "1");
    } catch {}
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1000);
      setCount(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setLeaving(true), 150);
    };
    raf = requestAnimationFrame(tick);
    const skip = () => setLeaving(true);
    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("wheel", skip, { once: true, passive: true });
    window.addEventListener("touchstart", skip, { once: true, passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchstart", skip);
    };
  }, []);

  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(() => setGone(true), 750);
    return () => clearTimeout(t);
  }, [leaving]);

  if (gone) return null;

  return (
    <div
      aria-hidden="true"
      onClick={() => setLeaving(true)}
      className="intro fixed inset-0 z-[70] flex items-center justify-center bg-ink text-creme transition-[clip-path] duration-700 ease-[var(--ease-move)]"
      style={{ clipPath: leaving ? "inset(0 0 100% 0)" : "inset(0 0 0% 0)" }}
    >
      <div className="relative w-[min(70vw,560px)] overflow-hidden">
        <Image
          src="/photos/02-intro-oeil-nb.jpg"
          alt=""
          width={1408}
          height={1117}
          preload
          sizes="(max-width: 800px) 70vw, 560px"
          className="h-auto w-full opacity-90"
          style={{ transform: `scale(${1.12 - count * 0.0012})` }}
        />
      </div>
      <p className="display absolute bottom-6 left-6 text-[clamp(2.5rem,8vw,6rem)]">Samuel Koudji</p>
      <p className="display absolute bottom-6 right-6 text-[clamp(2.5rem,8vw,6rem)] tabular-nums text-rouge">
        {String(count).padStart(3, "0")}
      </p>
    </div>
  );
}
