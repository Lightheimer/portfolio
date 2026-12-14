"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Fine barre rouge en haut de l'écran : où on en est dans la page. */
export function Progression() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-[3px] origin-left bg-rouge"
    />
  );
}
