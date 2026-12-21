"use client";
import dynamic from "next/dynamic";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { StoryPipeline } from "@/components/story-pipeline";
import { TiltedCard } from "@/components/tilted-card";
import type { Milestone } from "@/lib/content";

const Scene = dynamic(() => import("./scene"), { ssr: false });

export function Journey({ items }: { items: Milestone[] }) {
  const outer = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const hint = useTransform(scrollYProgress, [0, 0.05], [1, 0]);
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<"3d" | "fallback">("3d");
  const [near, setNear] = useState(false), [active, setActive] = useState(false), [stage, setStage] = useState(0);
  const onStage = useCallback((i: number) => setStage(i), []);

  useEffect(() => {
    let gl = false;
    try { const cv = document.createElement("canvas"); gl = Boolean(cv.getContext("webgl2") || cv.getContext("webgl")); } catch {}
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !gl) setMode("fallback");
    const el = outer.current;
    if (!el) return;
    const loadIo = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); loadIo.disconnect(); } }, { rootMargin: "150px 0px" }); // lazy-load the 3D bundle
    const liveIo = new IntersectionObserver(([e]) => setActive(e.isIntersecting)); // render only while on screen
    loadIo.observe(el); liveIo.observe(el);
    return () => { loadIo.disconnect(); liveIo.disconnect(); };
  }, []);

  const goTo = (i: number) => {
    const el = outer.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + scrollY, span = el.offsetHeight - innerHeight;
    scrollTo({ top: top + (i / (items.length - 1)) * span + 2, behavior: reduce ? "auto" : "smooth" });
  };

  if (mode === "fallback") return <div className="mx-auto max-w-3xl px-5"><StoryPipeline items={items} /></div>;
  return (
    <div ref={outer} style={{ height: `${items.length * 100}vh` }} className="relative">
      <ol className="sr-only">{items.map((it) => <li key={it.title + it.period}>{it.period}: {it.title}, {it.org}. {it.points.join(" ")}</li>)}</ol>
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden pt-[4.75rem] lg:block lg:pt-0">
        {/* All cards share one grid cell, so the zone is exactly as tall as the tallest card: nothing is ever clipped and the scene below never resizes. */}
        <div className="pointer-events-none relative z-10 order-1 px-3 pb-1 pt-2.5 lg:absolute lg:inset-0 lg:flex lg:items-center lg:px-[5vw] lg:py-0">
          <div className="grid w-full">
            {items.map((m, i) => {
              const on = i === stage, left = i % 2 === 1; // tilt alternates; on large screens the card always stays on the street side so the building stays in view
              return (
                <motion.div key={m.title + m.period} aria-hidden={!on} style={{ gridArea: "1 / 1" }}
                  className={`mx-auto w-full max-w-[26rem] lg:ml-0 lg:mr-auto ${on ? "pointer-events-auto" : "pointer-events-none"}`}
                  initial={false} animate={{ opacity: on ? 1 : 0, y: on ? 0 : 22, scale: on ? 1 : 0.96, rotate: on ? (left ? -1.4 : 1.4) : left ? -4 : 4 }}
                  transition={{ type: "spring", stiffness: 210, damping: 24, mass: 0.9 }}>
                  <TiltedCard rotateAmplitude={5} scaleOnHover={1.02} className="relative rounded-[20px] border border-line bg-surface p-1 shadow-2xl lg:rounded-[26px] lg:p-2">
                    <span aria-hidden className="absolute -top-2.5 left-1/2 size-5 -translate-x-1/2 rounded-full bg-accent shadow-[inset_-3px_-3px_5px_rgb(0_0_0/.35),0_6px_14px_-4px_var(--accent)] lg:-top-3 lg:size-6" />
                    <div className="rounded-2xl p-3 lg:p-5" style={{ background: "color-mix(in srgb, var(--accent) 9%, var(--surface))" }}>
                      <div className="flex items-center gap-2.5 lg:justify-between lg:gap-3">
                        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent font-display text-base italic text-on-accent lg:size-11 lg:text-xl">{i + 1}</span>
                        <span className="text-xs text-muted lg:rounded-full lg:border lg:border-line lg:px-3 lg:py-1 lg:text-[0.8125rem]">{m.period}</span>
                      </div>
                      <h3 className="mt-2 text-lg leading-tight lg:mt-3 lg:text-2xl">{m.title}</h3>
                      <p className="text-sm font-medium lg:text-base">{m.org}</p>
                      <ul className="mt-2 space-y-1 text-[0.78rem] leading-snug text-muted lg:mt-3 lg:space-y-1.5 lg:text-sm lg:leading-normal">
                        {m.points.map((p) => <li key={p} className="flex gap-2"><span aria-hidden className="mt-[0.45em] size-1.5 shrink-0 rounded-full bg-accent-fg" />{p}</li>)}
                      </ul>
                      <ul className="mt-3 hidden flex-wrap gap-1.5 lg:flex" aria-label="Tools and highlights">
                        {m.tags.map((t) => <li key={t} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">{t}</li>)}
                      </ul>
                      <div aria-hidden className="mt-3.5 hidden h-1 overflow-hidden rounded-full bg-line lg:block"><div className="h-full rounded-full bg-accent transition-[width] duration-700" style={{ width: `${((i + 1) / items.length) * 100}%` }} /></div>
                    </div>
                  </TiltedCard>
                </motion.div>
              );
            })}
          </div>
        </div>
        <div className="relative order-2 min-h-0 flex-1 lg:absolute lg:inset-0">
          {near && <Scene progress={scrollYProgress} onStage={onStage} active={active} />}
          <motion.p style={{ opacity: hint }} className="pointer-events-none absolute inset-x-0 bottom-14 text-center text-sm text-muted lg:bottom-8">Scroll to walk the path. Tap the character to say hi.</motion.p>
          <nav aria-label="Career stages" className="absolute inset-x-0 bottom-3 flex justify-center gap-2.5 lg:inset-x-auto lg:bottom-auto lg:right-6 lg:top-1/2 lg:-translate-y-1/2 lg:flex-col">
            {items.map((m, i) => (
              <button key={m.period} type="button" onClick={() => goTo(i)} aria-label={`Go to stage ${i + 1}: ${m.title}, ${m.org}`} aria-current={i === stage ? "step" : undefined}
                className={`rounded-full border border-line transition-all duration-300 hover:scale-125 ${i === stage ? "h-2.5 w-7 bg-accent lg:h-7 lg:w-2.5" : "size-2.5 bg-surface"}`} />
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
