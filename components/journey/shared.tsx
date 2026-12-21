"use client";
import { useEffect, useState } from "react";
import * as THREE from "three";

export const N = 5;

// A straight walk along the right-hand pavement of a city street. Checkpoint i is at z = -9 * i.
export const STOP_Z = [0, -9, -18, -27, -36];
export function buildPath(compact: boolean) {
  const stops = STOP_Z.map((z) => new THREE.Vector3(2.6, 0, z));
  const curve = new THREE.CatmullRomCurve3(stops);
  return { compact, stops, curve, length: curve.getLength() };
}
export type Path = ReturnType<typeof buildPath>;

export function readColors() {
  const s = getComputedStyle(document.documentElement), g = (n: string) => new THREE.Color(s.getPropertyValue(n).trim() || "#000");
  const bg = g("--bg"), text = g("--text"), accent = g("--accent"), black = new THREE.Color("#000");
  const mix = (a: THREE.Color, b: THREE.Color, t: number) => a.clone().lerp(b, t);
  return {
    bg, text, accent, surface: mix(bg, text, 0.12), ground: mix(bg, text, 0.05), stone: mix(bg, text, 0.22), wall: mix(bg, text, 0.32),
    leaf: mix(accent, bg, 0.4), leaf2: mix(mix(accent, text, 0.2), bg, 0.55), trunk: mix(text, bg, 0.72), cloud: mix(bg, text, 0.22), sun: mix(accent, bg, 0.1), road: mix(bg, black, 0.45), pave: mix(bg, text, 0.28), sky: mix(bg, accent, 0.2),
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
