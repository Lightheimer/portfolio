"use client";

import { motion } from "motion/react";

/**
 * Transition de page : un rideau rouge puis un rideau noir se retirent vers le haut
 * à chaque arrivée sur une page (le template est remonté à chaque navigation).
 * Le contenu ne fait qu'un fondu (pas de transform : il casserait les éléments position: fixed).
 * « Réduire les animations » : MotionConfig coupe les translations, il reste un fondu court.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[68] bg-rouge"
        initial={{ clipPath: "inset(0 0 0% 0)" }}
        animate={{ clipPath: "inset(0 0 100% 0)" }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[67] bg-ink"
        initial={{ clipPath: "inset(0 0 0% 0)" }}
        animate={{ clipPath: "inset(0 0 100% 0)" }}
        transition={{ duration: 0.7, delay: 0.12, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {children}
      </motion.div>
    </>
  );
}
