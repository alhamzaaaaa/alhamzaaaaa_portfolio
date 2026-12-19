"use client";
import { useEffect, useState } from "react";
import * as THREE from "three";

export const N = 5;

// Zig-zag path. getPoint(i/(N-1)) lands exactly on checkpoint i. Narrower on small screens so the scene can be framed closer.
export function buildPath(compact: boolean) {
  const x = compact ? 1.5 : 2.4;
  const stops = ([[-x, 0, 0], [x, 0, -6], [-x, 0, -12], [x, 0, -18], [-x * 0.5, 0, -24]] as const).map((p) => new THREE.Vector3(...p));
  const curve = new THREE.CatmullRomCurve3(stops);
  return { compact, stops, curve, length: curve.getLength() };
}
export type Path = ReturnType<typeof buildPath>;

export function readColors() {
  const s = getComputedStyle(document.documentElement), g = (n: string) => new THREE.Color(s.getPropertyValue(n).trim() || "#000");
  const bg = g("--bg"), text = g("--text"), accent = g("--accent");
  const mix = (a: THREE.Color, b: THREE.Color, t: number) => a.clone().lerp(b, t);
  return {
    bg, text, accent, surface: mix(bg, text, 0.12), ground: mix(bg, text, 0.05), stone: mix(bg, text, 0.22), wall: mix(bg, text, 0.32),
    leaf: mix(accent, bg, 0.4), leaf2: mix(mix(accent, text, 0.2), bg, 0.55), trunk: mix(text, bg, 0.72), cloud: mix(bg, text, 0.22), sun: mix(accent, bg, 0.1),
  };
}
export type Colors = ReturnType<typeof readColors>;

export function useColors() {
  const [c, setC] = useState(readColors);
  useEffect(() => {
    const mo = new MutationObserver(() => setC(readColors()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);
  return c;
}

export const M = (c: THREE.ColorRepresentation, rough = 0.7) => <meshStandardMaterial color={c} roughness={rough} />;
