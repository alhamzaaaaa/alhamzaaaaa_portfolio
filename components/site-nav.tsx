"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandIcon } from "./brand-icon";
import { ThemeSwitcher } from "./theme-switcher";
import type { BrandKey } from "@/lib/brand-icons";

const NAV = [
  { id: "home", label: "Welcome" }, { id: "know", label: "Know me" },
  { id: "value", label: "Value I bring" }, { id: "projects", label: "Projects" },
];
const CYCLE: BrandKey[] = ["react", "nextjs", "typescript", "node", "mongodb", "postgres", "docker"];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    ["home", "know", "value", "projects", "hire"].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-[max(env(safe-area-inset-top),0.75rem)]">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center gap-3 rounded-full border border-line px-3 py-2 backdrop-blur-md" style={{ background: "var(--glass)" }}>
        <Link href="/#home" className="flex items-center gap-2 whitespace-nowrap px-1.5 font-display text-base min-[400px]:gap-2.5 min-[400px]:px-2 min-[400px]:text-xl">
          <span className="logo-cycle relative block size-6" aria-hidden>
            {CYCLE.map((k, i) => <span key={k} style={{ animationDelay: `${i * 2}s` }}><BrandIcon name={k} size={24} /></span>)}
          </span>
          alhamzaaaaa
        </Link>
        <ul className="ml-auto hidden gap-1 md:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined}
                className="rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:text-text aria-[current=true]:bg-surface aria-[current=true]:text-text">{n.label}</a>
            </li>
          ))}
        </ul>
        <div className="ml-auto md:ml-0"><ThemeSwitcher /></div>
        <button type="button" className="grid size-9 place-items-center rounded-full border border-line md:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
          <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.6" fill="none">{open ? <path d="M3 3l10 10M13 3L3 13" /> : <path d="M2 5h12M2 11h12" />}</svg>
        </button>
        <a href="#hire" className="btn-glass-primary hidden rounded-full px-4 py-2 text-sm font-medium sm:inline-flex">Hire me</a>
      </nav>
      {open && (
        <ul id="mobile-menu" className="mx-auto mt-2 max-w-6xl rounded-[22px] border border-line p-2 backdrop-blur-md md:hidden" style={{ background: "var(--glass)" }}>
          {NAV.map((n) => <li key={n.id}><a href={`#${n.id}`} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3">{n.label}</a></li>)}
          <li><a href="#hire" onClick={() => setOpen(false)} className="btn-glass-primary mt-1 block rounded-xl px-4 py-3 text-center font-medium">Hire me</a></li>
        </ul>
      )}
    </header>
  );
}
