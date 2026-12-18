import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Pause, Play } from "lucide-react";
import { Card } from "../ui/Card";
import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { featured, visibleMore, type Project } from "@/src/data/projects";
import { cn } from "@/src/lib/utils";

const spans = [
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-2",
  "md:col-span-2 lg:col-span-2",
];

function ExtLink({ href, children, label }: { href: string; children: React.ReactNode; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (opens in a new tab)`}
      className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-sm font-medium transition-colors duration-300 hover:border-accent/60 hover:text-accent-text"
    >
      {children}
      <ArrowUpRight size={14} aria-hidden />
    </a>
  );
}

/** True when it is fine to autoplay motion: no reduced-motion preference and no data-saver. */
function canAutoplay() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !conn?.saveData;
}

/**
 * 16:10 media area. Uses /projects/<slug>.webp when it exists (otherwise a neutral gradient with the name).
 * If the project has a video, /projects/<slug>.mp4 loops on top while the card is on screen.
 */
function Media({ project, index }: { project: Project; index: number }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [videoOk, setVideoOk] = useState(project.video ?? false);
  const [autoplay] = useState(canAutoplay);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !autoplay) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !userPaused) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [autoplay, userPaused, videoOk]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      setUserPaused(false);
      v.play().catch(() => {});
    } else {
      setUserPaused(true);
      v.pause();
    }
  };

  const showName = !loaded;
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-gradient-to-br from-fg/[0.07] to-fg/[0.015]">
      <div aria-hidden className="dot-grid absolute inset-0" />
      <div aria-hidden className="absolute -right-10 -top-10 size-40 rounded-full bg-accent/10 blur-3xl" />
      <span aria-hidden className={cn("absolute left-4 top-4 font-mono text-xs text-muted transition-opacity duration-300", !showName && "opacity-0")}>
        {String(index + 1).padStart(2, "0")}
      </span>
      <span
        aria-hidden
        className={cn(
          "absolute inset-x-4 bottom-3 font-display font-semibold leading-none tracking-tighter text-fg/90 transition-opacity duration-300",
          index < 2 ? "text-4xl md:text-5xl" : "text-3xl",
          !showName && "opacity-0",
        )}
      >
        {project.name}
      </span>

      {!failed && (
        <img
          src={`/projects/${project.slug}.webp`}
          alt={`${project.name} preview`}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            "absolute inset-0 size-full transition-[opacity,transform] duration-700 group-hover/card:scale-[1.04] motion-reduce:group-hover/card:scale-100",
            project.fit === "contain" ? "bg-[#0b0b0c] object-contain" : "object-cover",
            loaded ? "opacity-100" : "opacity-0",
          )}
        />
      )}

      {videoOk && !failed && (
        <video
          ref={videoRef}
          src={`/projects/${project.slug}.mp4`}
          poster={`/projects/${project.slug}.webp`}
          muted
          loop
          playsInline
          preload="none"
          aria-label={`${project.name} ${project.mediaLabel?.toLowerCase() ?? "demo"}`}
          onPlaying={() => setPlaying(true)}
          onError={() => setVideoOk(false)}
          className={cn(
            "absolute inset-0 size-full object-cover transition-[opacity,transform] duration-700 group-hover/card:scale-[1.04] motion-reduce:group-hover/card:scale-100",
            playing ? "opacity-100" : "opacity-0",
          )}
        />
      )}

      {loaded && project.mediaLabel && (
        <span className="absolute bottom-3 left-3 rounded-full border border-line bg-bg/85 px-2.5 py-0.5 font-mono text-[11px] text-muted">
          {project.mediaLabel}
        </span>
      )}

      {videoOk && autoplay && playing && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={userPaused ? `Play ${project.name} video` : `Pause ${project.name} video`}
          className="absolute bottom-3 right-3 flex size-8 items-center justify-center rounded-full border border-line bg-bg/85 text-fg transition-colors duration-300 hover:border-fg/30"
        >
          {userPaused ? <Play size={13} aria-hidden /> : <Pause size={13} aria-hidden />}
        </button>
      )}
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <RevealItem className={cn("flex", spans[index])}>
      <Card className="flex w-full flex-col gap-5">
        <Media project={project} index={index} />

        <div className="flex flex-1 flex-col">
          <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
            <div>
              <h3 className="text-xl font-semibold md:text-2xl">{project.name}</h3>
              <p className="text-sm text-muted">{project.tagline}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-0.5 font-mono text-xs text-muted">
              <span aria-hidden className="size-1.5 rounded-full bg-accent" />
              {project.status}
            </span>
          </div>

          <p className="mt-4 text-[0.95rem] text-muted">{project.description}</p>

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech used">
            {project.tech.slice(0, 5).map((t) => (
              <li key={t} className="rounded-md bg-fg/[0.05] px-2 py-1 font-mono text-xs text-muted">
                {t}
              </li>
            ))}
          </ul>

          {project.built && (
            <details className="group mt-4 border-t border-line pt-3">
              <summary className="flex cursor-pointer items-center justify-between rounded-md py-1 font-mono text-xs text-muted transition-colors hover:text-fg">
                How it's built
                <ChevronDown size={14} aria-hidden className="chev transition-transform duration-300" />
              </summary>
              <p className="mt-2 text-sm text-muted">{project.built}</p>
            </details>
          )}

          {(project.live || project.code) && (
            <div className="mt-auto flex flex-wrap gap-2 pt-5">
              {project.live && (
                <ExtLink href={project.live} label={`${project.name} live`}>
                  Live
                </ExtLink>
              )}
              {project.code && (
                <ExtLink href={project.code} label={`${project.name} source code`}>
                  Code
                </ExtLink>
              )}
            </div>
          )}
        </div>
      </Card>
    </RevealItem>
  );
}

export function Projects() {
  const rows = visibleMore();
  return (
    <section id="projects" className="section md:pt-14">
      <div className="container-x">
        <SectionHeading eyebrow="Selected work" lead="The newest things I've built, with the latest first.">
          Products I've <span className="accent-serif">shipped</span>.
        </SectionHeading>

        <RevealGroup className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {featured.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </RevealGroup>

        <Reveal className="mt-16 md:mt-20">
          <h3 className="mb-4 text-xl font-semibold">More projects</h3>
          <ul className="divide-y divide-line border-y border-line">
            {rows.map((p) => (
              <li key={p.name} className="grid gap-x-6 gap-y-2 py-4 sm:grid-cols-[1fr_auto] sm:items-center">
                <div>
                  <p className="font-medium">
                    {p.name}
                    {p.client && <span className="ml-2 font-mono text-xs font-normal text-muted">(client)</span>}
                  </p>
                  <p className="text-sm text-muted">{p.line}</p>
                  {p.tech && <p className="mt-1 font-mono text-xs text-muted/80">{p.tech}</p>}
                </div>
                {(p.live || p.code) && (
                  <div className="flex gap-4 text-sm">
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.name} live (opens in a new tab)`}
                        className="inline-flex items-center gap-0.5 text-muted transition-colors duration-300 hover:text-accent-text"
                      >
                        Live <ArrowUpRight size={14} aria-hidden />
                      </a>
                    )}
                    {p.code && (
                      <a
                        href={p.code}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.name} source code (opens in a new tab)`}
                        className="inline-flex items-center gap-0.5 text-muted transition-colors duration-300 hover:text-accent-text"
                      >
                        Code <ArrowUpRight size={14} aria-hidden />
                      </a>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
