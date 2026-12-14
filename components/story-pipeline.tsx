"use client";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import type { Milestone } from "@/lib/content";

export function StoryPipeline({ items }: { items: Milestone[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <ol ref={ref} className="relative mt-16 space-y-14 pl-12 sm:pl-16">
      {/* The pipeline: a faint track with an accent line drawn by scroll. */}
      <span aria-hidden className="absolute bottom-2 left-[15px] top-2 w-px bg-line sm:left-[23px]" />
      <motion.span aria-hidden style={{ scaleY: reduce ? 1 : progress }}
        className="absolute bottom-2 left-[15px] top-2 w-px origin-top bg-accent-fg sm:left-[23px]" />
      {items.map((m, i) => (
        <motion.li key={m.title + m.period} className="relative"
          initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -20% 0px" }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
          <motion.span aria-hidden
            className="absolute -left-12 top-1 grid size-8 place-items-center rounded-lg border text-xs font-semibold sm:-left-16 sm:size-12 sm:text-sm"
            initial={reduce ? false : { backgroundColor: "var(--bg)", borderColor: "var(--line)", color: "var(--muted)" }}
            whileInView={{ backgroundColor: "var(--accent)", borderColor: "var(--accent)", color: "var(--on-accent)" }}
            viewport={{ once: true, margin: "0px 0px -35% 0px" }} transition={{ duration: 0.35 }}>
            {i + 1}
          </motion.span>
          <p className="text-sm text-muted">{m.period} · {m.kind === "education" ? "Education" : "Work"}</p>
          <h2 className="mt-1 text-2xl font-semibold sm:text-3xl">{m.title}</h2>
          <p className="mt-1 font-medium">{m.org}</p>
          <ul className="mt-4 space-y-2 text-muted">
            {m.points.map((p) => <li key={p} className="max-w-[65ch]">{p}</li>)}
          </ul>
        </motion.li>
      ))}
    </ol>
  );
}
