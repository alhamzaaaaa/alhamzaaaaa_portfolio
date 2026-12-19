"use client";
import { useEffect, useRef, useState } from "react";

export const THEMES = [
  { id: "parchment", label: "Parchment" },
  { id: "ivory", label: "Ivory and Racing Green" },
  { id: "midnight", label: "Midnight and Champagne" },
  { id: "graphite", label: "Graphite and Copper" },
  { id: "leather", label: "Leatherbound" },
] as const;
type ThemeId = (typeof THEMES)[number]["id"];

// Runs before first paint so the saved theme never flashes.
export const themeInitScript = `try{var t=localStorage.getItem("theme");if(["parchment","ivory","midnight","graphite","leather"].indexOf(t)>-1)document.documentElement.dataset.theme=t}catch(e){}`;

function apply(id: ThemeId) {
  document.documentElement.dataset.theme = id;
  try { localStorage.setItem("theme", id); } catch {}
}
// Two-tone swatch: left half is the theme's background, right half its primary. data-theme re-scopes the variables.
const Swatch = ({ id, size }: { id: ThemeId; size: string }) => (
  <span data-theme={id} aria-hidden className={`${size} shrink-0 rounded-full`} style={{ background: "linear-gradient(135deg, var(--bg) 50%, var(--accent) 50%)", boxShadow: "0 0 0 1px var(--text)" }} />
);

export function ThemeSwitcher() {
  const [theme, setTheme] = useState<ThemeId>("parchment");
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => { setTheme((document.documentElement.dataset.theme as ThemeId) || "parchment"); }, []);
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", away); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", esc); };
  }, [open]);

  function choose(id: ThemeId, e: React.MouseEvent<HTMLButtonElement>) {
    setOpen(false);
    if (id === theme) return;
    setTheme(id);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) return apply(id);
    // Origin = the actual click. Keyboard activation reports 0,0, so fall back to the button's centre.
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.detail === 0 ? r.left + r.width / 2 : e.clientX;
    const y = e.detail === 0 ? r.top + r.height / 2 : e.clientY;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(() => apply(id)).ready.then(() =>
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 750, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
      ),
    ).catch(() => {});
  }

  return (
    <div ref={root} className="relative">
      <button type="button" aria-haspopup="true" aria-expanded={open} aria-label={`Color theme: ${THEMES.find((t) => t.id === theme)?.label}. Change theme`} onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-full border border-line py-1.5 pl-2 pr-2.5 transition-colors hover:bg-surface">
        <Swatch id={theme} size="size-5" />
        <svg aria-hidden width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className={`transition-transform ${open ? "rotate-180" : ""}`}><path d="M2 3.5 5 6.5 8 3.5" /></svg>
      </button>
      {open && (
        <div role="radiogroup" aria-label="Color theme" className="absolute right-0 top-[calc(100%+0.6rem)] z-50 w-60 rounded-2xl border border-line bg-bg p-1.5 shadow-2xl">
          {THEMES.map((t) => (
            <button key={t.id} type="button" role="radio" aria-checked={theme === t.id} onClick={(e) => choose(t.id, e)}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-surface aria-checked:bg-surface">
              <Swatch id={t.id} size="size-6" />
              <span className="flex-1">{t.label}</span>
              {theme === t.id && <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5 10 17.5 19 7" /></svg>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
