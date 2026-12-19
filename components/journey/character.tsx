"use client";
import { useRef } from "react";
import * as THREE from "three";
import { M, type Colors } from "./shared";

const SKIN = "#B07A58", SKIN_D = "#9B6648", HAIR = "#15110F";
// One look per career stage: gown, hoodie, intern tee, suit, cardigan.
const OUTFIT = [
  { top: "#1E2A4F", low: "#2c2f3a", shoe: "#1a1a1a" }, { top: "#6b7280", low: "#2b3040", shoe: "#e8e6df" },
  { top: "#e8e6df", low: "#34384a", shoe: "#2a2a2a" }, { top: "#23262d", low: "#1d2027", shoe: "#0f0f10" },
  { top: "#3b4a6b", low: "#2f3442", shoe: "#3a2a20" },
];

export function useRig() {
  return { root: useRef<THREE.Group>(null), body: useRef<THREE.Group>(null), head: useRef<THREE.Group>(null), legL: useRef<THREE.Group>(null), legR: useRef<THREE.Group>(null), armL: useRef<THREE.Group>(null), armR: useRef<THREE.Group>(null) };
}
export type Rig = ReturnType<typeof useRig>;

export function Character({ rig, stage, c, onTap }: { rig: Rig; stage: number; c: Colors; onTap: () => void }) {
  const o = OUTFIT[stage];
  return (
    <group ref={rig.root} onPointerDown={(e) => { e.stopPropagation(); onTap(); }} onPointerOver={() => (document.body.style.cursor = "pointer")} onPointerOut={() => (document.body.style.cursor = "")}>
      <mesh rotation-x={-Math.PI / 2} position-y={0.025}><circleGeometry args={[0.5, 28]} /><meshBasicMaterial color="#000" transparent opacity={0.22} depthWrite={false} /></mesh>
      <group ref={rig.body}>
        {([[rig.legL, -0.1], [rig.legR, 0.1]] as const).map(([r, x], i) => (
          <group key={i} ref={r} position={[x, 0.6, 0]}>
            <mesh position-y={-0.27}><capsuleGeometry args={[0.078, 0.4, 6, 12]} />{M(o.low)}</mesh>
            <mesh position={[0, -0.565, 0.05]}><boxGeometry args={[0.16, 0.09, 0.29]} />{M(o.shoe, 0.5)}</mesh>
          </group>
        ))}
        <mesh position-y={0.93} scale={stage === 3 ? [1.06, 1, 0.84] : stage === 0 ? [1.12, 1.08, 0.9] : [1, 1, 0.78]}><capsuleGeometry args={[0.2, 0.3, 8, 16]} />{M(o.top)}</mesh>
        <mesh position-y={1.22}><cylinderGeometry args={[0.055, 0.065, 0.1, 10]} />{M(SKIN)}</mesh>
        {/* arms: the right hand holds a prop at some stages */}
        {([[rig.armL, -0.28], [rig.armR, 0.28]] as const).map(([r, x], i) => (
          <group key={i} ref={r} position={[x, 1.16, 0]}>
            <mesh position-y={-0.22}><capsuleGeometry args={[0.058, 0.34, 6, 10]} />{M(o.top)}</mesh>
            <mesh position-y={-0.47}><sphereGeometry args={[0.066, 12, 10]} />{M(SKIN)}</mesh>
            {i === 1 && stage === 0 && <mesh position={[0, -0.47, 0.06]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.032, 0.032, 0.3, 10]} />{M("#efe3c4")}</mesh>}
            {i === 1 && stage === 3 && <mesh position={[0, -0.6, 0]}><boxGeometry args={[0.1, 0.24, 0.34]} />{M("#5b4636", 0.5)}</mesh>}
            {i === 0 && stage === 1 && <mesh position={[0, -0.5, 0.12]}><boxGeometry args={[0.24, 0.03, 0.34]} />{M("#c9ced6", 0.3)}</mesh>}
            {i === 0 && stage === 2 && <mesh position={[0, -0.5, 0.1]}><boxGeometry args={[0.2, 0.26, 0.04]} />{M(c.accent)}</mesh>}
            {i === 0 && stage === 4 && ["#d9534f", "#f0ad4e", "#5bc0de"].map((col, k) => <mesh key={col} position={[0, -0.5 + k * 0.05, 0.12]}><boxGeometry args={[0.22, 0.045, 0.3]} />{M(col)}</mesh>)}
          </group>
        ))}
        {stage === 1 && <mesh position={[0, 1.2, -0.08]} rotation-x={Math.PI / 2}><torusGeometry args={[0.12, 0.05, 8, 18]} />{M(o.top)}</mesh>}
        {stage === 2 && <><mesh position={[0, 1.0, 0.16]}><boxGeometry args={[0.03, 0.34, 0.012]} />{M(c.accent)}</mesh><mesh position={[0, 0.8, 0.165]}><boxGeometry args={[0.12, 0.16, 0.015]} />{M("#fff")}</mesh></>}
        {stage === 3 && <><mesh position={[0, 1.07, 0.155]}><boxGeometry args={[0.13, 0.3, 0.012]} />{M("#e9ecef")}</mesh><mesh position={[0, 0.98, 0.165]}><boxGeometry args={[0.055, 0.3, 0.012]} />{M("#0e0f12")}</mesh></>}
        {stage === 0 && <mesh position={[0, 1.02, 0.17]} rotation-z={0.5}><boxGeometry args={[0.05, 0.5, 0.012]} />{M(c.accent)}</mesh>}
        <group ref={rig.head} position={[0, 1.5, 0]}>
          <mesh scale={[0.95, 1.05, 1]}><sphereGeometry args={[0.19, 24, 18]} />{M(SKIN, 0.55)}</mesh>
          {[-1, 1].map((s) => <mesh key={s} position={[s * 0.185, -0.01, 0]}><sphereGeometry args={[0.04, 10, 8]} />{M(SKIN_D)}</mesh>)}
          <mesh position={[0, 0.045, -0.015]}><sphereGeometry args={[0.205, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.56]} />{M(HAIR, 0.8)}</mesh>
          <mesh position={[0, 0.02, -0.08]} scale={[1, 1, 0.8]}><sphereGeometry args={[0.2, 20, 14]} />{M(HAIR, 0.8)}</mesh>
          <mesh position={[0.02, 0.19, 0.09]} rotation={[-0.6, 0, 0.15]}><capsuleGeometry args={[0.07, 0.12, 6, 10]} />{M(HAIR, 0.8)}</mesh>
          <mesh position={[0, -0.1, 0.055]} scale={[1, 0.78, 0.85]}><sphereGeometry args={[0.15, 18, 14]} />{M("#1b1512", 0.9)}</mesh>
          <mesh position={[0, -0.075, 0.165]} rotation-z={Math.PI}><torusGeometry args={[0.045, 0.011, 6, 14, Math.PI]} />{M("#6b2f22")}</mesh>
          <mesh position={[0, -0.025, 0.19]}><sphereGeometry args={[0.03, 10, 8]} />{M(SKIN_D)}</mesh>
          {[-1, 1].map((s) => (
            <group key={s}>
              <mesh position={[s * 0.068, 0.03, 0.168]}><sphereGeometry args={[0.033, 10, 8]} />{M("#fff", 0.3)}</mesh>
              <mesh position={[s * 0.068, 0.03, 0.196]}><sphereGeometry args={[0.018, 8, 8]} />{M("#111", 0.2)}</mesh>
              <mesh position={[s * 0.068, 0.082, 0.18]} rotation-z={-s * 0.12}><boxGeometry args={[0.075, 0.016, 0.016]} />{M(HAIR)}</mesh>
            </group>
          ))}
          {stage === 0 && <group position={[0, 0.2, 0]}><mesh><cylinderGeometry args={[0.15, 0.17, 0.09, 16]} />{M("#16181d")}</mesh><mesh position-y={0.07}><boxGeometry args={[0.5, 0.025, 0.5]} />{M("#16181d")}</mesh><mesh position={[0.22, 0.0, 0.22]}><cylinderGeometry args={[0.008, 0.008, 0.2, 6]} />{M(c.accent)}</mesh></group>}
          {stage === 1 && <><mesh position={[0, 0.02, 0]}><torusGeometry args={[0.215, 0.02, 8, 24, Math.PI]} />{M("#222")}</mesh>{[-1, 1].map((s) => <mesh key={s} position={[s * 0.215, 0.02, 0]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.065, 0.065, 0.05, 14]} />{M(c.accent, 0.4)}</mesh>)}</>}
          {stage === 4 && <>{[-1, 1].map((s) => <mesh key={s} position={[s * 0.068, 0.03, 0.2]}><torusGeometry args={[0.052, 0.008, 8, 18]} />{M("#111", 0.3)}</mesh>)}<mesh position={[0, 0.035, 0.205]}><boxGeometry args={[0.04, 0.008, 0.008]} />{M("#111")}</mesh></>}
        </group>
      </group>
    </group>
  );
}
