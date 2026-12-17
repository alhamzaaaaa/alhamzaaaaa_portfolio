"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { BrandIcon } from "./brand-icon";
import { ResumeButton } from "./resume-button";
import type { BrandKey } from "@/lib/brand-icons";
import { profile } from "@/lib/content";

// x/y are % of the stage, depth scales the parallax. Left and right clusters keep the portrait clear.
const TILES: { k: BrandKey; x: number; y: number; depth: number; delay: number }[] = [
  { k: "react", x: 6, y: 30, depth: 1.1, delay: 0 }, { k: "typescript", x: 17, y: 8, depth: 0.7, delay: 0.8 },
  { k: "node", x: 9, y: 58, depth: 1.4, delay: 1.6 }, { k: "docker", x: 20, y: 80, depth: 0.9, delay: 0.4 },
  { k: "nextjs", x: 94, y: 30, depth: 1.2, delay: 1.2 }, { k: "mongodb", x: 83, y: 8, depth: 0.8, delay: 0.2 },
  { k: "postgres", x: 91, y: 58, depth: 1.5, delay: 2 }, { k: "aws", x: 80, y: 80, depth: 1, delay: 1 },
];

export function Hero() {
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = section.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = { x: 0, y: 0 }, c = { x: 0, y: 0 };
    let raf = 0;
    const tick = () => {
      c.x += (t.x - c.x) * 0.08; c.y += (t.y - c.y) * 0.08;
      el.style.setProperty("--px", c.x.toFixed(3)); el.style.setProperty("--py", c.y.toFixed(3));
      raf = Math.abs(t.x - c.x) + Math.abs(t.y - c.y) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); t.x = ((e.clientX - r.left) / r.width) * 2 - 1; t.y = ((e.clientY - r.top) / r.height) * 2 - 1; kick(); };
    const leave = () => { t.x = 0; t.y = 0; kick(); };
    // Listeners live on the hero only, so the effect never runs anywhere else on the page.
    el.addEventListener("pointermove", move, { passive: true }); el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section ref={section} id="home" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 pb-6 pt-8 text-center">
      <h1 className="mx-auto max-w-4xl">
        <span className="block text-sm tracking-wide text-muted sm:text-base">{profile.name} · Lucknow, India</span>
        <span className="mt-3 block text-[clamp(2.8rem,7.5vw,5.75rem)] leading-none">{profile.roles[0]}</span>
        <span className="block text-[clamp(2.8rem,7.5vw,5.75rem)] italic leading-none text-accent-fg">&amp; {profile.roles[1]}</span>
      </h1>
      <p className="mx-auto mt-7 max-w-xl text-muted">{profile.summary}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a href="#hire" className="btn-glass rounded-full px-6 py-3 font-medium">Get in touch</a>
        <ResumeButton />
      </div>
      <div className="relative mx-auto mt-12 aspect-[4/3.4] w-full max-w-4xl sm:aspect-[16/10]">
        <div className="absolute bottom-0 left-1/2 aspect-[720/748] w-[56%] max-w-[26rem] [mask-image:linear-gradient(to_bottom,#000_82%,transparent)]"
          style={{ transform: "translate3d(calc(-50% + var(--px,0) * -6px), calc(var(--py,0) * -4px), 0)" }}>
          <Image src="/portrait.webp" alt="Portrait of Ameer Hamza Ansari" fill priority sizes="(min-width: 640px) 26rem, 56vw" className="object-contain object-bottom" />
        </div>
        {TILES.map((t) => (
          <div key={t.k} className="absolute" style={{ left: `${t.x}%`, top: `${t.y}%`, transform: `translate3d(calc(-50% + var(--px,0) * ${-t.depth * 22}px), calc(-50% + var(--py,0) * ${-t.depth * 16}px), 0)` }}>
            <span className="tile-float grid size-11 place-items-center rounded-2xl sm:size-16 btn-glass" style={{ animationDelay: `${t.delay}s` }}>
              <BrandIcon name={t.k} size={28} label={BRANDS_LABEL[t.k]} className="size-6 sm:size-8" />
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
const BRANDS_LABEL: Partial<Record<BrandKey, string>> = { react: "React", typescript: "TypeScript", node: "Node.js", docker: "Docker", nextjs: "Next.js", mongodb: "MongoDB", postgres: "PostgreSQL", aws: "AWS" };
