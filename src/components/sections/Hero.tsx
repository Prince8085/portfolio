import { ArrowRight, ArrowUpRight, FileText, Mail } from "lucide-react";
import { m, useReducedMotion } from "framer-motion";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { MagneticButton } from "../ui/MagneticButton";
import { LIVE, SITE } from "@/src/data/site";
import { EASE } from "@/src/lib/motion";

const HEADLINES = [
  { before: "I build AI products people ", accent: "actually", after: " use." },
  { before: "Voice agents, desktop AI and real apps, ", accent: "shipped", after: "." },
  { before: "AI engineer who ", accent: "ships", after: " products, not demos." },
];
const HEADLINE_CHOICE = 1;

const chips = [
  { label: "JARVIS OMNI", href: LIVE.omni },
  { label: "BeohariLocal", href: LIVE.beoharilocal },
  { label: "Awaaz", href: LIVE.awaaz },
].filter((c) => c.href);

const WORD_STEP = 0.07;
const WORDS_START = 0.12;
const WORD_DURATION = 0.55;

/** One headline word that slides up from behind a clipping mask. */
function Word({ children, i, reduce }: { children: React.ReactNode; i: number; reduce: boolean }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
      <m.span
        className="inline-block"
        initial={reduce ? false : { y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: WORD_DURATION, ease: EASE, delay: WORDS_START + i * WORD_STEP }}
      >
        {children}
      </m.span>
    </span>
  );
}

export function Hero() {
  const reduce = useReducedMotion() ?? false;
  const h = HEADLINES[HEADLINE_CHOICE - 1];
  const before = h.before.trim().split(" ");
  const after = h.after.trim().split(" ").filter(Boolean);
  const accentIndex = before.length;
  const afterStart = accentIndex + 1;
  // Everything after the headline waits until the last word has landed.
  const tail = WORDS_START + (afterStart + after.length) * WORD_STEP + 0.1;
  const fadeUp = (n: number) => ({
    initial: reduce ? false : { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.45, ease: EASE, delay: tail + n * 0.12 },
  });

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-10 md:pt-36 md:pb-12">
      <div aria-hidden className="hero-glow pointer-events-none absolute inset-0" />

      <div className="container-x relative">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[1fr_auto] md:gap-14">
          <m.div
            className="order-first md:order-last"
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
          >
            <img
              src="/photo.jpg"
              alt="Portrait of Prince Khatik"
              width={400}
              height={400}
              fetchPriority="high"
              className="size-40 rounded-full border border-line object-cover ring-4 ring-accent-soft sm:size-48 md:size-64 lg:size-72"
            />
          </m.div>

          <div>
            <m.div
              className="mb-6"
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <Badge variant="accent" dot>
                Open to remote AI Engineer roles · Bengaluru OK
              </Badge>
            </m.div>

            <h1 className="max-w-3xl">
              {before.map((w, i) => (
                <span key={`b${i}`}>
                  <Word i={i} reduce={reduce}>
                    {w}
                  </Word>{" "}
                </span>
              ))}
              <span className="relative inline-block">
                <Word i={accentIndex} reduce={reduce}>
                  <span className="accent-serif">{h.accent}</span>
                </Word>
                <svg aria-hidden viewBox="0 0 240 12" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 -bottom-1 h-2.5 w-full text-accent">
                  <m.path
                    d="M3 8 C 40 2, 85 11, 130 5 S 205 5, 237 3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    initial={reduce ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, ease: EASE, delay: WORDS_START + accentIndex * WORD_STEP + WORD_DURATION - 0.1 }}
                  />
                </svg>
              </span>
              {after.map((w, i) => (
                <span key={`a${i}`}>
                  {" "}
                  <Word i={afterStart + i} reduce={reduce}>
                    {w}
                  </Word>
                </span>
              ))}
            </h1>

            <m.p className="prose-w mt-6 text-lg text-muted" {...fadeUp(0)}>
              I'm Prince Khatik, a full stack and AI engineer and the founder of Innovix Solutions, building from Beohari, Madhya Pradesh.
            </m.p>

            <m.div className="mt-8 flex flex-wrap items-center gap-3" {...fadeUp(1)}>
              <MagneticButton>
                <Button href="#projects" size="lg" icon={<ArrowRight size={18} aria-hidden className="transition-transform duration-300 group-hover/cta:translate-x-[3px]" />}>
                  See my work
                </Button>
              </MagneticButton>
              <Button href={SITE.resume} external variant="secondary" size="lg" icon={<FileText size={18} aria-hidden />}>
                Resume
              </Button>
              <Button href={`mailto:${SITE.email}`} variant="ghost" size="lg" icon={<Mail size={18} aria-hidden />}>
                Email me
              </Button>
            </m.div>

            {chips.length > 0 && (
              <m.div className="mt-8 flex flex-wrap items-center gap-2" {...fadeUp(2)}>
                <span className="mr-1 font-mono text-xs text-muted">Try it live</span>
                {chips.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1 font-mono text-xs text-muted transition-colors duration-300 hover:border-accent/50 hover:text-fg"
                  >
                    {c.label}
                    <ArrowUpRight size={13} aria-hidden />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ))}
              </m.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
