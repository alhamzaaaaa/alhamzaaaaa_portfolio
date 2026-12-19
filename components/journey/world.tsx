"use client";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { M, type Colors, type Path } from "./shared";

const rng = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

function Ribbon({ path, c }: { path: Path; c: Colors }) {
  const geo = useMemo(() => {
    const n = 150, w = 0.55, pos: number[] = [], idx: number[] = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, p = path.curve.getPoint(t), tg = path.curve.getTangent(t), nx = -tg.z, nz = tg.x;
      pos.push(p.x + nx * w, 0.012, p.z + nz * w, p.x - nx * w, 0.012, p.z - nz * w);
      if (i < n) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }, [path]);
  useEffect(() => () => geo.dispose(), [geo]);
  const dashes = useRef<THREE.InstancedMesh>(null);
  useEffect(() => {
    const m = dashes.current!, d = new THREE.Object3D(), COUNT = 70;
    for (let i = 0; i < COUNT; i++) { const t = (i + 0.5) / COUNT, tg = path.curve.getTangent(t); d.position.copy(path.curve.getPoint(t)).setY(0.03); d.rotation.set(0, Math.atan2(tg.x, tg.z), 0); d.updateMatrix(); m.setMatrixAt(i, d.matrix); }
    m.instanceMatrix.needsUpdate = true;
  }, [path]);
  return (
    <>
      <mesh geometry={geo}><meshStandardMaterial color={c.stone} roughness={0.95} side={THREE.DoubleSide} /></mesh>
      <instancedMesh ref={dashes} args={[undefined, undefined, 70]} frustumCulled={false}><boxGeometry args={[0.1, 0.02, 0.3]} />{M(c.accent, 0.5)}</instancedMesh>
    </>
  );
}

function Trees({ c }: { c: Colors }) {
  const trunk = useRef<THREE.InstancedMesh>(null), crown = useRef<THREE.InstancedMesh>(null), COUNT = 36;
  const data = useMemo(() => { const r = rng(11); return Array.from({ length: COUNT }, () => ({ x: (r() < 0.5 ? -1 : 1) * (3.6 + r() * 9), z: -38 + r() * 52, s: 0.75 + r() * 0.85, ry: r() * 6.28, k: r() })); }, []);
  useEffect(() => {
    const d = new THREE.Object3D(), col = new THREE.Color();
    data.forEach((t, i) => {
      d.rotation.y = t.ry; d.scale.setScalar(t.s); d.position.set(t.x, 0.25 * t.s, t.z); d.updateMatrix(); trunk.current!.setMatrixAt(i, d.matrix);
      d.position.set(t.x, 0.25 * t.s + 0.95 * t.s, t.z); d.updateMatrix(); crown.current!.setMatrixAt(i, d.matrix); crown.current!.setColorAt(i, col.copy(c.leaf).lerp(c.leaf2, t.k));
    });
    for (const m of [trunk.current!, crown.current!]) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
  }, [data, c]);
  return (
    <>
      <instancedMesh ref={trunk} args={[undefined, undefined, COUNT]} frustumCulled={false}><cylinderGeometry args={[0.07, 0.1, 0.5, 6]} />{M(c.trunk)}</instancedMesh>
      <instancedMesh ref={crown} args={[undefined, undefined, COUNT]} frustumCulled={false}><coneGeometry args={[0.52, 1.4, 7]} /><meshStandardMaterial roughness={0.85} flatShading /></instancedMesh>
    </>
  );
}

function Clouds({ c }: { c: Colors }) {
  const refs = useRef<(THREE.Group | null)[]>([]);
  const cfg = useMemo(() => { const r = rng(5); return Array.from({ length: 6 }, () => ({ x: r() * 50, y: 9 + r() * 5, z: -8 - r() * 30, s: 0.8 + r() * 0.9, v: 0.18 + r() * 0.25 })); }, []);
  useFrame(({ clock }) => cfg.forEach((k, i) => { const g = refs.current[i]; if (g) g.position.x = ((k.x + clock.elapsedTime * k.v) % 60) - 30; }));
  return <>{cfg.map((k, i) => (
    <group key={i} ref={(g) => { refs.current[i] = g; }} position={[0, k.y, k.z]} scale={k.s}>
      {[[0, 0, 1.3], [1.1, -0.1, 1], [-1.1, -0.15, 0.9]].map(([x, y, s], j) => <mesh key={j} position={[x, y, 0]} scale={s}><sphereGeometry args={[1, 14, 10]} /><meshStandardMaterial color={c.cloud} roughness={1} transparent opacity={0.85} /></mesh>)}
    </group>
  ))}</>;
}

function Fireflies({ c }: { c: Colors }) {
  const g = useRef<THREE.Group>(null);
  const pos = useMemo(() => { const r = rng(23), a = new Float32Array(80 * 3); for (let i = 0; i < 80; i++) { a[i * 3] = (r() - 0.5) * 18; a[i * 3 + 1] = 0.4 + r() * 3.2; a[i * 3 + 2] = -34 + r() * 42; } return a; }, []);
  useFrame(({ clock }) => { if (g.current) { g.current.rotation.y = Math.sin(clock.elapsedTime * 0.1) * 0.15; g.current.position.y = Math.sin(clock.elapsedTime * 0.6) * 0.15; } });
  return <group ref={g}><points frustumCulled={false}><bufferGeometry><bufferAttribute attach="attributes-position" args={[pos, 3]} /></bufferGeometry><pointsMaterial size={0.09} color={c.accent} transparent opacity={0.85} sizeAttenuation depthWrite={false} /></points></group>;
}

function Prop({ i, c }: { i: number; c: Colors }) {
  const wall = c.wall, dark = c.surface;
  switch (i) {
    case 0: return <group>{/* school */}<mesh position-y={0.3}><boxGeometry args={[1.2, 0.6, 0.8]} />{M(wall)}</mesh><mesh position-y={0.78} rotation-y={Math.PI / 4}><coneGeometry args={[0.95, 0.42, 4]} />{M(c.accent)}</mesh>{[-0.45, 0.45].map((x) => <mesh key={x} position={[x, 0.3, 0.45]}><cylinderGeometry args={[0.06, 0.06, 0.6, 10]} />{M(c.text, 0.4)}</mesh>)}<mesh position={[0, 0.2, 0.41]}><boxGeometry args={[0.28, 0.4, 0.02]} />{M(c.accent)}</mesh></group>;
    case 1: return <group>{/* desk setup */}<mesh position-y={0.4}><boxGeometry args={[1.2, 0.07, 0.6]} />{M(c.text, 0.5)}</mesh>{[-0.5, 0.5].map((x) => <mesh key={x} position={[x, 0.2, 0]}><boxGeometry args={[0.07, 0.4, 0.5]} />{M(dark)}</mesh>)}<mesh position={[0, 0.72, -0.12]}><boxGeometry args={[0.72, 0.46, 0.04]} />{M("#15181d", 0.3)}</mesh><mesh position={[0, 0.72, -0.095]}><planeGeometry args={[0.64, 0.38]} /><meshStandardMaterial color={c.accent} emissive={c.accent} emissiveIntensity={0.45} /></mesh><mesh position={[0.5, 0.52, 0.1]}><sphereGeometry args={[0.1, 12, 10]} />{M(c.leaf)}</mesh></group>;
    case 2: return <group>{/* office block */}<mesh position-y={0.62}><boxGeometry args={[0.8, 1.24, 0.7]} />{M(wall)}</mesh>{[0.25, 0.6, 0.95].flatMap((y) => [-0.2, 0.2].map((x) => <mesh key={`${x}${y}`} position={[x, y, 0.355]}><boxGeometry args={[0.2, 0.2, 0.02]} />{M(c.accent, 0.3)}</mesh>))}</group>;
    case 3: return <group>{/* cloud tower */}<mesh position-y={0.7}><boxGeometry args={[0.6, 1.4, 0.6]} />{M(wall)}</mesh>{[[-0.3, 1.55, 0.35], [0.1, 1.7, 0.42], [0.42, 1.5, 0.32]].map(([x, y, s], j) => <mesh key={j} position={[x, y, 0]}><sphereGeometry args={[s, 14, 10]} />{M("#f2f2f0", 0.9)}</mesh>)}<mesh position={[0, 0.3, 0.31]}><boxGeometry args={[0.2, 0.3, 0.02]} />{M(c.accent)}</mesh></group>;
    default: return <group>{/* library */}{[0, 1, 2].map((k) => <mesh key={k} position={[0, 0.07 + k * 0.14, 0]} rotation-y={k * 0.35}><boxGeometry args={[0.8 - k * 0.08, 0.13, 0.55]} />{M([c.accent, c.text, dark][k])}</mesh>)}<mesh position={[0, 0.62, 0]}><boxGeometry args={[0.5, 0.04, 0.5]} />{M("#16181d")}</mesh><mesh position={[0, 0.54, 0]}><cylinderGeometry args={[0.15, 0.17, 0.1, 14]} />{M("#16181d")}</mesh></group>;
  }
}

function Stop({ i, p, c, active, compact }: { i: number; p: THREE.Vector3; c: Colors; active: boolean; compact: boolean }) {
  const ring = useRef<THREE.Mesh>(null), flag = useRef<THREE.Mesh>(null), prop = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (ring.current) { const k = active ? 1 + Math.sin(t * 3) * 0.05 : 1; ring.current.scale.set(k, k, k); }
    if (flag.current) flag.current.rotation.y = Math.sin(t * 2 + i) * 0.3;
    if (prop.current) prop.current.position.y = active ? Math.sin(t * 2.2) * 0.04 : 0;
  });
  const side = p.x < 0 ? 1 : -1, off = compact ? 1.35 : 1.9;
  return (
    <group position={p}>
      <mesh position-y={0.07}><cylinderGeometry args={[1, 1.06, 0.14, 44]} />{M(c.surface, 0.8)}</mesh>
      <mesh ref={ring} position-y={0.15} rotation-x={-Math.PI / 2}><ringGeometry args={[0.76, 0.92, 44]} /><meshStandardMaterial color={c.accent} emissive={c.accent} emissiveIntensity={active ? 0.7 : 0.08} /></mesh>
      <group position={[-side * 0.95, 0, -0.5]}><mesh position-y={0.55}><cylinderGeometry args={[0.02, 0.02, 1.1, 6]} />{M(c.text, 0.4)}</mesh><mesh ref={flag} position={[0.17, 0.95, 0]}><planeGeometry args={[0.34, 0.22]} /><meshStandardMaterial color={c.accent} side={THREE.DoubleSide} /></mesh></group>
      <group ref={prop} position={[side * off, 0, -0.3]}><Prop i={i} c={c} /></group>
    </group>
  );
}

export function World({ c, path, stage }: { c: Colors; path: Path; stage: number }) {
  return (
    <>
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.01, -12]}><planeGeometry args={[160, 180]} />{M(c.ground, 1)}</mesh>
      {[-1, 1].map((s) => [0, 1, 2, 3].map((k) => (
        <mesh key={`${s}${k}`} position={[s * (17 + (k % 2) * 4), -1.2, -4 - k * 12]} scale={[9 + k, 3 + (k % 2) * 1.5, 9]}><sphereGeometry args={[1, 18, 12]} />{M(c.ground.clone().lerp(c.leaf, 0.35), 1)}</mesh>
      )))}
      <mesh position={[-9, 13, -66]}><circleGeometry args={[6.5, 48]} /><meshBasicMaterial color={c.sun} fog={false} transparent opacity={0.6} /></mesh>
      <mesh position={[-9, 13, -66.1]}><circleGeometry args={[11, 48]} /><meshBasicMaterial color={c.sun} fog={false} transparent opacity={0.16} /></mesh>
      <Ribbon path={path} c={c} /><Trees c={c} /><Clouds c={c} /><Fireflies c={c} />
      {path.stops.map((p, i) => <Stop key={i} i={i} p={p} c={c} active={i === stage} compact={path.compact} />)}
    </>
  );
}
