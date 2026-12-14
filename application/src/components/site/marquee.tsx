"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/**
 * Bandeau géant qui défile selon le défilement de la page (et non tout seul) :
 * la page bouge, le texte suit. Légèrement incliné, façon affiche collée.
 */
export function ScrollMarquee({
  words,
  tone = "rouge",
  tilt = -2,
}: {
  words: string[];
  tone?: "rouge" | "ink" | "paper";
  tilt?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const colors = {
    rouge: "bg-rouge text-creme",
    ink: "bg-ink text-creme",
    paper: "bg-paper text-ink",
  }[tone];
  const line = [...words, ...words, ...words];
  return (
    <div ref={ref} className="relative z-10 overflow-hidden py-6" aria-hidden="true">
      <div className={`${colors} -mx-[5%] py-4`} style={{ transform: `rotate(${tilt}deg)` }}>
        <motion.p style={{ x }} className="display flex w-max gap-8 whitespace-nowrap text-[clamp(2.75rem,7vw,6.5rem)] motion-reduce:!transform-none">
          {line.map((w, i) => (
            <span key={i} className="flex items-center gap-8">
              {w} <span className={tone === "rouge" ? "text-ink" : "text-rouge"}>✦</span>
            </span>
          ))}
        </motion.p>
      </div>
    </div>
  );
}
