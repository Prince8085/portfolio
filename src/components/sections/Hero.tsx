import { ArrowRight, ArrowUpRight, FileText, Mail } from "lucide-react";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { RevealGroup, RevealItem } from "../ui/Reveal";
import { LIVE, SITE } from "@/src/data/site";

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

export function Hero() {
  const h = HEADLINES[HEADLINE_CHOICE - 1];
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 md:pt-40 md:pb-24">
      <div aria-hidden className="hero-glow pointer-events-none absolute inset-0" />

      <div className="container-x relative">
        <RevealGroup className="grid grid-cols-1 items-center gap-8 md:grid-cols-[1fr_auto] md:gap-14">
          <RevealItem className="order-first md:order-last">
            <img
              src="/photo.jpg"
              alt="Portrait of Prince Khatik"
              width={120}
              height={120}
              fetchPriority="high"
              className="size-24 rounded-full border border-line object-cover ring-4 ring-accent-soft md:size-[120px]"
            />
          </RevealItem>

          <div>
            <RevealItem className="mb-6">
              <Badge variant="accent" dot>
                Open to remote AI Engineer roles · Bengaluru OK
              </Badge>
            </RevealItem>

            <RevealItem>
              <h1 className="max-w-3xl">
                {h.before}
                <span className="accent-serif">{h.accent}</span>
                {h.after}
              </h1>
            </RevealItem>

            <RevealItem>
              <p className="prose-w mt-6 text-lg text-muted">
                I'm Prince Khatik, a full stack and AI engineer and the founder of Innovix Solutions, building from Beohari, Madhya Pradesh.
              </p>
            </RevealItem>

            <RevealItem className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="#projects" size="lg" icon={<ArrowRight size={18} aria-hidden />}>
                See my work
              </Button>
              <Button href={SITE.resume} external variant="secondary" size="lg" icon={<FileText size={18} aria-hidden />}>
                Resume
              </Button>
              <Button href={`mailto:${SITE.email}`} variant="ghost" size="lg" icon={<Mail size={18} aria-hidden />}>
                Email me
              </Button>
            </RevealItem>

            {chips.length > 0 && (
              <RevealItem className="mt-8 flex flex-wrap items-center gap-2">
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
              </RevealItem>
            )}
          </div>
        </RevealGroup>
      </div>
    </section>
  );
}
