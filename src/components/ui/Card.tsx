import { cn } from "@/src/lib/utils";

/** Flat surface card with a cursor spotlight on desktop. No blur, no lift. */
export function Card({ children, className, spotlight = true }: { children: React.ReactNode; className?: string; spotlight?: boolean }) {
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div
      onPointerMove={spotlight ? onMove : undefined}
      className={cn(
        "group/card rounded-2xl border border-line bg-surface p-5 transition-colors duration-300 hover:border-fg/20 md:p-6",
        spotlight && "spot",
        className,
      )}
    >
      {children}
    </div>
  );
}
