"use client";
import { useMemo, useRef, useState } from "react";

const FILE = "/Ameer_Hamza_Ansari_Resume.pdf";
type State = "idle" | "loading" | "done" | "error";
const COLORS = ["var(--accent)", "var(--accent-fg)", "var(--text)", "#FFC83D", "#FF5D8F", "#5BD1FF", "#7CE38B"];

// 30 confetti pieces fired from two party poppers, one on each side of the button.
function makeBurst() {
  return Array.from({ length: 30 }, (_, i) => {
    const left = i % 2 === 0, spread = (Math.random() - 0.5) * 1.1;
    const angle = (left ? -62 : -118) * (Math.PI / 180) + spread;
    const dist = 70 + Math.random() * 90;
    return {
      left, x: Math.cos(angle) * dist, y: Math.sin(angle) * dist - 10, rot: Math.round(Math.random() * 720 - 360),
      c: COLORS[i % COLORS.length], d: Math.round(Math.random() * 120), round: i % 3 === 0, w: 5 + Math.round(Math.random() * 4),
    };
  });
}

export function ResumeButton() {
  const [state, setState] = useState<State>("idle");
  const [burst, setBurst] = useState(0);
  const btn = useRef<HTMLAnchorElement>(null);
  const busy = useRef(false);
  const pieces = useMemo(() => (burst ? makeBurst() : []), [burst]);

  async function run(e: React.MouseEvent) {
    e.preventDefault(); // without JavaScript the link still downloads the PDF normally
    if (busy.current) return;
    busy.current = true; setState("loading");
    const el = btn.current, t0 = performance.now(), MIN = 1400;
    let raf = 0;
    const tick = () => { el?.style.setProperty("--p", String(Math.min(0.95, (performance.now() - t0) / MIN))); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    try {
      const res = await fetch(FILE);
      if (!res.ok) throw new Error("download failed");
      const blob = await res.blob();
      await new Promise((r) => setTimeout(r, Math.max(0, MIN - (performance.now() - t0)))); // let the animation be seen
      cancelAnimationFrame(raf); el?.style.setProperty("--p", "1");
      const url = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = url; a.download = "Ameer_Hamza_Ansari_Resume.pdf"; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setBurst((b) => b + 1);
      setState("done"); setTimeout(() => setState("idle"), 4200);
    } catch {
      cancelAnimationFrame(raf); setState("error"); window.open(FILE, "_blank", "noopener");
      setTimeout(() => setState("idle"), 2500);
    } finally { busy.current = false; }
  }

  const label = { idle: "Resume", loading: "Downloading…", done: "Downloaded!", error: "Opening…" }[state];
  return (
    <span className="relative inline-flex">
      <a ref={btn} href={FILE} download onClick={run} data-state={state} aria-busy={state === "loading"}
        className="resume-btn btn-glass inline-flex min-w-[10.5rem] items-center justify-center gap-2.5 rounded-full px-6 py-3 font-medium">
        <svg aria-hidden viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="overflow-visible">
          <circle cx="12" cy="12" r="11" pathLength="100" className="rs-ring" strokeDasharray="100" />
          <g className="rs-arrow"><path d="M12 4.5v9M8.5 10.5 12 14l3.5-3.5" /></g>
          <path className="rs-tray" d="M6 17v1.2c0 .8.7 1.5 1.5 1.5h9c.8 0 1.5-.7 1.5-1.5V17" />
          <path className="rs-check" pathLength="24" d="M7.5 12.5l3 3L17 9" />
        </svg>
        <span>{label}</span>
      </a>
      <span role="status" className="sr-only">{state === "loading" ? "Downloading resume" : state === "done" ? "Resume downloaded" : ""}</span>
      {state === "done" && pieces.length > 0 && (
        <span aria-hidden className="pointer-events-none absolute inset-0">
          {[false, true].map((right) => (
            <svg key={String(right)} viewBox="0 0 32 32" width="30" height="30" className={`rs-popper absolute top-0 ${right ? "right-0 -translate-y-1/2 translate-x-1/3 scale-x-[-1]" : "left-0 -translate-x-1/3 -translate-y-1/2"}`}>
              <path d="M3 29 10 9l13 13z" fill="var(--accent)" stroke="var(--text)" strokeWidth="1.4" strokeLinejoin="round" />
              <path d="m7 19 6 6M5.5 24l4 4" stroke="var(--text)" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          ))}
          {pieces.map((p, i) => (
            <i key={i} className="rs-piece" style={{ left: p.left ? "4%" : "96%", top: "6%", width: p.w, height: p.round ? p.w : p.w * 1.8, borderRadius: p.round ? "50%" : 2, background: p.c, animationDelay: `${p.d}ms`, ["--x" as string]: `${p.x}px`, ["--y" as string]: `${p.y}px`, ["--r" as string]: `${p.rot}deg` }} />
          ))}
        </span>
      )}
    </span>
  );
}
