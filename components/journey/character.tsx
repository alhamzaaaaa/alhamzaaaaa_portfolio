"use client";
import { useRef } from "react";
import * as THREE from "three";
import { M } from "./shared";

// One consistent modern casual-professional look for the whole journey: light skin, trimmed beard, textured side-swept hair,
// open-collar oxford shirt, unstructured navy blazer, charcoal chinos and white sneakers.
const SKIN = "#EBC9A8", SKIN_D = "#D8AE88", HAIR = "#2A2019", BEARD = "#33281F", SHIRT = "#DCE6F2", BLAZER = "#222C46", PANTS = "#3A3F4B", SOLE = "#F3F1EC";

export function useRig() {
  return { root: useRef<THREE.Group>(null), body: useRef<THREE.Group>(null), head: useRef<THREE.Group>(null), legL: useRef<THREE.Group>(null), legR: useRef<THREE.Group>(null), armL: useRef<THREE.Group>(null), armR: useRef<THREE.Group>(null) };
}
export type Rig = ReturnType<typeof useRig>;

export function Character({ rig, onTap }: { rig: Rig; onTap: () => void }) {
  return (
    <group ref={rig.root} onPointerDown={(e) => { e.stopPropagation(); onTap(); }} onPointerOver={() => (document.body.style.cursor = "pointer")} onPointerOut={() => (document.body.style.cursor = "")}>
      <mesh rotation-x={-Math.PI / 2} position-y={0.03}><circleGeometry args={[0.5, 28]} /><meshBasicMaterial color="#000" transparent opacity={0.25} depthWrite={false} /></mesh>
      <group ref={rig.body}>
        {([[rig.legL, -0.095], [rig.legR, 0.095]] as const).map(([r, x], i) => (
          <group key={i} ref={r} position={[x, 0.62, 0]}>
            <mesh position-y={-0.28}><capsuleGeometry args={[0.075, 0.42, 6, 12]} />{M(PANTS)}</mesh>
            <mesh position={[0, -0.575, 0.045]}><boxGeometry args={[0.15, 0.08, 0.28]} />{M("#FFFFFF", 0.5)}</mesh>
            <mesh position={[0, -0.615, 0.045]}><boxGeometry args={[0.155, 0.025, 0.285]} />{M(SOLE, 0.7)}</mesh>
          </group>
        ))}
        {/* shirt, then blazer worn open over it */}
        <mesh position-y={0.95} scale={[1, 1, 0.76]}><capsuleGeometry args={[0.185, 0.32, 8, 16]} />{M(SHIRT)}</mesh>
        <mesh position={[0, 0.95, -0.005]} scale={[1.09, 1, 0.84]}><capsuleGeometry args={[0.185, 0.3, 8, 16]} />{M(BLAZER)}</mesh>
        <mesh position={[0, 1.02, 0.155]}><boxGeometry args={[0.15, 0.3, 0.02]} />{M(SHIRT)}</mesh>
        {[-1, 1].map((s) => <mesh key={s} position={[s * 0.1, 1.04, 0.16]} rotation-z={-s * 0.2}><boxGeometry args={[0.05, 0.3, 0.018]} />{M(BLAZER)}</mesh>)}
        <mesh position-y={1.23}><cylinderGeometry args={[0.052, 0.062, 0.1, 12]} />{M(SKIN)}</mesh>
        <mesh position={[0, 1.265, 0.02]}><torusGeometry args={[0.07, 0.022, 8, 16]} />{M(SHIRT)}</mesh>
        {([[rig.armL, -0.265], [rig.armR, 0.265]] as const).map(([r, x], i) => (
          <group key={i} ref={r} position={[x, 1.17, 0]}>
            <mesh position-y={-0.21}><capsuleGeometry args={[0.052, 0.34, 6, 10]} />{M(BLAZER)}</mesh>
            <mesh position-y={-0.455}><sphereGeometry args={[0.058, 12, 10]} />{M(SKIN)}</mesh>
          </group>
        ))}
        <group ref={rig.head} position={[0, 1.5, 0]}>
          <mesh scale={[0.9, 1.06, 0.98]}><sphereGeometry args={[0.185, 28, 22]} />{M(SKIN, 0.55)}</mesh>
          {[-1, 1].map((s) => <mesh key={s} position={[s * 0.168, -0.005, 0]} scale={[0.6, 1, 0.8]}><sphereGeometry args={[0.04, 10, 8]} />{M(SKIN_D)}</mesh>)}
          {/* hair: short tapered sides, textured volume on top swept to one side */}
          <mesh position={[0, 0.035, -0.012]}><sphereGeometry args={[0.2, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.52]} />{M(HAIR, 0.85)}</mesh>
          <mesh position={[0, 0.02, -0.07]} scale={[1, 1, 0.8]}><sphereGeometry args={[0.195, 20, 14]} />{M(HAIR, 0.85)}</mesh>
          <mesh position={[0.035, 0.175, 0.06]} rotation={[-0.35, 0, 0.25]} scale={[1.5, 0.75, 1]}><capsuleGeometry args={[0.06, 0.14, 6, 10]} />{M(HAIR, 0.85)}</mesh>
          <mesh position={[-0.05, 0.165, 0.02]} rotation={[-0.2, 0, 0.5]} scale={[1.3, 0.7, 1]}><capsuleGeometry args={[0.055, 0.12, 6, 10]} />{M(HAIR, 0.85)}</mesh>
          {/* naturally trimmed beard: a close shell over the jaw and chin, plus a short moustache */}
          <mesh position={[0, -0.005, 0.004]} scale={[0.93, 1.07, 1.0]}><sphereGeometry args={[0.1875, 28, 18, 0, Math.PI * 2, Math.PI * 0.6, Math.PI * 0.4]} />{M(BEARD, 0.95)}</mesh>
          <mesh position={[0, -0.062, 0.168]} scale={[1, 0.45, 0.5]}><sphereGeometry args={[0.058, 14, 10]} />{M(BEARD, 0.95)}</mesh>
          <mesh position={[0, -0.095, 0.172]} scale={[1, 0.5, 0.4]}><sphereGeometry args={[0.04, 12, 8]} />{M("#B9786C", 0.6)}</mesh>
          <mesh position={[0, -0.01, 0.185]} scale={[0.85, 1.2, 1]}><sphereGeometry args={[0.028, 12, 10]} />{M(SKIN_D)}</mesh>
          {[-1, 1].map((s) => (
            <group key={s}>
              <mesh position={[s * 0.066, 0.035, 0.168]} scale={[1.15, 0.8, 0.6]}><sphereGeometry args={[0.027, 12, 10]} />{M("#FFFFFF", 0.3)}</mesh>
              <mesh position={[s * 0.066, 0.035, 0.18]}><sphereGeometry args={[0.0165, 10, 10]} />{M("#4A2E1C", 0.25)}</mesh>
              <mesh position={[s * 0.066, 0.035, 0.1875]}><sphereGeometry args={[0.008, 8, 8]} />{M("#0b0b0b", 0.2)}</mesh>
              <mesh position={[s * 0.066, 0.085, 0.172]} rotation-z={-s * 0.1}><boxGeometry args={[0.07, 0.014, 0.014]} />{M(HAIR)}</mesh>
            </group>
          ))}
        </group>
      </group>
    </group>
  );
}
