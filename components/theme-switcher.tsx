"use client";
import { useEffect, useState } from "react";

export const THEMES = [
  { id: "slate", label: "Slate Signal" },
  { id: "porcelain", label: "Porcelain" },
  { id: "verdigris", label: "Verdigris" },
] as const;
type ThemeId = (typeof THEMES)[number]["id"];

// Inline before paint in <head> so the saved theme never flashes.
export const themeInitScript = `try{var t=localStorage.getItem("theme");if(t==="porcelain"||t==="verdigris"||t==="slate")document.documentElement.dataset.theme=t}catch(e){}`;

export function ThemeSwitcher() {
  const [theme, setTheme] = useState<ThemeId>("slate");
  useEffect(() => { setTheme((document.documentElement.dataset.theme as ThemeId) || "slate"); }, []);
  const choose = (id: ThemeId) => {
    setTheme(id);
    document.documentElement.dataset.theme = id;
    try { localStorage.setItem("theme", id); } catch {}
  };
  return (
    <div role="radiogroup" aria-label="Color theme" className="flex gap-1 rounded-full border border-line p-1">
      {THEMES.map((t) => (
        <button key={t.id} role="radio" aria-checked={theme === t.id} aria-label={t.label} title={t.label}
          onClick={() => choose(t.id)} data-theme={t.id}
          className="grid size-7 place-items-center rounded-full transition-transform hover:scale-110 aria-checked:ring-2 aria-checked:ring-accent">
          <span className="size-3.5 rounded-full" style={{ background: "var(--accent)", boxShadow: "inset 0 0 0 3px var(--bg)" }} />
        </button>
      ))}
    </div>
  );
}
