import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { SITE } from "@/src/data/site";
import { toggleTheme, useIsDark } from "@/src/lib/theme";
import { cn } from "@/src/lib/utils";

const links = [
  { id: "projects", label: "Work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
const SECTION_IDS = ["projects", "about", "experience", "education", "github", "contact"];

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = e.target.id;
          if (e.isIntersecting) setActive(id);
          else setActive((cur) => (cur === id ? "" : cur));
        }
      },
      // a section counts as "current" while it crosses the middle band of the screen
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    // GitHub is lazy-loaded, so watch for it appearing later
    const mo = new MutationObserver(() => {
      const gh = document.getElementById("github");
      if (gh) {
        io.observe(gh);
        mo.disconnect();
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return active;
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const isDark = useIsDark();
  const active = useActiveSection();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkCls = (id?: string) =>
    cn(
      "rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-300",
      id && active === id ? "bg-accent-soft text-accent-text" : "text-muted hover:text-fg",
    );

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-md">
      <nav aria-label="Main" className="container-x flex h-14 items-center justify-between">
        <a href="#top" className="font-display text-lg font-semibold tracking-tighter" aria-label="Prince Khatik, back to top">
          PK<span className="text-accent-text">.</span>
        </a>

        <div className="flex items-center gap-1">
          <div className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a key={l.id} href={`#${l.id}`} className={linkCls(l.id)} aria-current={active === l.id ? "true" : undefined}>
                {l.label}
              </a>
            ))}
            <a href={SITE.resume} target="_blank" rel="noopener noreferrer" className={linkCls()}>
              Resume
            </a>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="ml-1 flex size-9 items-center justify-center rounded-full text-muted transition-colors duration-300 hover:text-fg"
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
          >
            {isDark ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
          </button>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex size-9 items-center justify-center rounded-full text-muted transition-colors duration-300 hover:text-fg md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-bg md:hidden">
          <ul className="container-x flex flex-col py-2">
            {[...links, { id: "", label: "Resume" }].map((l) => (
              <li key={l.label}>
                <a
                  href={l.id ? `#${l.id}` : SITE.resume}
                  {...(l.id ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex h-12 items-center justify-between border-b border-line text-base font-medium last:border-b-0",
                    l.id && active === l.id ? "text-accent-text" : "text-fg",
                  )}
                >
                  {l.label}
                  <span aria-hidden className="text-muted">
                    {l.id ? "→" : "↗"}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
