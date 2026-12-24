"use client";
import { useReducedMotion } from "motion/react";
import { useRef, useState } from "react";

const FILE = "/Ameer_Hamza_Ansari_Resume.pdf";
type State = "idle" | "loading" | "done" | "error";
const COLORS = ["var(--accent)", "var(--accent-fg)", "var(--text)", "#FFC83D", "#FF5D8F", "#5BD1FF"];
// Three firework bursts above the button: radial spokes plus falling sparks.
const BURSTS = [{ x: "16%", y: -34, delay: 0, r: 44 }, { x: "84%", y: -30, delay: 160, r: 40 }, { x: "50%", y: -58, delay: 320, r: 58 }];

export function ResumeButton({ variant = "glass" }: { variant?: "glass" | "solid" }) {
  const reduce = useReducedMotion();
  const [state, setState] = useState<State>("idle");
  const btn = useRef<HTMLAnchorElement>(null);
  const busy = useRef(false);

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
      setState("done"); setTimeout(() => setState("idle"), 4200);
    } catch {
      cancelAnimationFrame(raf); setState("error"); window.open(FILE, "_blank", "noopener");
      setTimeout(() => setState("idle"), 2500);
    } finally { busy.current = false; }
  }

  const label = { idle: "Resume", loading: "Downloading…", done: "Downloaded!", error: "Opening…" }[state];
  return (
    <span className="relative inline-flex">
      <a ref={btn} href={FILE} download onClick={run} data-state={state} aria-label={label} aria-busy={state === "loading"}
        className={`resume-btn ${variant === "solid" ? "btn-solid" : "btn-glass"} inline-flex min-w-[9.25rem] items-center justify-center gap-2.5 rounded-full px-5 py-3 sm:min-w-[10.5rem] sm:px-6 font-medium`}>
        <svg aria-hidden viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="overflow-visible">
          <circle cx="12" cy="12" r="11" className="rs-badge" />
          <circle cx="12" cy="12" r="11" pathLength="100" className="rs-ring" strokeDasharray="100" />
          <g className="rs-arrow"><path d="M12 4.5v9M8.5 10.5 12 14l3.5-3.5" /></g>
          <path className="rs-tray" d="M6 17v1.2c0 .8.7 1.5 1.5 1.5h9c.8 0 1.5-.7 1.5-1.5V17" />
          <path className="rs-check" pathLength="24" d="M7.5 12.5l3 3L17 9" />
        </svg>
        <span aria-hidden>{state === "done" ? [...label].map((ch, i) => <span key={i} className="rs-letter" style={{ ["--i" as string]: i }}>{ch === " " ? "\u00a0" : ch}</span>) : label}</span>
      </a>
      <span role="status" className="sr-only">{state === "loading" ? "Downloading resume" : state === "done" ? "Resume downloaded" : ""}</span>
      {state === "done" && !reduce && (
        <span aria-hidden className="pointer-events-none absolute inset-0">
          <span className="rs-wave-ring" /><span className="rs-wave-ring" style={{ animationDelay: "180ms" }} />
          {BURSTS.map((b, k) => (
            <span key={k} className="rs-burst" style={{ left: b.x, top: b.y }}>
              {Array.from({ length: 12 }, (_, i) => (
                <i key={i} className="rs-spoke" style={{ background: COLORS[(i + k) % COLORS.length], animationDelay: `${b.delay}ms`, ["--a" as string]: `${i * 30}deg`, ["--d" as string]: `${b.r}px` }} />
              ))}
              {Array.from({ length: 8 }, (_, i) => (
                <i key={i} className="rs-spark" style={{ background: COLORS[(i * 2 + k) % COLORS.length], animationDelay: `${b.delay + 40}ms`, ["--a" as string]: `${i * 45 + 15}deg`, ["--d" as string]: `${b.r * 1.35}px` }} />
              ))}
            </span>
          ))}
        </span>
      )}
    </span>
  );
}
