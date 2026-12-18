import { useRef } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Copy, FileText, Github, Linkedin, X } from "lucide-react";
import { RECRUITER_SUMMARY as R, SITE } from "@/src/data/site";
import { EASE } from "@/src/lib/motion";
import { useDialog } from "@/src/hooks/useDialog";
import { Button } from "./Button";

function Tile({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-line bg-bg p-4">
      <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-accent-text">{label}</p>
      {children}
    </div>
  );
}

/** "Prince in 20 seconds": a top panel with the whole pitch in four tiles. */
export function RecruiterPanel({ open, onClose, notify }: { open: boolean; onClose: () => void; notify: (msg: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useDialog(open, onClose, ref);

  const copy = () =>
    navigator.clipboard?.writeText(SITE.email).then(
      () => notify("Email copied"),
      () => notify(SITE.email),
    );

  return (
    <AnimatePresence>
      {open && (
        <>
          <m.div
            aria-hidden
            className="fixed inset-0 z-[44] bg-black/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />
          <m.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby="recruiter-title"
            className="fixed inset-x-0 top-14 z-[45] max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-b border-line bg-surface shadow-xl"
            initial={{ y: "-100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div className="container-x py-6 md:py-8">
              <div className="mb-4 flex items-start justify-between gap-4">
                <h2 id="recruiter-title" className="text-2xl md:text-3xl">
                  Prince in <span className="accent-serif">20 seconds</span>
                </h2>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close recruiter mode"
                  className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors duration-300 hover:text-fg"
                >
                  <X size={18} aria-hidden />
                </button>
              </div>

              {/* purely visual: fills over 20 seconds, full at once with reduced motion */}
              <div aria-hidden className="mb-5 h-0.5 overflow-hidden rounded-full bg-fg/10">
                <m.div
                  className="h-full origin-left bg-accent"
                  initial={{ scaleX: reduce ? 1 : 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: reduce ? 0 : 20, ease: "linear" }}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
                <Tile label="Role">
                  <p className="text-sm">{R.role}</p>
                </Tile>
                <Tile label="Looking for">
                  <p className="text-sm">{R.lookingFor}</p>
                </Tile>
                <Tile label="Core stack">
                  <ul className="flex flex-wrap gap-1.5">
                    {R.stack.map((s) => (
                      <li key={s} className="rounded-md bg-fg/[0.05] px-2 py-1 font-mono text-xs text-muted">
                        {s}
                      </li>
                    ))}
                  </ul>
                </Tile>
                <Tile label="Highlights">
                  <ul className="space-y-1.5 text-sm">
                    {R.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </Tile>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <Button href={SITE.resume} external size="md" icon={<FileText size={16} aria-hidden />}>
                  Open resume
                </Button>
                <Button variant="secondary" onClick={copy} icon={<Copy size={16} aria-hidden />}>
                  Copy email
                </Button>
                <Button href={SITE.linkedin} external variant="secondary" icon={<Linkedin size={16} aria-hidden />}>
                  LinkedIn
                </Button>
                <Button href={SITE.github} external variant="secondary" icon={<Github size={16} aria-hidden />}>
                  GitHub
                </Button>
              </div>
            </div>
          </m.div>
        </>
      )}
    </AnimatePresence>
  );
}
