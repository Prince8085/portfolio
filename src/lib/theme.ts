import { useSyncExternalStore } from "react";

const root = () => document.documentElement;

function subscribe(cb: () => void) {
  const observer = new MutationObserver(cb);
  observer.observe(root(), { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

/** True while the page is in dark mode. The class is set before first paint by a script in index.html. */
export function useIsDark(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => root().classList.contains("dark"),
    () => true,
  );
}

export function toggleTheme() {
  const next = !root().classList.contains("dark");
  root().classList.toggle("dark", next);
  try {
    localStorage.setItem("theme", next ? "dark" : "light");
  } catch {
    /* private mode: the choice just won't be remembered */
  }
}
