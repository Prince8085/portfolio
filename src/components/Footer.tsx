import { useEffect, useState } from "react";
import { SITE } from "@/src/data/site";

function useBeohariTime() {
  const fmt = () =>
    new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" }).format(new Date());
  const [t, setT] = useState("");
  useEffect(() => {
    setT(fmt());
    const id = setInterval(() => setT(fmt()), 30_000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export function Footer() {
  const time = useBeohariTime();
  return (
    <footer className="border-t border-line py-8">
      <div className="container-x flex flex-col gap-2 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Prince Khatik · Built with React + Vite</p>
        <p>
          {SITE.location}
          {time && <span> · {time} IST</span>}
        </p>
      </div>
    </footer>
  );
}
