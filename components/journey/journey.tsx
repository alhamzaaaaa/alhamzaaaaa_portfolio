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
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "800px 0px" }); // lazy-load the 3D bundle
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (mode === "fallback") return <div className="mx-auto max-w-3xl px-5"><StoryPipeline items={items} /></div>;
  const m = items[stage], left = stage % 2 === 1; // character is on the left at even stages, so the card sits opposite
  return (
    <div ref={outer} style={{ height: `${items.length * 100}vh` }} className="relative">
      <ol className="sr-only">{items.map((it) => <li key={it.title + it.period}>{it.period}: {it.title}, {it.org}. {it.points.join(" ")}</li>)}</ol>
      <div className="sticky top-0 h-svh overflow-hidden">
        {near && <Scene progress={scrollYProgress} onStage={onStage} />}
        <div className="pointer-events-none absolute inset-0 flex items-end px-3 pb-4 md:items-center md:px-[5vw] md:pb-0" style={{ justifyContent: left ? "flex-start" : "flex-end" }}>
          <AnimatePresence mode="wait">
            <motion.article key={stage} aria-live="polite" className="pointer-events-auto relative w-full max-w-md rounded-[26px] border border-line bg-surface p-3 shadow-2xl"
              initial={{ opacity: 0, y: 40, rotate: left ? -6 : 6 }} animate={{ opacity: 1, y: 0, rotate: left ? -2.5 : 2.5 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
              <span aria-hidden className="absolute -top-3 left-1/2 size-6 -translate-x-1/2 rounded-full bg-accent shadow-[inset_-3px_-3px_6px_rgb(0_0_0/.35),0_6px_14px_-4px_var(--accent)]" />
              <div className="rounded-2xl p-5" style={{ background: "color-mix(in srgb, var(--accent) 16%, var(--surface))" }}>
                <p className="font-script text-4xl text-accent-fg">{String(stage + 1).padStart(2, "0")}</p>
                <p className="mt-1 text-sm text-muted">{m.period} · {m.kind === "education" ? "Education" : "Work"}</p>
                <h3 className="mt-1 text-2xl">{m.title}</h3>
                <p className="font-medium">{m.org}</p>
                <ul className="mt-3 space-y-1.5 text-sm text-muted">{m.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
