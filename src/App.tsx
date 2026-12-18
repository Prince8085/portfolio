/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { domAnimation, LazyMotion, m, MotionConfig, useScroll, useSpring } from "framer-motion";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { CursorFx } from "./components/ui/CursorFx";
import { Hero } from "./components/sections/Hero";
import { Projects } from "./components/sections/Projects";
import { About } from "./components/sections/About";
import { Experience } from "./components/sections/Experience";
import { Education } from "./components/sections/Education";
import { Contact } from "./components/sections/Contact";
import { WhatsAppButton } from "./components/ui/WhatsAppButton";

// The GitHub calendar is heavy, so it loads after the first paint.
const GithubActivity = lazy(() => import("./components/sections/GithubActivity").then((mod) => ({ default: mod.GithubActivity })));

/** Renders its children once the placeholder is within 800px of the screen, so the chunk and API calls wait until needed. */
function WhenNear({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "800px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [near]);
  return near ? <>{children}</> : <div ref={ref} className="min-h-[36rem]" aria-hidden />;
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  return <m.div aria-hidden className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-accent" style={{ scaleX }} />;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <a
          href="#projects"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
        >
          Skip to work
        </a>
        <CursorFx />
        <ScrollProgress />
        <Nav />
        <main>
          <Hero />
          <Projects />
          <About />
          <Experience />
          <Education />
          <WhenNear>
            <Suspense fallback={<div className="min-h-[36rem]" aria-hidden />}>
              <GithubActivity />
            </Suspense>
          </WhenNear>
          <Contact />
        </main>
        <Footer />
        <WhatsAppButton />
      </LazyMotion>
    </MotionConfig>
  );
}
