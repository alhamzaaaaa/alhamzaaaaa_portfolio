"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

// Nodes of the workflow field behind the portrait (percent coords). Decorative only.
const NODES = [[12,22],[30,10],[52,18],[78,12],[88,38],[70,52],[18,60],[8,84],[40,90],[86,80]];
const EDGES = [[0,1],[1,2],[2,3],[3,4],[4,5],[0,6],[6,7],[7,8],[5,9],[8,9]];

export function HeroPortrait() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
    let raf = 0;
    const tick = () => {
      cur.x += (target.x - cur.x) * 0.08; cur.y += (target.y - cur.y) * 0.08;
      el.style.setProperty("--rx", `${(-cur.y * 8).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(cur.x * 10).toFixed(2)}deg`);
      el.style.setProperty("--px", cur.x.toFixed(3)); el.style.setProperty("--py", cur.y.toFixed(3));
      raf = Math.abs(target.x - cur.x) + Math.abs(target.y - cur.y) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      target.x = Math.max(-1, Math.min(1, (e.clientX / innerWidth) * 2 - 1));
      target.y = Math.max(-1, Math.min(1, (e.clientY / innerHeight) * 2 - 1));
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const reset = () => { target.x = 0; target.y = 0; if (!raf) raf = requestAnimationFrame(tick); };
    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", reset);
    addEventListener("touchend", reset);
    return () => { removeEventListener("pointermove", move); document.removeEventListener("pointerleave", reset); removeEventListener("touchend", reset); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={root} className="relative mx-auto aspect-[720/748] w-full max-w-[min(30rem,88vw)] [perspective:1100px]">
      <div className="absolute inset-0 transition-none [transform-style:preserve-3d] [transform:rotateX(var(--rx,0))_rotateY(var(--ry,0))]">
        <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-[-6%] size-[112%] text-line [transform:translate3d(calc(var(--px,0)*-14px),calc(var(--py,0)*-10px),-80px)]">
          {EDGES.map(([a, b]) => <line key={`${a}-${b}`} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} stroke="currentColor" strokeWidth="0.35" />)}
          {NODES.map(([x, y], i) => <rect key={i} x={x - 2.2} y={y - 1.4} width="4.4" height="2.8" rx="0.8" fill="var(--surface)" stroke={i % 3 === 0 ? "var(--accent)" : "currentColor"} strokeWidth="0.35" />)}
        </svg>
        <div aria-hidden className="absolute inset-x-[12%] bottom-0 top-[18%] rounded-t-[999px] bg-surface [transform:translateZ(-30px)]" />
        <Image src="/portrait.webp" alt="Portrait of Ameer Hamza Ansari" fill priority sizes="(min-width: 1024px) 30rem, 88vw"
          className="object-contain object-bottom [transform:translate3d(calc(var(--px,0)*8px),calc(var(--py,0)*5px),40px)]" />
      </div>
    </div>
  );
}
