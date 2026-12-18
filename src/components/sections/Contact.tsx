import { Github, Linkedin, Mail } from "lucide-react";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { SITE } from "@/src/data/site";

const whatsappIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592z" />
  </svg>
);

export function Contact() {
  return (
    <section id="contact" className="section relative overflow-hidden border-t border-line">
      <div aria-hidden className="hero-glow pointer-events-none absolute inset-0 -scale-y-100 opacity-60" />
      <div className="container-x relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-accent-text">Contact</p>
          <h2>
            Building something with AI? Let's <span className="accent-serif">talk</span>.
          </h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-muted">Open to remote AI engineer roles. Tell me what you're building.</p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href={`mailto:${SITE.email}`} size="lg" icon={<Mail size={18} aria-hidden />}>
              Email
            </Button>
            <Button href={SITE.linkedin} external variant="secondary" size="lg" icon={<Linkedin size={18} aria-hidden />}>
              LinkedIn
            </Button>
            <Button href={SITE.github} external variant="secondary" size="lg" icon={<Github size={18} aria-hidden />}>
              GitHub
            </Button>
            <Button href={SITE.whatsapp} external variant="secondary" size="lg" icon={whatsappIcon}>
              WhatsApp
            </Button>
          </div>

          <p className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-xs text-muted">
            <a href={`mailto:${SITE.email}`} className="transition-colors duration-300 hover:text-accent-text">
              {SITE.email}
            </a>
            <a href={`mailto:${SITE.emailAlt}`} className="transition-colors duration-300 hover:text-accent-text">
              {SITE.emailAlt}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
