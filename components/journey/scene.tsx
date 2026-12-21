"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { MotionValue } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Character, useRig } from "./character";
import { buildPath, N, useColors, type Path } from "./shared";
import { World, type Env } from "./world";

const CELEBRATE = 1.9; // seconds of wave when a checkpoint is reached or the character is tapped
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const MORNING = new THREE.Color("#fff0d6"), NOON = new THREE.Color("#ffffff"), EVENING = new THREE.Color("#ffb27a");

function Walker({ progress, onStage, path, env, sun, hemi }: { progress: MotionValue<number>; onStage: (i: number) => void; path: Path; env: Env; sun: React.RefObject<THREE.DirectionalLight | null>; hemi: React.RefObject<THREE.HemisphereLight | null> }) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const rig = useRig();
  const cur = useRef(progress.get()), lastU = useRef(0), amp = useRef(0), phase = useRef(0), cel = useRef(0), stageRef = useRef(0), dwell = useRef(1);
  const yaw = useRef(Math.PI), cam = useRef(new THREE.Vector3(3, 5, 8)), look = useRef(new THREE.Vector3(2, 1, 0)), sway = useRef(new THREE.Vector2());

  useFrame((st, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05), t = st.clock.elapsedTime, r = rig, compact = path.compact;
    cur.current += (progress.get() - cur.current) * (1 - Math.exp(-dt * 7));
    const s = cur.current * (N - 1), i = Math.min(N - 2, Math.max(0, Math.floor(s))), f = clamp(s - i, 0, 1);
    const u = (i + THREE.MathUtils.smootherstep(f, 0.1, 0.9)) / (N - 1);
    const pos = path.curve.getPoint(u), tan = path.curve.getTangent(u);
    r.root.current!.position.copy(pos);

    // walking: leg phase follows distance travelled, so the stride is the same at any scroll speed
    const du = u - lastU.current; lastU.current = u;
    amp.current += (Math.min(1, (Math.abs(du) / Math.max(dt, 0.001)) * 8) - amp.current) * (1 - Math.exp(-dt * 10));
    phase.current += Math.abs(du) * path.length * 2.9;
    const sw = Math.sin(phase.current) * 0.8 * amp.current;

    const next = Math.min(N - 1, Math.floor(s + 0.12));
    if (next !== stageRef.current) { stageRef.current = next; cel.current = CELEBRATE; onStage(next); }
    cel.current = Math.max(0, cel.current - dt);
    const k = clamp(Math.min(cel.current / 0.35, (CELEBRATE - cel.current) / 0.25), 0, 1); // wave weight
    const hop = Math.max(0, cel.current - (CELEBRATE - 0.55)) / 0.55;

    // facing: along the pavement, turning toward the camera (and building) while he waves
    const toCam = Math.atan2(cam.current.x - pos.x, cam.current.z - pos.z), along = Math.atan2(tan.x, tan.z);
    const want = along + Math.atan2(Math.sin(toCam - along), Math.cos(toCam - along)) * k;
    yaw.current += Math.atan2(Math.sin(want - yaw.current), Math.cos(want - yaw.current)) * (1 - Math.exp(-dt * 9));
    r.root.current!.rotation.y = yaw.current;

    r.legL.current!.rotation.x = sw; r.legR.current!.rotation.x = -sw;
    r.armL.current!.rotation.x = -sw * 0.9; r.armR.current!.rotation.x = sw * 0.9 * (1 - k);
    r.armR.current!.rotation.z = k * (2.5 + Math.sin(t * 9) * 0.3);
    r.body.current!.rotation.x = 0.06 * amp.current;
    r.body.current!.position.y = Math.abs(Math.sin(phase.current)) * 0.045 * amp.current + Math.sin(t * 2) * 0.004 * (1 - amp.current) + Math.sin(hop * Math.PI) * 0.18;
    r.head.current!.rotation.x = Math.sin(phase.current * 2) * 0.02 * amp.current + Math.sin(t * 6) * 0.06 * k;

    // time of day: morning -> noon -> evening across the journey
    const p = cur.current, dusk = THREE.MathUtils.smoothstep(p, 0.5, 1); env.dusk = dusk;
    if (sun.current) { sun.current.color.copy(p < 0.5 ? MORNING.clone().lerp(NOON, p * 2) : NOON.clone().lerp(EVENING, dusk)); sun.current.intensity = 2.4 - dusk * 0.7; }
    if (hemi.current) hemi.current.intensity = 1.15 - dusk * 0.35;

    // camera: behind-and-above while walking, swinging out across the street to frame the building while he pauses at a stop
    const want01 = Math.max(1 - THREE.MathUtils.smootherstep(f, 0.04, 0.4), THREE.MathUtils.smootherstep(f, 0.6, 0.96));
    dwell.current += (want01 - dwell.current) * (1 - Math.exp(-dt * 4));
    const d = dwell.current;
    sway.current.lerp(new THREE.Vector2(st.pointer.x, st.pointer.y), 1 - Math.exp(-dt * 3));
    const follow = compact ? new THREE.Vector3(pos.x - 1.2, 4.2, pos.z + 6.2) : new THREE.Vector3(pos.x - 1.9, 5.0, pos.z + 8);
    const facade = compact ? new THREE.Vector3(pos.x - 6, 2.9, pos.z + 3.8) : new THREE.Vector3(pos.x - 8.6, 3.5, pos.z + 5.2);
    const cp = follow.lerp(facade, d); cp.x += sway.current.x * (compact ? 0.35 : 0.8); cp.y += sway.current.y * 0.3; cp.lerp(new THREE.Vector3(pos.x, 1.2, pos.z), 0.05 * k);
    const lookFollow = new THREE.Vector3(pos.x - 1.7, 1.2, pos.z - 3.6), lookFacade = new THREE.Vector3(pos.x + (compact ? 1.9 : 3.6), compact ? 1.7 : 2.0, pos.z - 0.6);
    cam.current.lerp(cp, 1 - Math.exp(-dt * 5)); look.current.lerp(lookFollow.lerp(lookFacade, d), 1 - Math.exp(-dt * 6));
    camera.position.copy(cam.current); camera.lookAt(look.current);
    // constant pixel scale: the character is the same size on screen whatever height the canvas has
    const fov = clamp((2 * Math.atan(st.size.height / (2 * (compact ? 540 : 1250))) * 180) / Math.PI, 22, 64);
    if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
  });

  return <Character rig={rig} onTap={() => { cel.current = CELEBRATE; }} />;
}

export default function Scene({ progress, onStage, active }: { progress: MotionValue<number>; onStage: (i: number) => void; active: boolean }) {
  const c = useColors();
  const [compact, setCompact] = useState(() => matchMedia("(max-width: 1023px)").matches);
  const [stage, setStage] = useState(0);
  useEffect(() => { const mq = matchMedia("(max-width: 1023px)"), on = () => setCompact(mq.matches); mq.addEventListener("change", on); return () => mq.removeEventListener("change", on); }, []);
  const path = useMemo(() => buildPath(compact), [compact]);
  const env = useRef<Env>({ dusk: 0, windows: [], lamps: [] }).current;
  const sun = useRef<THREE.DirectionalLight>(null), hemi = useRef<THREE.HemisphereLight>(null);
  return (
    <Canvas key={c.bg.getHexString() + c.accent.getHexString() + compact} frameloop={active ? "always" : "never"} dpr={compact ? [1, 1.25] : [1, 1.5]} camera={{ fov: 40, near: 0.3, far: 260, position: [3, 5, 8] }} gl={{ antialias: true, powerPreference: "high-performance" }} aria-hidden>
      <color attach="background" args={[c.bg]} /><fog attach="fog" args={[c.bg.clone().lerp(c.accent, 0.1), 22, 70]} />
      <hemisphereLight ref={hemi} args={[c.text.clone().lerp(c.bg, 0.3), c.bg.clone().lerp(c.accent, 0.3), 1.15]} />
      <directionalLight ref={sun} position={[-6, 14, 8]} intensity={2.4} />
      <World c={c} path={path} stage={stage} env={env} />
      <Walker progress={progress} onStage={(i) => { setStage(i); onStage(i); }} path={path} env={env} sun={sun} hemi={hemi} />
    </Canvas>
  );
}
