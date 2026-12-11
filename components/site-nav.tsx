"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ThemeSwitcher } from "./theme-switcher";

const NAV = [
  { href: "/", label: "Welcome" }, { href: "/know-me", label: "Know me" },
  { href: "/value", label: "Value I bring" }, { href: "/projects", label: "Projects" },
];

export function SiteNav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-[max(env(safe-area-inset-top),0.75rem)]">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center gap-3 rounded-full border border-line px-3 py-2 backdrop-blur-md" style={{ background: "var(--glass)" }}>
        <Link href="/" className="font-display px-2 font-semibold">Ameer Hamza</Link>
        <ul className="ml-auto hidden gap-1 md:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <Link href={n.href} aria-current={path === n.href ? "page" : undefined}
                className="rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:text-text aria-[current=page]:bg-surface aria-[current=page]:text-text">{n.label}</Link>
            </li>
          ))}
        </ul>
        <div className="ml-auto md:ml-0"><ThemeSwitcher /></div>
        <button type="button" className="grid size-9 place-items-center rounded-full border border-line md:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
          <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.6" className="transition-transform" style={{ transform: open ? "rotate(90deg)" : "none" }}>{open ? <path d="M3 3l10 10M13 3L3 13" /> : <path d="M2 5h12M2 11h12" />}</svg>
        </button>
        <Link href="/hire-me" className="hidden rounded-full sm:inline-flex bg-accent px-4 py-2 text-sm font-medium text-on-accent transition-transform hover:-translate-y-px">Hire me</Link>
      </nav>
      {open && (
        <ul id="mobile-menu" className="mx-auto mt-2 max-w-6xl rounded-[22px] border border-line p-2 backdrop-blur-md md:hidden" style={{ background: "var(--glass)" }}>
          {NAV.map((n) => (
            <li key={n.href}><Link href={n.href} aria-current={path === n.href ? "page" : undefined} className="block rounded-xl px-4 py-3 aria-[current=page]:bg-surface">{n.label}</Link></li>
          ))}
          <li><Link href="/hire-me" className="mt-1 block rounded-xl bg-accent px-4 py-3 font-medium text-on-accent">Hire me</Link></li>
        </ul>
      )}
    </header>
  );
}
