import { m } from "framer-motion";
import { rise, stagger, VIEWPORT } from "@/src/lib/motion";
import { cn } from "@/src/lib/utils";

/** Fade + 12px rise once, when scrolled into view. */
export function Reveal({ children, className, as = "div" }: { children: React.ReactNode; className?: string; as?: "div" | "li" | "section" }) {
  const Tag = m[as];
  return (
    <Tag className={className} variants={rise} initial="hidden" whileInView="show" viewport={VIEWPORT}>
      {children}
    </Tag>
  );
}

/** Parent that staggers its <RevealItem> children by 60ms. */
export function RevealGroup({ children, className, as = "div" }: { children: React.ReactNode; className?: string; as?: "div" | "ul" }) {
  const Tag = m[as];
  return (
    <Tag className={className} variants={stagger} initial="hidden" whileInView="show" viewport={VIEWPORT}>
      {children}
    </Tag>
  );
}

export function RevealItem({ children, className, as = "div" }: { children: React.ReactNode; className?: string; as?: "div" | "li" }) {
  const Tag = m[as];
  return (
    <Tag className={cn(className)} variants={rise}>
      {children}
    </Tag>
  );
}
