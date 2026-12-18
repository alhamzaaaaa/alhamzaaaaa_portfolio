"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { MotionValue } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

// Five checkpoints on a zig-zag path (like the pinned-card reference). getPoint(i/(N-1)) lands exactly on stop i.
// Five checkpoints on a zig-zag path. getPoint(i/(N-1)) lands exactly on stop i. The path is narrower on small screens so the scene can be framed closer.
const N = 5;
function buildPath(compact: boolean) {
  const x = compact ? 1.5 : 2.4;
  const stops = ([[-x, 0, 0], [x, 0, -6], [-x, 0, -12], [x, 0, -18], [-x * 0.5, 0, -24]] as const).map((p) => new THREE.Vector3(...p));
  const curve = new THREE.CatmullRomCurve3(stops);
  return { compact, stops, curve, length: curve.getLength() };
}
type Path = ReturnType<typeof buildPath>;

function readColors() {
  const s = getComputedStyle(document.documentElement), g = (n: string) => new THREE.Color(s.getPropertyValue(n).trim() || "#000");
  const bg = g("--bg"), text = g("--text"), accent = g("--accent");
  return { bg, text, accent, surface: bg.clone().lerp(text, 0.12), ground: bg.clone().lerp(text, 0.035) };
}
type Colors = ReturnType<typeof readColors>;
function useColors() {
  const [c, setC] = useState(readColors);
  useEffect(() => {
    const mo = new MutationObserver(() => setC(readColors()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);
  return c;
}
const M = (c: THREE.ColorRepresentation) => <meshStandardMaterial color={c} roughness={0.7} />;
const SKIN = "#B27B5A", HAIR = "#14110f";
const OUTFIT = [{ top: "#4F7FD1", low: "#2f3442" }, { top: "#6b7280", low: "#2f3442" }, { top: "#e5e7eb", low: "#2f3442" }, { top: "#25272e", low: "#1f222a" }, { top: "#2e3a59", low: "#2f3442" }];

function Dashes({ color, path }: { color: THREE.Color; path: Path }) {
  const ref = useRef<THREE.InstancedMesh>(null), invalidate = useThree((s) => s.invalidate), COUNT = 80;
  useEffect(() => {
    const m = ref.current!, d = new THREE.Object3D();
    for (let i = 0; i < COUNT; i++) {
      const t = (i + 0.5) / COUNT, tan = path.curve.getTangent(t);
      d.position.copy(path.curve.getPoint(t)).setY(0.02); d.rotation.set(0, Math.atan2(tan.x, tan.z), 0); d.updateMatrix(); m.setMatrixAt(i, d.matrix);
    }
    m.instanceMatrix.needsUpdate = true; invalidate();
  }, [invalidate, path]);
  // frustumCulled off: the instanced mesh bounds sit at the origin, so culling made the whole path vanish once the camera moved on.
  return <instancedMesh ref={ref} frustumCulled={false} args={[undefined, undefined, COUNT]}><boxGeometry args={[0.14, 0.02, 0.34]} />{M(color)}</instancedMesh>;
}

function Prop({ i, c }: { i: number; c: Colors }) {
  switch (i) {
    case 0: return <group>{[0, 1, 2].map((k) => <mesh key={k} position={[0, 0.1 + k * 0.16, 0]} rotation-y={k * 0.4}><boxGeometry args={[0.7 - k * 0.08, 0.14, 0.5]} />{M([c.accent, c.text, c.surface][k])}</mesh>)}</group>;
    case 1: return <group><mesh position-y={0.4}><boxGeometry args={[1.1, 0.08, 0.6]} />{M(c.surface)}</mesh><mesh position={[0, 0.75, -0.15]}><boxGeometry args={[0.7, 0.45, 0.05]} />{M(c.text)}</mesh><mesh position-y={0.2}><boxGeometry args={[0.08, 0.4, 0.08]} />{M(c.surface)}</mesh></group>;
    case 2: return <group><mesh position-y={0.6}><boxGeometry args={[0.7, 1.1, 0.7]} />{M(c.surface)}</mesh><mesh position={[0.5, 0.35, 0]}><boxGeometry args={[0.4, 0.6, 0.5]} />{M(c.accent)}</mesh></group>;
    case 3: return <group><mesh position-y={0.5}><boxGeometry args={[0.6, 0.9, 0.6]} />{M(c.surface)}</mesh>{[[-0.3, 1.2], [0.1, 1.35], [0.4, 1.15]].map(([x, y], k) => <mesh key={k} position={[x, y, 0]}><sphereGeometry args={[0.32 - k * 0.03, 16, 12]} />{M(c.text)}</mesh>)}</group>;
    default: return <group>{[0, 1].map((k) => <mesh key={k} position-y={0.1 + k * 0.16}><boxGeometry args={[0.7, 0.14, 0.5]} />{M(k ? c.accent : c.text)}</mesh>)}<mesh position-y={0.55}><boxGeometry args={[0.5, 0.05, 0.5]} />{M("#1b1d22")}</mesh><mesh position-y={0.45}><boxGeometry args={[0.28, 0.16, 0.28]} />{M("#1b1d22")}</mesh></group>;
  }
}

function Walker({ progress, onStage, c, path }: { progress: MotionValue<number>; onStage: (i: number) => void; c: Colors; path: Path }) {
  const { invalidate, camera } = useThree();
  const g = useRef<THREE.Group>(null), body = useRef<THREE.Group>(null), legL = useRef<THREE.Group>(null), legR = useRef<THREE.Group>(null), armL = useRef<THREE.Group>(null), armR = useRef<THREE.Group>(null);
  const cur = useRef(progress.get()), amp = useRef(0), lastU = useRef(0), pop = useRef(0), stageRef = useRef(0), cam = useRef(new THREE.Vector3(0, 6, 9));
  const [stage, setStage] = useState(0);
  useEffect(() => progress.on("change", () => invalidate()), [progress, invalidate]);

  useFrame((st, dt) => {
    const target = progress.get();
    cur.current += (target - cur.current) * Math.min(1, dt * 8);
    const s = cur.current * (N - 1), i = Math.min(N - 2, Math.max(0, Math.floor(s))), f = Math.min(1, Math.max(0, s - i));
    const u = (i + THREE.MathUtils.smoothstep(f, 0.12, 0.88)) / (N - 1);
    const pos = path.curve.getPoint(u), tan = path.curve.getTangent(u);
    g.current!.position.copy(pos); g.current!.rotation.y = Math.atan2(tan.x, tan.z);
    const speed = Math.abs(u - lastU.current) / Math.max(dt, 0.001); lastU.current = u;
    amp.current += (Math.min(1, speed * 9) - amp.current) * 0.2;
    const phase = u * path.length * 2.6, sw = Math.sin(phase) * 0.75 * amp.current;
    legL.current!.rotation.x = sw; legR.current!.rotation.x = -sw; armL.current!.rotation.x = -sw * 0.8; armR.current!.rotation.x = sw * 0.8;
    body.current!.position.y = Math.abs(Math.sin(phase)) * 0.05 * amp.current;
    const next = Math.min(N - 1, Math.floor(s + 0.12));
    if (next !== stageRef.current) { stageRef.current = next; pop.current = 1; setStage(next); onStage(next); }
    pop.current = Math.max(0, pop.current - dt * 3);
    body.current!.position.y += Math.sin(pop.current * Math.PI) * 0.1; // small hop at a checkpoint; the character never changes size
    const cam3 = camera as THREE.PerspectiveCamera, fov = path.compact ? 44 : 38;
    if (cam3.fov !== fov) { cam3.fov = fov; cam3.updateProjectionMatrix(); }
    const want = path.compact ? new THREE.Vector3(pos.x * 0.5 + 1.2, 4.6, pos.z + 6.2) : new THREE.Vector3(pos.x * 0.5 + 2.5, 6, pos.z + 8.5);
    cam.current.lerp(want, 1 - Math.exp(-dt * 6)); camera.position.copy(cam.current); camera.lookAt(pos.x * 0.4, path.compact ? 0.8 : 0.9, pos.z - (path.compact ? 2 : 2.5));
    if (Math.abs(target - cur.current) > 0.0004 || amp.current > 0.01 || pop.current > 0 || cam.current.distanceTo(want) > 0.01) st.invalidate();
  });

  const o = OUTFIT[stage];
  return (
    <group ref={g}><group ref={body}>
      {[[legL, -0.12], [legR, 0.12]].map(([r, x], k) => <group key={k} ref={r as React.RefObject<THREE.Group>} position={[x as number, 0.58, 0]}><mesh position-y={-0.28}><boxGeometry args={[0.17, 0.56, 0.19]} />{M(o.low)}</mesh></group>)}
      <mesh position-y={0.9}><boxGeometry args={[0.5, 0.6, 0.28]} />{M(o.top)}</mesh>
      {[[armL, -0.33], [armR, 0.33]].map(([r, x], k) => <group key={k} ref={r as React.RefObject<THREE.Group>} position={[x as number, 1.15, 0]}><mesh position-y={-0.24}><boxGeometry args={[0.12, 0.5, 0.13]} />{M(o.top)}</mesh><mesh position-y={-0.54}><sphereGeometry args={[0.07, 12, 10]} />{M(SKIN)}</mesh></group>)}
      <mesh position-y={1.42}><sphereGeometry args={[0.2, 20, 16]} />{M(SKIN)}</mesh>
      <mesh position={[0, 1.5, -0.02]} scale={[1, 0.65, 1]}><sphereGeometry args={[0.215, 20, 16]} />{M(HAIR)}</mesh>
      <mesh position={[0, 1.33, 0.09]} scale={[1, 0.7, 0.7]}><sphereGeometry args={[0.15, 16, 12]} />{M(HAIR)}</mesh>
      {[-0.07, 0.07].map((x) => <mesh key={x} position={[x, 1.44, 0.18]}><sphereGeometry args={[0.022, 8, 8]} />{M("#111")}</mesh>)}
      {stage === 0 && <><mesh position={[0, 1.63, 0]}><boxGeometry args={[0.46, 0.04, 0.46]} />{M("#16181d")}</mesh><mesh position={[0, 1.59, 0]}><boxGeometry args={[0.26, 0.08, 0.26]} />{M("#16181d")}</mesh><mesh position={[0.2, 1.55, 0.2]}><boxGeometry args={[0.02, 0.1, 0.02]} />{M(c.accent)}</mesh><mesh position={[0, 0.95, -0.22]}><boxGeometry args={[0.34, 0.42, 0.14]} />{M("#b3392f")}</mesh></>}
      {stage === 1 && <mesh position={[0, 0.95, 0.3]} rotation-x={-0.35}><boxGeometry args={[0.4, 0.03, 0.28]} />{M("#c9ced6")}</mesh>}
      {stage === 2 && <><mesh position={[0, 1.0, 0.15]}><boxGeometry args={[0.04, 0.34, 0.02]} />{M(c.accent)}</mesh><mesh position={[0, 0.8, 0.15]}><boxGeometry args={[0.14, 0.18, 0.02]} />{M("#fff")}</mesh></>}
      {stage === 3 && <><mesh position={[0, 0.92, 0.15]}><boxGeometry args={[0.07, 0.36, 0.02]} />{M("#0e0f12")}</mesh><mesh position={[0, 1.17, 0.15]}><boxGeometry args={[0.26, 0.05, 0.02]} />{M("#cfd3da")}</mesh><mesh position={[0.38, 0.55, 0]}><boxGeometry args={[0.3, 0.22, 0.12]} />{M("#5b4636")}</mesh></>}
      {stage === 4 && <>{["#d9534f", "#f0ad4e", "#5bc0de"].map((col, k) => <mesh key={k} position={[-0.3, 0.7 + k * 0.07, 0.2]}><boxGeometry args={[0.3, 0.06, 0.22]} />{M(col)}</mesh>)}{[-0.07, 0.07].map((x) => <mesh key={x} position={[x, 1.44, 0.2]}><torusGeometry args={[0.05, 0.008, 8, 16]} />{M("#111")}</mesh>)}</>}
    </group></group>
  );
}

export default function Scene({ progress, onStage }: { progress: MotionValue<number>; onStage: (i: number) => void }) {
  const c = useColors();
  const [compact, setCompact] = useState(() => matchMedia("(max-width: 1023px)").matches);
  useEffect(() => { const mq = matchMedia("(max-width: 1023px)"), on = () => setCompact(mq.matches); mq.addEventListener("change", on); return () => mq.removeEventListener("change", on); }, []);
  const path = useMemo(() => buildPath(compact), [compact]);
  return (
    <Canvas key={c.bg.getHexString() + c.accent.getHexString() + compact} frameloop="demand" dpr={[1, 1.5]} camera={{ fov: 38, position: [0, 6, 9] }} gl={{ antialias: true, powerPreference: "high-performance" }} aria-hidden>
      <color attach="background" args={[c.bg]} /><fog attach="fog" args={[c.bg, 9, 24]} />
      <ambientLight intensity={1.2} /><directionalLight position={[4, 8, 5]} intensity={2.4} />
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.01, -12]}><planeGeometry args={[120, 140]} />{M(c.ground)}</mesh>
      <Dashes color={c.accent} path={path} />
      {path.stops.map((p, i) => (
        <group key={i} position={p}>
          <mesh position-y={0.06}><cylinderGeometry args={[1, 1.05, 0.12, 40]} />{M(c.surface)}</mesh>
          <mesh position-y={0.13} rotation-x={-Math.PI / 2}><ringGeometry args={[0.78, 0.9, 40]} />{M(c.accent)}</mesh>
          <group position={[p.x < 0 ? (compact ? 1.35 : 1.9) : (compact ? -1.35 : -1.9), 0, -0.3]}><Prop i={i} c={c} /></group>
        </group>
      ))}
      <Walker progress={progress} onStage={onStage} c={c} path={path} />
    </Canvas>
  );
}
