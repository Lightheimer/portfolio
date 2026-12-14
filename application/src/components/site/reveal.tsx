"use client";

import { motion } from "motion/react";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Titre d'affiche dont les lettres montent une à une derrière un masque.
 * Le déclenchement est porté par le titre entier (un masque cache les lettres :
 * l'observateur d'intersection ne les verrait jamais). Le masque laisse de la place
 * au-dessus pour les accents des capitales (É, À).
 * Le texte complet reste lisible par les lecteurs d'écran.
 */
export function LetterRise({
  text,
  className = "",
  delay = 0,
  as = "span",
  stagger = 0.035,
  inView = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  as?: "span" | "h1" | "h2" | "p";
  stagger?: number;
  inView?: boolean;
}) {
  const Tag = motion[as];
  const words = text.split(" ");
  let k = 0;
  const trigger = inView
    ? { whileInView: "show", viewport: { once: true, amount: 0.3 as const } }
    : { animate: "show" };
  return (
    <Tag className={className} aria-label={text} initial="hidden" {...trigger}>
      {words.map((w, wi) => (
        <span key={wi} aria-hidden="true" className="inline-block whitespace-nowrap">
          {w.split("").map((ch, ci) => {
            const i = k++;
            return (
              <span key={ci} className="-mt-[0.18em] inline-block overflow-hidden pb-[0.04em] pt-[0.18em] align-bottom">
                <motion.span
                  className="inline-block"
                  variants={{
                    hidden: { y: "115%" },
                    show: { y: "0%", transition: { duration: 0.9, delay: delay + i * stagger, ease } },
                  }}
                >
                  {ch}
                </motion.span>
              </span>
            );
          })}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  );
}

/** Bloc qui monte et apparaît en entrant dans l'écran. */
export function Rise({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Image qui se dévoile par un volet (clip-path) puis se détend (léger dézoom).
 * Le déclenchement est porté par un conteneur sans découpe : un élément découpé à 100 %
 * n'est jamais vu par l'observateur d'intersection.
 */
export function Unveil({ children, delay = 0, className = "", from = "bottom" }: { children: React.ReactNode; delay?: number; className?: string; from?: "bottom" | "left" | "right" }) {
  const start = from === "left" ? "inset(0 100% 0 0)" : from === "right" ? "inset(0 0 0 100%)" : "inset(100% 0 0 0)";
  return (
    <motion.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
      <motion.div
        className="overflow-hidden"
        variants={{
          hidden: { clipPath: start },
          show: { clipPath: "inset(0 0 0 0)", transition: { duration: 1.1, delay, ease: [0.76, 0, 0.24, 1] } },
        }}
      >
        <motion.div
          variants={{ hidden: { scale: 1.18 }, show: { scale: 1, transition: { duration: 1.6, delay, ease } } }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
