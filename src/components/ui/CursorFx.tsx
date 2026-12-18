import { lazy, Suspense, useEffect, useState } from "react";
import { useIsDark } from "@/src/lib/theme";

const SplashCursor = lazy(() => import("./SplashCursor"));

/** Fluid cursor for desktop only: real mouse, no reduced-motion, no data-saver, wide screen, dark theme. */
function allowed() {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return (
    window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !conn?.saveData
  );
}

export function CursorFx() {
  const isDark = useIsDark();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!allowed()) return;
    // Wait until the page is idle so the first paint is never slowed down.
    const start = () => setReady(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 1500);
    return () => clearTimeout(id);
  }, []);

  if (!ready || !isDark) return null;
  return (
    <Suspense fallback={null}>
      <SplashCursor />
    </Suspense>
  );
}
