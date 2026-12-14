"use client";
import dynamic from "next/dynamic";
import { AnimatePresence, motion, useScroll } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { StoryPipeline } from "@/components/story-pipeline";
import type { Milestone } from "@/lib/content";

const Scene = dynamic(() => import("./scene"), { ssr: false });

export function Journey({ items }: { items: Milestone[] }) {
  const outer = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const [mode, setMode] = useState<"3d" | "fallback">("3d");
  const [near, setNear] = useState(false);
  const [stage, setStage] = useState(0);
  const onStage = useCallback((i: number) => setStage(i), []);

  useEffect(() => {
    let gl = false;
    try { const cv = document.createElement("canvas"); gl = Boolean(cv.getContext("webgl2") || cv.getContext("webgl")); } catch {}
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !gl) setMode("fallback");
    const el = outer.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "150px 0px" }); // lazy-load the 3D bundle
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (mode === "fallback") return <div className="mx-auto max-w-3xl px-5"><StoryPipeline items={items} /></div>;
  const m = items[stage], left = stage % 2 === 1; // character is on the left at even stages, so the card sits opposite
  return (
    <div ref={outer} style={{ height: `${items.length * 100}vh` }} className="relative">
      <ol className="sr-only">{items.map((it) => <li key={it.title + it.period}>{it.period}: {it.title}, {it.org}. {it.points.join(" ")}</li>)}</ol>
      {/* Small screens: card on top, journey below it, so the card never covers the character. md+: card floats over the scene. */}
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden pt-[4.75rem] lg:block lg:pt-0">
        <div className="relative order-2 min-h-0 flex-1 lg:absolute lg:inset-0">{near && <Scene progress={scrollYProgress} onStage={onStage} />}</div>
        <div className={`pointer-events-none relative z-10 order-1 flex shrink-0 px-3 pb-2 lg:absolute lg:inset-0 lg:items-center lg:px-[5vw] lg:pb-0 ${left ? "lg:justify-start" : "lg:justify-end"}`}>
          <AnimatePresence mode="wait">
            <motion.article key={stage} aria-live="polite" className="pointer-events-auto relative w-full max-w-md rounded-[22px] border border-line bg-surface p-2 shadow-2xl lg:rounded-[26px] lg:p-3"
              initial={{ opacity: 0, y: 24, rotate: left ? -4 : 4 }} animate={{ opacity: 1, y: 0, rotate: left ? -1.5 : 1.5 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
              <span aria-hidden className="absolute -top-2.5 left-1/2 size-5 -translate-x-1/2 rounded-full bg-accent shadow-[inset_-3px_-3px_5px_rgb(0_0_0/.35),0_6px_14px_-4px_var(--accent)] lg:-top-3 lg:size-6" />
              <div className="max-h-[40svh] overflow-y-auto rounded-2xl p-3.5 lg:max-h-none lg:p-5" style={{ background: "color-mix(in srgb, var(--accent) 9%, var(--surface))" }}>
                <div className="flex items-baseline gap-3 lg:block">
                  <p className="font-display text-4xl italic text-accent-fg">{String(stage + 1).padStart(2, "0")}</p>
                  <p className="text-sm text-muted lg:mt-1">{m.period} · {m.kind === "education" ? "Education" : "Work"}</p>
                </div>
                <h3 className="mt-1 text-2xl">{m.title}</h3>
                <p className="font-medium">{m.org}</p>
                <ul className="mt-2 space-y-1 text-sm text-muted lg:mt-3 lg:space-y-1.5">{m.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
