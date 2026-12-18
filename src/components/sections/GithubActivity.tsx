import { useEffect, useRef, useState } from "react";
import { GitHubCalendar } from "react-github-calendar";
import { ArrowUpRight, Github, GitCommit, GitPullRequest, Star } from "lucide-react";
import { Card } from "../ui/Card";
import { RevealGroup, RevealItem } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { SITE } from "@/src/data/site";
import { useIsDark } from "@/src/lib/theme";

const USER = "prince8085";

/** Only these repos are shown, in this order. Private repos are never shown. */
const FEATURED_REPOS = [
  "smart-api-trading-bot",
  "saree-sansar",
  "God-Mode-Job-Hunter",
  "Hyper3D-Rodin-AI-Generator-",
  "AAAFARM",
  "AI-Job-Automator",
];

/** Our own one-liners. GitHub descriptions are never shown for these, so old claims cannot come back. */
const DESCRIPTION_OVERRIDES: Record<string, string> = {
  "smart-api-trading-bot": "Index-options trading system on Angel One SmartAPI with a Flask dashboard. Paper trading.",
  "saree-sansar": "Full-stack store with AI virtual try-on and a shopping assistant.",
  "God-Mode-Job-Hunter": "Autonomous job-search agent with LLM scoring and ATS auto-fill.",
  "Hyper3D-Rodin-AI-Generator-": "Text and image to 3D model web app with a Three.js preview.",
  AAAFARM: "Offline-first wholesale billing app for AAA Farm, Katni.",
  "AI-Job-Automator": "Job search automation SaaS with AI resume and cover letters.",
};

/** For a repo with no override: drop leading emoji and any sentence that has a % figure or an "N+" count. */
function cleanDescription(text: string | null): string {
  if (!text) return "";
  const noEmoji = text.replace(/^[^\p{L}\p{N}]+/u, "").trim();
  return noEmoji
    .split(/(?<=[.!?])\s+/)
    .filter((sentence) => !/%|\b\d+\s*\+/.test(sentence))
    .join(" ")
    .trim();
}

function descriptionFor(r: { name: string; description: string | null }): string {
  const key = Object.keys(DESCRIPTION_OVERRIDES).find((k) => k.toLowerCase() === r.name.toLowerCase());
  return key ? DESCRIPTION_OVERRIDES[key] : cleanDescription(r.description);
}

/** On narrow screens the calendar scrolls sideways: start at the latest month. */
function useScrollToLatest(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    let done = false;
    const tryScroll = () => {
      if (done) return;
      for (const el of Array.from(root.querySelectorAll<HTMLElement>("div"))) {
        if (el.style.overflowX === "auto" && el.scrollWidth > el.clientWidth) {
          el.scrollLeft = el.scrollWidth;
          done = true;
          mo.disconnect();
          return;
        }
      }
    };
    const mo = new MutationObserver(tryScroll);
    mo.observe(root, { childList: true, subtree: true });
    tryScroll();
    const t = setTimeout(() => mo.disconnect(), 8000);
    return () => {
      mo.disconnect();
      clearTimeout(t);
    };
  }, [ref]);
}

interface GithubEvent {
  id: string;
  type: string;
  repo: { name: string };
  payload: { commits?: unknown[]; action?: string };
  created_at: string;
}

interface GithubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  private: boolean;
  homepage?: string | null;
}

const EVENT_LIMIT = 4;

function describe(e: GithubEvent) {
  switch (e.type) {
    case "PushEvent": {
      const n = e.payload.commits?.length ?? 0;
      return n > 0 ? `Pushed ${n} commit${n !== 1 ? "s" : ""} to` : "Pushed to";
    }
    case "PullRequestEvent":
      return `${e.payload.action ?? "Updated"} a pull request in`;
    case "WatchEvent":
      return "Starred";
    default:
      return "Activity in";
  }
}

function EventIcon({ type }: { type: string }) {
  const cls = "text-muted";
  if (type === "PushEvent") return <GitCommit size={15} className={cls} aria-hidden />;
  if (type === "PullRequestEvent") return <GitPullRequest size={15} className={cls} aria-hidden />;
  if (type === "WatchEvent") return <Star size={15} className={cls} aria-hidden />;
  return <Github size={15} className={cls} aria-hidden />;
}

export function GithubActivity() {
  const isDark = useIsDark();
  const [events, setEvents] = useState<GithubEvent[] | null>(null);
  const [repos, setRepos] = useState<GithubRepo[] | null>(null);
  const calendarRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useScrollToLatest(calendarRef);

  // Size the squares so the whole year fits the card (53 weeks + month/day labels). Phones scroll instead.
  useEffect(() => {
    const el = calendarRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const blockMargin = 3;
  const blockSize = width ? Math.max(10, Math.min(18, Math.floor((width - 44) / 53) - blockMargin)) : 11;

  useEffect(() => {
    const ctl = new AbortController();

    fetch(`https://api.github.com/users/${USER}/events/public`, { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((all: GithubEvent[]) => {
        const seen = new Set<string>();
        const picked: GithubEvent[] = [];
        for (const e of all) {
          if (!["PushEvent", "PullRequestEvent", "WatchEvent"].includes(e.type) || seen.has(e.repo.name)) continue;
          seen.add(e.repo.name);
          picked.push(e);
          if (picked.length === EVENT_LIMIT) break;
        }
        setEvents(picked);
      })
      .catch(() => setEvents([]));

    (async () => {
      try {
        let res = await fetch("/api/github/repos", { signal: ctl.signal });
        const looksLikeJson = res.ok && (res.headers.get("content-type") ?? "").includes("json");
        if (!looksLikeJson) res = await fetch(`https://api.github.com/users/${USER}/repos?per_page=100`, { signal: ctl.signal });
        if (!res.ok) throw new Error(String(res.status));
        const all: GithubRepo[] = await res.json();
        const byName = new Map(all.filter((r) => !r.private).map((r) => [r.name.toLowerCase(), r]));
        setRepos(FEATURED_REPOS.map((n) => byName.get(n.toLowerCase())).filter((r): r is GithubRepo => Boolean(r)));
      } catch {
        if (!ctl.signal.aborted) setRepos([]);
      }
    })();

    return () => ctl.abort();
  }, []);

  return (
    <section id="github" className="section border-t border-line">
      <div className="container-x">
        <SectionHeading eyebrow="Open source" lead="A live view of my GitHub activity and the repos I'm happiest to show.">
          On <span className="accent-serif">GitHub</span>.
        </SectionHeading>

        <RevealGroup className="grid grid-cols-1 gap-5">
          <RevealItem className="min-w-0">
            <Card spotlight={false} className="md:p-8">
              <h3 className="mb-5 flex items-center gap-2 text-base font-semibold">
                <Github size={18} aria-hidden /> Contribution graph
              </h3>
              <div ref={calendarRef} className="pb-1">
                <GitHubCalendar
                  username={USER}
                  colorScheme={isDark ? "dark" : "light"}
                  theme={{
                    dark: ["#1c1c1f", "#4a3410", "#7c5410", "#b97a0c", "#f59e0b"],
                    light: ["#ecebe8", "#fde9c4", "#fbcf86", "#f59e0b", "#b45309"],
                  }}
                  fontSize={12}
                  blockSize={blockSize}
                  blockMargin={blockMargin}
                />
              </div>
            </Card>
          </RevealItem>

          {/* Hidden while loading, when empty, and when the API fails: the graph just keeps the full width. */}
          {events && events.length > 0 && (
            <RevealItem>
              <Card spotlight={false} className="md:p-8">
                <h3 className="mb-5 text-base font-semibold">Recent activity</h3>
                <ul className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 xl:grid-cols-4">
                  {events.map((e) => (
                    <li key={e.id} className="flex gap-3">
                      <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-line">
                        <EventIcon type={e.type} />
                      </span>
                      <div className="min-w-0 text-sm">
                        <p className="text-muted">
                          {describe(e)}{" "}
                          <a
                            href={`https://github.com/${e.repo.name}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-fg transition-colors duration-300 hover:text-accent-text"
                          >
                            {e.repo.name.split("/")[1]}
                          </a>
                        </p>
                        <p className="font-mono text-xs text-muted/80">
                          {new Date(e.created_at).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>
            </RevealItem>
          )}
        </RevealGroup>

        <div className="mt-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xl font-semibold">Featured repositories</h3>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-muted transition-colors duration-300 hover:text-accent-text"
            >
              See all on GitHub <ArrowUpRight size={14} aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>

          {repos === null ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-hidden>
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-32 rounded-2xl border border-line bg-surface motion-safe:animate-pulse" />
              ))}
            </div>
          ) : repos.length > 0 ? (
            <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {repos.map((r) => (
                <RevealItem key={r.id} className="flex">
                  <Card className="flex w-full flex-col p-5">
                    <a
                      href={r.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 font-mono text-sm font-medium transition-colors duration-300 hover:text-accent-text"
                    >
                      <span className="truncate">{r.name}</span>
                      <ArrowUpRight size={15} aria-hidden className="shrink-0 text-muted" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                    {descriptionFor(r) && <p className="mt-2 line-clamp-2 text-sm text-muted">{descriptionFor(r)}</p>}
                    <div className="mt-auto flex items-center gap-4 pt-4 font-mono text-xs text-muted">
                      {r.language && (
                        <span className="inline-flex items-center gap-1.5">
                          <span aria-hidden className="size-2 rounded-full bg-accent" />
                          {r.language}
                        </span>
                      )}
                      {r.stargazers_count > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <Star size={12} aria-hidden /> {r.stargazers_count}
                        </span>
                      )}
                    </div>
                  </Card>
                </RevealItem>
              ))}
            </RevealGroup>
          ) : (
            <p className="text-sm text-muted">Repositories could not be loaded right now.</p>
          )}
        </div>
      </div>
    </section>
  );
}
