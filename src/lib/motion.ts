import type { Variants } from "framer-motion";

/** One easing for the whole site. */
export const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade + 8px rise. Used with whileInView (once) on a parent that staggers its children. */
export const rise: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

/** 60ms stagger between children. */
export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
