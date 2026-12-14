"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { identity } from "@/content/site";
import { InstallButton } from "@/components/site/installer";

/** Délai sans défilement avant le retour des boutons (ms). */
const IDLE_MS = 350;

/**
 * Visible à l'arrêt, caché pendant qu'on fait défiler vers le bas, de retour dès qu'on remonte un peu
 * (12 px) ou qu'on s'arrête. `minY` : position à partir de laquelle le bouton a un sens (ex. « haut de page »).
 */
function useFloatingVisibility(minY = 0) {
  const [visible, setVisible] = useState(minY === 0);
  const last = useRef(0);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    last.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const goingUp = y < last.current - 12;
      if (Math.abs(y - last.current) > 12) last.current = y;
      const allowed = y >= minY;
      setVisible(allowed && goingUp);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setVisible(window.scrollY >= minY), IDLE_MS);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer.current);
    };
  }, [minY]);
  return visible;
}

const show = { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 420, damping: 28 } };
const hide = { y: 140, opacity: 0, transition: { duration: 0.22, ease: [0.4, 0, 1, 1] as const } };

const btn =
  "flex min-h-11 items-center justify-between gap-4 px-4 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.12em] transition-transform hover:-translate-y-0.5 sm:min-w-56 sm:px-5 sm:text-[0.8125rem]";

/**
 * En bas à droite : « Installer l'appli » et « Carte de visite » empilés, toujours présents.
 * Ils se cachent pendant le défilement et reviennent à l'arrêt ; de temps en temps, une petite secousse
 * rappelle qu'ils sont là (coupée si le visiteur a demandé moins d'animations).
 */
export function BoutonsFlottants() {
  const visible = useFloatingVisibility(0);
  return (
    <motion.div
      initial={false}
      animate={visible ? show : hide}
      style={{ pointerEvents: visible ? "auto" : "none" }}
      className="fixed bottom-4 right-4 z-40 flex flex-col items-stretch gap-2 sm:bottom-6 sm:right-6"
      aria-label="Raccourcis"
      role="region"
    >
      <div className="animate-[secousse_9s_ease-in-out_infinite] motion-reduce:animate-none">
        <InstallButton
          label="Installer l'appli"
          className={`${btn} w-full bg-creme text-ink shadow-[5px_5px_0_#d2231b]`}
        />
      </div>
      <a
        href={identity.card}
        download
        className={`${btn} animate-[secousse_9s_ease-in-out_0.18s_infinite] bg-rouge text-creme shadow-[5px_5px_0_#0f0e0c] motion-reduce:animate-none`}
      >
        <span>Carte de visite</span>
        <span aria-hidden="true">PDF ↓</span>
      </a>
    </motion.div>
  );
}

/** En bas à gauche : revenir en haut, dès qu'on a quitté le premier écran. */
export function HautDePage() {
  const visible = useFloatingVisibility(400);
  return (
    <motion.button
      type="button"
      initial={false}
      animate={visible ? show : hide}
      style={{ pointerEvents: visible ? "auto" : "none" }}
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
      className="fixed bottom-4 left-4 z-40 flex h-12 w-12 items-center justify-center bg-ink text-xl text-creme shadow-[5px_5px_0_#d2231b] transition-transform hover:-translate-y-0.5 sm:bottom-6 sm:left-6 sm:h-14 sm:w-14"
      aria-label="Revenir en haut de la page"
      tabIndex={visible ? 0 : -1}
    >
      <span aria-hidden="true">↑</span>
    </motion.button>
  );
}
