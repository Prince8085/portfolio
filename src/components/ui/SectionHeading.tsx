import { Reveal } from "./Reveal";

export function SectionHeading({ eyebrow, children, lead }: { eyebrow: string; children: React.ReactNode; lead?: string }) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-accent-text">{eyebrow}</p>
      <h2 className="max-w-3xl">{children}</h2>
      {lead && <p className="prose-w mt-4 text-muted">{lead}</p>}
    </Reveal>
  );
}
