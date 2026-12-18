import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { CornerDownLeft, Search } from "lucide-react";
import { featured } from "@/src/data/projects";
import { SITE } from "@/src/data/site";
import { EASE } from "@/src/lib/motion";
import { toggleTheme } from "@/src/lib/theme";
import { useDialog } from "@/src/hooks/useDialog";
import { cn } from "@/src/lib/utils";

interface Action {
  id: string;
  group: "Go to" | "Projects" | "Links" | "Actions";
  label: string;
  keywords: string;
  hint?: string;
  run: () => void;
}

/** Words people type that carry no meaning for matching ("omni kholo", "open resume", "hazir dikhao"). */
const FILLER = new Set(["open", "kholo", "khol", "dikhao", "show", "go", "to", "me", "par", "pe", "karo"]);

function goTo(id: string) {
  window.location.hash = `#${id}`;
}
function openUrl(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

export function CommandBar({
  open,
  onClose,
  onRecruiter,
  notify,
}: {
  open: boolean;
  onClose: () => void;
  onRecruiter: () => void;
  notify: (msg: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useDialog(open, onClose, dialogRef, inputRef);

  useEffect(() => {
    if (open) {
      setQuery("");
      setIndex(0);
    }
  }, [open]);

  const actions = useMemo<Action[]>(() => {
    const list: Action[] = [
      { id: "g-work", group: "Go to", label: "Work", keywords: "projects selected products", run: () => goTo("projects") },
      { id: "g-about", group: "Go to", label: "About", keywords: "skills systems", run: () => goTo("about") },
      { id: "g-exp", group: "Go to", label: "Experience", keywords: "jobs roles innovix plenzonow", run: () => goTo("experience") },
      { id: "g-edu", group: "Go to", label: "Education", keywords: "degree college mits", run: () => goTo("education") },
      { id: "g-contact", group: "Go to", label: "Contact", keywords: "email hire talk", run: () => goTo("contact") },
    ];
    for (const p of featured) {
      const kw = `${p.tagline} ${p.tech.join(" ")}`;
      list.push({ id: `p-${p.slug}`, group: "Projects", label: p.name, keywords: kw, hint: "Jump to card", run: () => goTo("projects") });
      if (p.live) list.push({ id: `l-${p.slug}`, group: "Links", label: `${p.name} Live`, keywords: `website demo ${kw}`, hint: "New tab", run: () => openUrl(p.live!) });
      if (p.code) list.push({ id: `c-${p.slug}`, group: "Links", label: `${p.name} Code`, keywords: `source github repo ${kw}`, hint: "New tab", run: () => openUrl(p.code!) });
    }
    list.push(
      { id: "a-resume", group: "Actions", label: "Open resume", keywords: "cv pdf", hint: "New tab", run: () => openUrl(SITE.resume) },
      {
        id: "a-email",
        group: "Actions",
        label: "Copy email",
        keywords: "mail address contact",
        run: () => {
          navigator.clipboard?.writeText(SITE.email).then(
            () => notify("Email copied"),
            () => notify(SITE.email),
          );
        },
      },
      { id: "a-recruiter", group: "Actions", label: "Recruiter mode", keywords: "summary 20 seconds quick view", run: onRecruiter },
      { id: "a-linkedin", group: "Links", label: "LinkedIn", keywords: "profile social", hint: "New tab", run: () => openUrl(SITE.linkedin) },
      { id: "a-github", group: "Links", label: "GitHub", keywords: "profile code repos", hint: "New tab", run: () => openUrl(SITE.github) },
      { id: "a-theme", group: "Actions", label: "Switch theme", keywords: "dark light mode", run: toggleTheme },
    );
    return list;
  }, [notify, onRecruiter]);

  const results = useMemo(() => {
    const words = query
      .toLowerCase()
      .split(/\s+/)
      .filter((w) => w && !FILLER.has(w));
    if (words.length === 0) return actions;
    return actions.filter((a) => {
      const hay = `${a.label} ${a.group} ${a.keywords}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [query, actions]);

  useEffect(() => setIndex(0), [query]);
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-i="${index}"]`)?.scrollIntoView({ block: "nearest" });
  }, [index]);

  const run = (a: Action | undefined) => {
    if (!a) return;
    onClose();
    // let the dialog close (and focus return) before the action moves the page
    setTimeout(a.run, 0);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[index]);
    }
  };

  let lastGroup = "";
  return (
    <AnimatePresence>
      {open && (
        <m.div
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/40 px-4 pt-[14vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <m.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Ask OMNI: search and quick actions"
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE }}
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search size={18} aria-hidden className="shrink-0 text-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Try: omni kholo, resume, hazir, contact"
                aria-label="Search"
                role="combobox"
                aria-expanded="true"
                aria-controls="omni-list"
                aria-activedescendant={results[index] ? `omni-${results[index].id}` : undefined}
                autoComplete="off"
                spellCheck={false}
                className="h-14 w-full bg-transparent text-base text-fg outline-none placeholder:text-muted"
              />
              <kbd className="hidden shrink-0 rounded border border-line px-1.5 py-0.5 font-mono text-[11px] text-muted sm:block">Esc</kbd>
            </div>

            <ul id="omni-list" ref={listRef} role="listbox" aria-label="Results" className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">Nothing matches. Try "resume" or "contact".</li>}
              {results.map((a, i) => {
                const heading = a.group !== lastGroup ? a.group : null;
                lastGroup = a.group;
                return (
                  <li key={a.id} role="presentation">
                    {heading && <p className="px-3 pb-1 pt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">{heading}</p>}
                    <div
                      id={`omni-${a.id}`}
                      data-i={i}
                      role="option"
                      aria-selected={i === index}
                      onMouseMove={() => setIndex(i)}
                      onClick={() => run(a)}
                      className={cn(
                        "flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm",
                        i === index ? "bg-accent-soft text-fg" : "text-muted",
                      )}
                    >
                      <span className={cn("truncate", i === index && "font-medium")}>{a.label}</span>
                      {i === index ? (
                        <CornerDownLeft size={14} aria-hidden className="shrink-0 text-accent-text" />
                      ) : (
                        a.hint && <span className="shrink-0 font-mono text-[11px] text-muted/70">{a.hint}</span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
