"use client";
import { useEffect, useState } from "react";

export const THEMES = [
  { id: "parchment", label: "Parchment" },
  { id: "sun", label: "Sunlight and Navy" },
  { id: "sky", label: "Sky and Crimson" },
] as const;
type ThemeId = (typeof THEMES)[number]["id"];

// Runs before first paint so the saved theme never flashes.
export const themeInitScript = `try{var t=localStorage.getItem("theme");if(t==="parchment"||t==="sun"||t==="sky")document.documentElement.dataset.theme=t}catch(e){}`;

function apply(id: ThemeId) {
  document.documentElement.dataset.theme = id;
  try { localStorage.setItem("theme", id); } catch {}
}

export function ThemeSwitcher() {
  const [theme, setTheme] = useState<ThemeId>("parchment");
  useEffect(() => { setTheme((document.documentElement.dataset.theme as ThemeId) || "parchment"); }, []);

  function choose(id: ThemeId, e: React.MouseEvent<HTMLButtonElement>) {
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
    <div role="radiogroup" aria-label="Color theme" className="flex gap-1 rounded-full border border-line p-1">
      {THEMES.map((t) => (
        <button key={t.id} role="radio" aria-checked={theme === t.id} aria-label={t.label} title={t.label}
          onClick={(e) => choose(t.id, e)} data-theme={t.id}
          className="grid size-7 place-items-center rounded-full transition-transform hover:scale-110 aria-checked:ring-2 aria-checked:ring-accent-fg">
          <span className="size-4 rounded-full" style={{ background: "var(--accent)", boxShadow: "0 0 0 2px var(--bg), 0 0 0 3px var(--text)" }} />
        </button>
      ))}
    </div>
  );
}
