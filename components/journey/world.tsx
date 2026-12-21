"use client";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { M, STOP_Z, type Colors, type Path } from "./shared";

export type Env = { dusk: number; windows: THREE.MeshStandardMaterial[]; lamps: THREE.MeshStandardMaterial[] };
const rng = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const lerpC = (a: THREE.Color, b: THREE.Color, t: number) => a.clone().lerp(b, t);

function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d")!);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
// Window grid: one texture for the wall (dark panes) and one for the lit panes, so windows can glow as evening comes.
function useWindowTextures() {
  const tex = useMemo(() => {
    const r = rng(3), lit: boolean[] = Array.from({ length: 4 * 8 }, () => r() < 0.4);
    const pane = (g: CanvasRenderingContext2D, i: number, fill: string) => { g.fillStyle = fill; g.fillRect((i % 4) * 32 + 5, Math.floor(i / 4) * 32 + 6, 22, 20); };
    const map = canvasTex(128, 256, (g) => { g.fillStyle = "#fff"; g.fillRect(0, 0, 128, 256); lit.forEach((_, i) => pane(g, i, "#3a4558")); });
    const emi = canvasTex(128, 256, (g) => { g.fillStyle = "#000"; g.fillRect(0, 0, 128, 256); lit.forEach((on, i) => on && pane(g, i, "#fff")); });
    for (const t of [map, emi]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
    return { map, emi };
  }, []);
  useEffect(() => () => { tex.map.dispose(); tex.emi.dispose(); }, [tex]);
  return tex;
}
type Tex = ReturnType<typeof useWindowTextures>;

function Tower({ pos, size, color, env, tex, seed = 1, glass = false }: { pos: [number, number, number]; size: [number, number, number]; color: THREE.Color; env: Env; tex: Tex; seed?: number; glass?: boolean }) {
  const mat = useMemo(() => {
    const map = tex.map.clone(), emi = tex.emi.clone(), r = rng(seed * 97 + 5), ox = Math.floor(r() * 4) / 4, oy = r();
    for (const t of [map, emi]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(Math.max(size[0], size[2]) / 5.6, size[1] / 16); t.offset.set(ox, oy); t.needsUpdate = true; }
    const m = new THREE.MeshStandardMaterial({ color, map, emissive: new THREE.Color("#ffd49a"), emissiveMap: emi, emissiveIntensity: 0.15, roughness: glass ? 0.25 : 0.8, metalness: glass ? 0.45 : 0 });
    env.windows.push(m); return m;
  }, [tex, size, color, env, seed, glass]);
  useEffect(() => () => { env.windows.splice(env.windows.indexOf(mat), 1); mat.map?.dispose(); mat.emissiveMap?.dispose(); mat.dispose(); }, [mat, env]);
  return <mesh position={[pos[0], size[1] / 2, pos[2]]} material={mat}><boxGeometry args={size} /></mesh>;
}

function Sign({ text, sub, c, w = 3.4, position, rotationY = -Math.PI / 2 }: { text: string; sub: string; c: Colors; w?: number; position: [number, number, number]; rotationY?: number }) {
  const tex = useMemo(() => canvasTex(640, 160, (g) => {
    g.fillStyle = "#0d1320"; g.fillRect(0, 0, 640, 160); g.strokeStyle = c.accent.getStyle(); g.lineWidth = 6; g.strokeRect(8, 8, 624, 144);
    g.textAlign = "center"; g.fillStyle = "#ffffff"; g.font = "600 52px Georgia, 'Times New Roman', serif"; g.fillText(text, 320, 82, 580);
    g.fillStyle = c.accent.clone().lerp(new THREE.Color("#fff"), 0.35).getStyle(); g.font = "400 30px system-ui, sans-serif"; g.fillText(sub, 320, 128, 580);
  }), [text, sub, c]);
  useEffect(() => () => tex.dispose(), [tex]);
  return <mesh position={position} rotation-y={rotationY}><planeGeometry args={[w, w / 4]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>;
}

// Five landmarks, one per career stage, each with its own identity. Local origin = the stop; the street is toward -x.
function Landmark({ i, c, env, tex }: { i: number; c: Colors; env: Env; tex: Tex }) {
  const brick = lerpC(c.wall, c.accent, 0.3), glass = lerpC(c.wall, c.accent, 0.12), concrete = lerpC(c.bg, c.text, 0.42);
  switch (i) {
    case 0: return ( // university campus: brick halls, clock tower, lawn
      <group position={[8.4, 0, 0]}>
        <Tower pos={[0, 0, 0]} size={[5, 3, 6]} color={brick} env={env} tex={tex} seed={11} />
        <Tower pos={[0.4, 0, -3.8]} size={[4, 2.2, 2.4]} color={brick} env={env} tex={tex} seed={12} />
        <Tower pos={[0.4, 0, 3.8]} size={[4, 2.2, 2.4]} color={brick} env={env} tex={tex} seed={13} />
        <mesh position={[0, 4.2, 0]}><boxGeometry args={[1.1, 2.4, 1.1]} />{M(brick)}</mesh>
        <mesh position={[0, 5.9, 0]} rotation-y={Math.PI / 4}><coneGeometry args={[0.95, 1, 4]} />{M(c.accent)}</mesh>
        <mesh position={[-0.58, 4.4, 0]} rotation-y={-Math.PI / 2}><circleGeometry args={[0.35, 24]} /><meshBasicMaterial color="#fff6dd" toneMapped={false} /></mesh>
        {[-1.4, -0.5, 0.5, 1.4].map((z) => <mesh key={z} position={[-2.65, 1.3, z]}><cylinderGeometry args={[0.1, 0.1, 2.6, 10]} />{M(concrete)}</mesh>)}
        <mesh position={[-4.1, 0.02, 0]} rotation-x={-Math.PI / 2}><planeGeometry args={[2.4, 9]} />{M(c.leaf, 1)}</mesh>
        <Sign text="INTEGRAL UNIVERSITY" sub="BCA · 2023 – 2026" c={c} position={[-2.55, 3.4, 0]} />
      </group>);
    case 1: return ( // freelance studio: low glass-fronted unit with an awning and a few tables
      <group position={[7.2, 0, 0]}>
        <Tower pos={[0, 0, 0]} size={[4, 2.6, 5]} color={concrete} env={env} tex={tex} seed={21} />
        <mesh position={[-2.02, 0.9, 0]}><planeGeometry args={[4, 1.5]} /><meshStandardMaterial color="#ffe2b0" emissive="#ffcf8a" emissiveIntensity={0.55} side={THREE.DoubleSide} /></mesh>
        <mesh position={[-2.5, 1.75, 0]}><boxGeometry args={[1.2, 0.1, 4.6]} />{M(c.accent)}</mesh>
        {[-1.4, 0, 1.4].map((z) => <group key={z} position={[-3.4, 0, z]}><mesh position-y={0.55}><cylinderGeometry args={[0.28, 0.28, 0.05, 16]} />{M(c.text, 0.5)}</mesh><mesh position-y={0.27}><cylinderGeometry args={[0.035, 0.035, 0.54, 8]} />{M(c.text, 0.5)}</mesh></group>)}
        <Sign text="SELF-EMPLOYED" sub="Feb 2024 – Jun 2026" c={c} w={3} position={[-2.06, 2.35, 0]} />
        <mesh position={[-3.9, 0.35, -2.7]}><sphereGeometry args={[0.35, 12, 10]} />{M(c.leaf)}</mesh>
      </group>);
    case 2: return ( // mid-rise office with a banded facade
      <group position={[8, 0, 0]}>
        <Tower pos={[0, 0, 0]} size={[4.4, 6, 5]} color={lerpC(c.wall, c.text, 0.15)} env={env} tex={tex} seed={31} />
        {[1.5, 3, 4.5].map((y) => <mesh key={y} position={[-2.22, y, 0]}><boxGeometry args={[0.08, 0.08, 5.1]} />{M(c.accent, 0.4)}</mesh>)}
        <mesh position={[-2.4, 0.9, 0]}><boxGeometry args={[0.9, 0.08, 2.2]} />{M(c.accent)}</mesh>
        <Sign text="NASHEEDIO" sub="Mar 2025 – Aug 2025" c={c} position={[-2.25, 4.4, 0]} />
      </group>);
    case 3: return ( // glass tower
      <group position={[8.4, 0, 0]}>
        <Tower pos={[0, 0, 0]} size={[3.8, 12, 4.4]} color={glass} env={env} tex={tex} seed={41} glass />
        <Tower pos={[-0.2, 0, 0]} size={[4.4, 2, 5]} color={concrete} env={env} tex={tex} seed={42} />
        {[[-0.5, 12.4, 0.4], [0.2, 12.7, 0.5], [0.8, 12.35, 0.38]].map(([x, y, s], j) => <mesh key={j} position={[x, y, 0]}><sphereGeometry args={[s, 14, 10]} />{M("#f2f2f0", 0.9)}</mesh>)}
        <mesh position={[0, 13.4, 0]}><cylinderGeometry args={[0.02, 0.04, 2.2, 6]} />{M(c.text, 0.4)}</mesh>
        <Sign text="CLOUDFORT TECHNOLOGIES" sub="Sept 2025 – Present" c={c} w={3.6} position={[-1.95, 4.6, 0]} />
      </group>);
    default: return ( // university tower again, for the MCA
      <group position={[8.2, 0, 0]}>
        <Tower pos={[0, 0, 0]} size={[4.2, 7, 4.8]} color={brick} env={env} tex={tex} seed={51} />
        <mesh position={[-2.2, 0.95, 0]}><boxGeometry args={[0.5, 0.1, 2.6]} />{M(c.accent)}</mesh>
        <mesh position={[-2.12, 5.2, 0]} rotation-y={-Math.PI / 2}><circleGeometry args={[0.4, 24]} /><meshBasicMaterial color="#fff6dd" toneMapped={false} /></mesh>
        <Sign text="INTEGRAL UNIVERSITY" sub="MCA · 2026 – Present" c={c} position={[-2.15, 4.6, 0]} />
        <mesh position={[-3.6, 0.02, 0]} rotation-x={-Math.PI / 2}><planeGeometry args={[2.2, 8]} />{M(c.leaf, 1)}</mesh>
      </group>);
  }
}

function Backdrop({ c, env, tex, compact }: { c: Colors; env: Env; tex: Tex; compact: boolean }) {
  const list = useMemo(() => {
    const r = rng(77), out: { pos: [number, number, number]; size: [number, number, number]; color: THREE.Color; seed: number }[] = [];
    for (let z = 8; z > -52; z -= compact ? 8 : 5.6) { // left side of the street
      const h = 3 + r() * 9, w = 3.4 + r() * 2.4; out.push({ pos: [-9.2 - w / 2 - r() * 2, 0, z], size: [w, h, 4 + r() * 1.4], color: lerpC(c.wall, c.text, r() * 0.25), seed: out.length + 100 });
    }
    for (let z = 6; z > -52; z -= compact ? 11 : 7.5) { // tall blocks behind the landmarks on the right
      const h = 6 + r() * 13, w = 4 + r() * 2.5; out.push({ pos: [17 + r() * 4, 0, z], size: [w, h, 5 + r()], color: lerpC(c.wall, c.accent, r() * 0.25), seed: out.length + 100 });
    }
    return out;
  }, [c, compact]);
  return <>{list.map((b, i) => <Tower key={i} pos={b.pos} size={b.size} color={b.color} env={env} tex={tex} seed={b.seed} />)}</>;
}

function Road({ c }: { c: Colors }) {
  const dashes = useRef<THREE.InstancedMesh>(null), stripes = useRef<THREE.InstancedMesh>(null), COUNT = 44, CROSS = [-4.5, -13.5, -22.5, -31.5];
  useEffect(() => {
    const d = new THREE.Object3D();
    for (let i = 0; i < COUNT; i++) { d.position.set(0, 0.012, 6 - i * 1.4); d.updateMatrix(); dashes.current!.setMatrixAt(i, d.matrix); }
    CROSS.forEach((z, k) => { for (let j = 0; j < 8; j++) { d.position.set(-1.5 + j * 0.43, 0.014, z); d.updateMatrix(); stripes.current!.setMatrixAt(k * 8 + j, d.matrix); } });
    dashes.current!.instanceMatrix.needsUpdate = stripes.current!.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, -22]}><planeGeometry args={[3.6, 140]} />{M(c.road, 0.95)}</mesh>
      {[-1, 1].map((s) => <mesh key={s} position={[s * 2.65, 0.06, -22]}><boxGeometry args={[1.7, 0.12, 140]} />{M(c.pave, 0.9)}</mesh>)}
      {[-1, 1].map((s) => <mesh key={s} position={[s * 1.82, 0.07, -22]}><boxGeometry args={[0.08, 0.14, 140]} />{M(lerpC(c.pave, c.text, 0.3), 0.7)}</mesh>)}
      <instancedMesh ref={dashes} args={[undefined, undefined, COUNT]} frustumCulled={false}><boxGeometry args={[0.1, 0.01, 0.7]} />{M("#e8e4d6", 0.8)}</instancedMesh>
      <instancedMesh ref={stripes} args={[undefined, undefined, CROSS.length * 8]} frustumCulled={false}><boxGeometry args={[0.26, 0.01, 1.1]} />{M("#e8e4d6", 0.8)}</instancedMesh>
    </>
  );
}

function Lights({ c, env }: { c: Colors; env: Env }) {
  const poles = useRef<THREE.InstancedMesh>(null), heads = useRef<THREE.InstancedMesh>(null);
  const zs = useMemo(() => Array.from({ length: 9 }, (_, i) => 3 - i * 6), []), N = zs.length * 2;
  const headMat = useMemo(() => { const m = new THREE.MeshStandardMaterial({ color: "#fff2cf", emissive: new THREE.Color("#ffd58a"), emissiveIntensity: 0.2 }); env.lamps.push(m); return m; }, [env]);
  useEffect(() => () => { env.lamps.splice(env.lamps.indexOf(headMat), 1); headMat.dispose(); }, [env, headMat]);
  useEffect(() => {
    const d = new THREE.Object3D(); let k = 0;
    for (const s of [-1, 1]) for (const z of zs) { d.position.set(s * 3.4, 1.4, z); d.updateMatrix(); poles.current!.setMatrixAt(k, d.matrix); d.position.set(s * 3.4 - s * 0.35, 2.85, z); d.updateMatrix(); heads.current!.setMatrixAt(k, d.matrix); k++; }
    poles.current!.instanceMatrix.needsUpdate = heads.current!.instanceMatrix.needsUpdate = true;
  }, [zs]);
  return (
    <>
      <instancedMesh ref={poles} args={[undefined, undefined, N]} frustumCulled={false}><cylinderGeometry args={[0.04, 0.05, 2.8, 8]} />{M(lerpC(c.bg, c.text, 0.5), 0.5)}</instancedMesh>
      <instancedMesh ref={heads} args={[undefined, undefined, N]} frustumCulled={false} material={headMat}><boxGeometry args={[0.5, 0.07, 0.16]} /></instancedMesh>
    </>
  );
}

function TrafficLight({ z, offset }: { z: number; offset: number }) {
  const mats = useMemo(() => ["#ff3b30", "#ffcc00", "#34c759"].map((col) => new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.05 })), []);
  useEffect(() => () => mats.forEach((m) => m.dispose()), [mats]);
  useFrame(({ clock }) => { const p = (clock.elapsedTime + offset) % 12, st = p < 6 ? 2 : p < 7.4 ? 1 : 0; mats.forEach((m, i) => (m.emissiveIntensity = i === st ? 1.8 : 0.05)); });
  return (
    <group position={[3.3, 0, z]}>
      <mesh position-y={1.2}><cylinderGeometry args={[0.04, 0.045, 2.4, 8]} />{M("#2b2f38", 0.5)}</mesh>
      <mesh position={[-0.12, 2.25, 0]}><boxGeometry args={[0.2, 0.6, 0.2]} />{M("#15181f", 0.5)}</mesh>
      {mats.map((m, i) => <mesh key={i} position={[-0.23, 2.45 - i * 0.2, 0]} material={m}><sphereGeometry args={[0.075, 12, 10]} /></mesh>)}
    </group>
  );
}

const CAR_COLORS = ["#c8ccd4", "#2b3a55", "#9b2d2d", "#e6e2d4", "#3a4a3c", "#1d1f24", "#c9a24a"];
function Car({ dir, z0, speed, color, lane }: { dir: 1 | -1; z0: number; speed: number; color: string; lane: number }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock }) => { if (g.current) { const span = 90, p = (((z0 - dir * speed * clock.elapsedTime) % span) + span) % span; g.current.position.z = 24 - p; } });
  return (
    <group ref={g} position={[lane, 0, z0]} rotation-y={dir === -1 ? Math.PI : 0}>
      <mesh position-y={0.27}><boxGeometry args={[0.82, 0.3, 1.9]} />{M(color, 0.4)}</mesh>
      <mesh position={[0, 0.5, -0.05]}><boxGeometry args={[0.72, 0.26, 1.0]} />{M(color, 0.35)}</mesh>
      <mesh position={[0, 0.5, -0.05]}><boxGeometry args={[0.74, 0.18, 0.92]} /><meshStandardMaterial color="#0c1018" roughness={0.2} metalness={0.4} /></mesh>
      {[[-0.4, 0.62], [0.4, 0.62], [-0.4, -0.62], [0.4, -0.62]].map(([x, z], i) => <mesh key={i} position={[x, 0.14, z]} rotation-z={Math.PI / 2}><cylinderGeometry args={[0.14, 0.14, 0.1, 12]} />{M("#111", 0.8)}</mesh>)}
      {[-0.28, 0.28].map((x) => <mesh key={x} position={[x, 0.3, 0.96]}><boxGeometry args={[0.18, 0.08, 0.03]} /><meshStandardMaterial color="#fff6dd" emissive="#fff0c0" emissiveIntensity={1.4} /></mesh>)}
      {[-0.28, 0.28].map((x) => <mesh key={x} position={[x, 0.3, -0.96]}><boxGeometry args={[0.18, 0.07, 0.03]} /><meshStandardMaterial color="#ff3b30" emissive="#ff2a20" emissiveIntensity={1.1} /></mesh>)}
    </group>
  );
}

const PED_COLORS = ["#c0504d", "#4f81bd", "#9bbb59", "#8064a2", "#f79646", "#d0d3da"];
function Pedestrian({ x, z0, speed, dir, color }: { x: number; z0: number; speed: number; dir: 1 | -1; color: string }) {
  const g = useRef<THREE.Group>(null), l = useRef<THREE.Mesh>(null), r = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, span = 70, p = (((z0 - dir * speed * t) % span) + span) % span;
    if (g.current) g.current.position.z = 22 - p;
    const sw = Math.sin(t * speed * 5) * 0.5; if (l.current) l.current.rotation.x = sw; if (r.current) r.current.rotation.x = -sw;
  });
  return (
    <group ref={g} position={[x, 0, z0]} rotation-y={dir === 1 ? 0 : Math.PI}>
      {[[l, -0.06], [r, 0.06]].map(([ref, px], i) => <mesh key={i} ref={ref as React.RefObject<THREE.Mesh>} position={[px as number, 0.3, 0]}><capsuleGeometry args={[0.045, 0.45, 4, 8]} />{M("#2c303a")}</mesh>)}
      <mesh position-y={0.88}><capsuleGeometry args={[0.12, 0.36, 6, 10]} />{M(color)}</mesh>
      <mesh position-y={1.3}><sphereGeometry args={[0.11, 14, 12]} />{M("#d9ae88")}</mesh>
      <mesh position={[0, 1.34, -0.01]}><sphereGeometry args={[0.115, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55]} />{M("#2a2019")}</mesh>
    </group>
  );
}

function Trees({ c }: { c: Colors }) {
  const trunk = useRef<THREE.InstancedMesh>(null), crown = useRef<THREE.InstancedMesh>(null);
  const data = useMemo(() => { const r = rng(9), out: { x: number; z: number; s: number; k: number }[] = []; for (let z = 4; z > -46; z -= 3.6) { out.push({ x: -4.3, z, s: 0.8 + r() * 0.4, k: r() }); if (STOP_Z.every((sz) => Math.abs(z - sz) > 3.6)) out.push({ x: 4.2, z, s: 0.8 + r() * 0.4, k: r() }); } return out; }, []);
  useEffect(() => {
    const d = new THREE.Object3D(), col = new THREE.Color();
    data.forEach((t, i) => { d.scale.setScalar(t.s); d.position.set(t.x, 0.6 * t.s, t.z); d.updateMatrix(); trunk.current!.setMatrixAt(i, d.matrix); d.position.set(t.x, 1.55 * t.s, t.z); d.updateMatrix(); crown.current!.setMatrixAt(i, d.matrix); crown.current!.setColorAt(i, col.copy(c.leaf).lerp(c.leaf2, t.k)); });
    for (const m of [trunk.current!, crown.current!]) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
  }, [data, c]);
  return (
    <>
      <instancedMesh ref={trunk} args={[undefined, undefined, data.length]} frustumCulled={false}><cylinderGeometry args={[0.06, 0.08, 1.2, 6]} />{M(c.trunk)}</instancedMesh>
      <instancedMesh ref={crown} args={[undefined, undefined, data.length]} frustumCulled={false}><icosahedronGeometry args={[0.6, 1]} /><meshStandardMaterial roughness={0.9} flatShading /></instancedMesh>
    </>
  );
}

function Clouds({ c }: { c: Colors }) {
  const refs = useRef<(THREE.Group | null)[]>([]);
  const cfg = useMemo(() => { const r = rng(5); return Array.from({ length: 7 }, () => ({ x: r() * 70, y: 16 + r() * 8, z: -10 - r() * 50, s: 1 + r() * 1.2, v: 0.15 + r() * 0.2 })); }, []);
  useFrame(({ clock }) => cfg.forEach((k, i) => { const g = refs.current[i]; if (g) g.position.x = ((k.x + clock.elapsedTime * k.v) % 90) - 45; }));
  return <>{cfg.map((k, i) => (
    <group key={i} ref={(g) => { refs.current[i] = g; }} position={[0, k.y, k.z]} scale={k.s}>
      {[[0, 0, 1.3], [1.2, -0.1, 1], [-1.2, -0.15, 0.9]].map(([x, y, s], j) => <mesh key={j} position={[x, y, 0]} scale={s}><sphereGeometry args={[1, 14, 10]} /><meshStandardMaterial color={c.cloud} roughness={1} transparent opacity={0.82} /></mesh>)}
    </group>
  ))}</>;
}

// Sky gradient and two skyline silhouettes that drift at different rates against the camera for depth.
function Backdrops({ c, env }: { c: Colors; env: Env }) {
  const camera = useThree((s) => s.camera);
  const sky = useRef<THREE.Mesh>(null), far = useRef<THREE.Mesh>(null), near = useRef<THREE.Mesh>(null), sun = useRef<THREE.Group>(null);
  const skyTex = useMemo(() => canvasTex(4, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, c.bg.getStyle()); gr.addColorStop(0.55, c.bg.getStyle()); gr.addColorStop(1, c.sky.getStyle()); g.fillStyle = gr; g.fillRect(0, 0, 4, 256); }), [c]);
  const skyline = (seed: number, tone: number, lit: number) => canvasTex(1024, 256, (g) => {
    const r = rng(seed); g.clearRect(0, 0, 1024, 256); let x = 0;
    while (x < 1024) { const w = 30 + r() * 60, h = 40 + r() * 150; g.fillStyle = lerpC(c.bg, c.text, tone).getStyle(); g.fillRect(x, 256 - h, w, h); g.fillStyle = "#ffd9a0"; for (let k = 0; k < h / 14; k++) if (r() < lit) g.fillRect(x + 6 + r() * (w - 14), 256 - h + 6 + k * 14, 4, 5); x += w + 4; }
  });
  const farTex = useMemo(() => skyline(4, 0.1, 0.12), [c]), nearTex = useMemo(() => skyline(8, 0.17, 0.18), [c]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { skyTex.dispose(); farTex.dispose(); nearTex.dispose(); }, [skyTex, farTex, nearTex]);
  useFrame(() => {
    const z = camera.position.z;
    if (sky.current) sky.current.position.set(camera.position.x, 30, z - 120);
    if (far.current) far.current.position.set(camera.position.x * 0.92, 18, z - 110);
    if (near.current) near.current.position.set(camera.position.x * 0.8, 13, z - 80);
    if (sun.current) { sun.current.position.set(-24, 24 - env.dusk * 13, z - 118); }
  });
  const sunCol = useMemo(() => lerpC(c.sun, new THREE.Color("#ff9a5c"), 0.0), [c]);
  return (
    <>
      <mesh ref={sky} renderOrder={-3}><planeGeometry args={[520, 240]} /><meshBasicMaterial map={skyTex} fog={false} depthWrite={false} /></mesh>
      <group ref={sun}><mesh><circleGeometry args={[7, 48]} /><meshBasicMaterial color={sunCol} fog={false} transparent opacity={0.65} depthWrite={false} /></mesh><mesh position-z={-0.1}><circleGeometry args={[13, 48]} /><meshBasicMaterial color={sunCol} fog={false} transparent opacity={0.16} depthWrite={false} /></mesh></group>
      <mesh ref={far} renderOrder={-2}><planeGeometry args={[320, 80]} /><meshBasicMaterial map={farTex} transparent fog={false} depthWrite={false} /></mesh>
      <mesh ref={near} renderOrder={-1}><planeGeometry args={[220, 55]} /><meshBasicMaterial map={nearTex} transparent fog={false} depthWrite={false} /></mesh>
    </>
  );
}

export function World({ c, path, env }: { c: Colors; path: Path; stage: number; env: Env }) {
  const tex = useWindowTextures(), compact = path.compact;
  useFrame(() => { // evening comes on over the journey: windows and street lamps brighten
    const w = 0.12 + env.dusk * 1.25, l = 0.25 + env.dusk * 2.2;
    env.windows.forEach((m) => (m.emissiveIntensity = w)); env.lamps.forEach((m) => (m.emissiveIntensity = l));
  });
  const cars = useMemo(() => { const r = rng(31), n = compact ? 5 : 8; return Array.from({ length: n }, (_, i) => ({ dir: (i % 2 ? 1 : -1) as 1 | -1, z0: r() * 90, speed: 2.4 + r() * 2.2, color: CAR_COLORS[i % CAR_COLORS.length] })); }, [compact]);
  const peds = useMemo(() => { const r = rng(61), n = compact ? 3 : 6; return Array.from({ length: n }, (_, i) => ({ x: i % 2 ? -2.9 : 3.15, z0: r() * 70, speed: 0.5 + r() * 0.3, dir: (i % 3 === 0 ? 1 : -1) as 1 | -1, color: PED_COLORS[i % PED_COLORS.length] })); }, [compact]);
  return (
    <>
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.02, -22]}><planeGeometry args={[400, 220]} />{M(c.ground, 1)}</mesh>
      <Backdrops c={c} env={env} />
      <Road c={c} /><Lights c={c} env={env} /><Trees c={c} /><Clouds c={c} /><Backdrop c={c} env={env} tex={tex} compact={compact} />
      {STOP_Z.map((z, i) => (
        <group key={i} position={[0, 0, z]}><Landmark i={i} c={c} env={env} tex={tex} /></group>
      ))}
      {[-4.5, -13.5, -22.5, -31.5].map((z, i) => <TrafficLight key={z} z={z + 1.5} offset={i * 3} />)}
      {cars.map((k, i) => <Car key={i} dir={k.dir} z0={k.z0} speed={k.speed} color={k.color} lane={k.dir === -1 ? -0.85 : 0.85} />)}
      {peds.map((k, i) => <Pedestrian key={i} x={k.x} z0={k.z0} speed={k.speed} dir={k.dir} color={k.color} />)}
    </>
  );
}
