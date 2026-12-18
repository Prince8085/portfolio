import { cn } from "@/src/lib/utils";

export function Badge({
  children,
  className,
  variant = "default",
  dot = false,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "accent";
  dot?: boolean;
}) {
  const variants = {
    default: "border-line text-muted",
    accent: "border-accent/30 bg-accent-soft text-accent-text",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-2.5 py-0.5 font-mono text-xs tracking-tight",
        variants[variant],
        className,
      )}
    >
      {dot && <span aria-hidden className="size-1.5 rounded-full bg-accent motion-safe:animate-pulse" />}
      {children}
    </span>
  );
}
