"use client";

import { MotionConfig } from "motion/react";

/** Respecte « réduire les animations » du système : plus de translations, seulement des fondus. */
export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
