"use client";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useRef } from "react";

/**
 * Tilted card based on TiltedCard from React Bits (https://reactbits.dev, David Haz, MIT + Commons Clause):
 * the same spring-driven tilt toward the pointer and zoom-in on hover (damping 30, stiffness 100, mass 2).
 * Differences: children replace the image so card height follows content, pointer events cover mouse, pen and touch,
 * and reduced-motion users get a plain card. Nothing depends on hover to be readable.
 */
export function TiltedCard({ children, className, rotateAmplitude = 8, scaleOnHover = 1.04 }: {
  children: React.ReactNode; className?: string; rotateAmplitude?: number; scaleOnHover?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const spring = { damping: 30, stiffness: 100, mass: 2 };
  const rotateX = useSpring(useMotionValue(0), spring), rotateY = useSpring(useMotionValue(0), spring), scale = useSpring(1, spring);

  const move = (e: React.PointerEvent) => {
    if (reduce) return; // same markup for everyone (no hydration mismatch); reduced-motion users just get no tilt
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    rotateX.set(((e.clientY - r.top - r.height / 2) / (r.height / 2)) * -rotateAmplitude);
    rotateY.set(((e.clientX - r.left - r.width / 2) / (r.width / 2)) * rotateAmplitude);
  };
  const enter = () => { if (!reduce) scale.set(scaleOnHover); };
  const leave = () => { scale.set(1); rotateX.set(0); rotateY.set(0); };

  return (
    <figure ref={ref} className="m-0 h-full [perspective:800px]" onPointerMove={move} onPointerEnter={enter} onPointerLeave={leave} onPointerCancel={leave}>
      <motion.div className={`${className ?? ""} [transform-style:preserve-3d]`} style={{ rotateX, rotateY, scale }}>{children}</motion.div>
    </figure>
  );
}
