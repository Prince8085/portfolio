import { useRef } from "react";
import { m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useFinePointer } from "@/src/hooks/useFinePointer";

/** Pulls its child 20% of the way toward the cursor, then springs back. Real mouse only, never on phones. */
export function MagneticButton({ children }: { children: React.ReactNode }) {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 20 });
  const sy = useSpring(y, { stiffness: 250, damping: 20 });
  const on = fine && !reduce;

  const move = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - (r.left + r.width / 2)) * 0.2);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.2);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <m.div ref={ref} className="inline-block" style={on ? { x: sx, y: sy } : undefined} onPointerMove={on ? move : undefined} onPointerLeave={on ? leave : undefined}>
      {children}
    </m.div>
  );
}
