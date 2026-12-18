import type { Variants } from "framer-motion";

/** One easing for the whole site. */
export const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Scroll reveal: starts at 30% opacity (never blank), moves 12px, takes 0.4s.
 * With reduced motion, MotionConfig turns the movement off and the final state shows.
 */
export const rise: Variants = {
  hidden: { opacity: 0.3, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

/** 60ms stagger between children. */
export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

/** Shared viewport rule: animate once, as soon as 10% is visible. */
export const VIEWPORT = { once: true, amount: 0.1, margin: "0px 0px -10% 0px" } as const;
