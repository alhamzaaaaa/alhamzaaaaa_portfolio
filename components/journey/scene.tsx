"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { MotionValue } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Character, useRig } from "./character";
import { buildPath, N, useColors, type Colors, type Path } from "./shared";
import { World } from "./world";

const CELEBRATE = 1.9; // seconds of wave when a checkpoint is reached or the character is tapped
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

function Walker({ progress, onStage, c, path }: { progress: MotionValue<number>; onStage: (i: number) => void; c: Colors; path: Path }) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const rig = useRig();
  const cur = useRef(progress.get()), lastU = useRef(0), amp = useRef(0), phase = useRef(0), cel = useRef(0), stageRef = useRef(0);
  const yaw = useRef(0), cam = useRef(new THREE.Vector3(0, 6, 9)), look = useRef(new THREE.Vector3()), sway = useRef(new THREE.Vector2());
  const [stage, setStage] = useState(0);

  useFrame((st, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05), t = st.clock.elapsedTime, r = rig;
    cur.current += (progress.get() - cur.current) * (1 - Math.exp(-dt * 7));
    const s = cur.current * (N - 1), i = Math.min(N - 2, Math.max(0, Math.floor(s))), f = clamp(s - i, 0, 1);
    const u = (i + THREE.MathUtils.smootherstep(f, 0.1, 0.9)) / (N - 1);
    const pos = path.curve.getPoint(u), tan = path.curve.getTangent(u);
    r.root.current!.position.copy(pos);

    // walking: leg phase follows distance travelled, so the stride length is the same at any scroll speed
    const du = u - lastU.current; lastU.current = u;
    amp.current += (Math.min(1, (Math.abs(du) / Math.max(dt, 0.001)) * 8) - amp.current) * (1 - Math.exp(-dt * 10));
    phase.current += Math.abs(du) * path.length * 2.9;
    const sw = Math.sin(phase.current) * 0.8 * amp.current;

    const next = Math.min(N - 1, Math.floor(s + 0.12));
    if (next !== stageRef.current) { stageRef.current = next; cel.current = CELEBRATE; setStage(next); onStage(next); }
    cel.current = Math.max(0, cel.current - dt);
    const k = clamp(Math.min(cel.current / 0.35, (CELEBRATE - cel.current) / 0.25), 0, 1); // celebration weight, eased in and out
    const hop = Math.max(0, cel.current - (CELEBRATE - 0.55)) / 0.55;

    // facing: along the path, turning to the camera while celebrating
    const toCam = Math.atan2(cam.current.x - pos.x, cam.current.z - pos.z), along = Math.atan2(tan.x, tan.z);
    const want = along + Math.atan2(Math.sin(toCam - along), Math.cos(toCam - along)) * k;
    yaw.current += Math.atan2(Math.sin(want - yaw.current), Math.cos(want - yaw.current)) * (1 - Math.exp(-dt * 9));
    r.root.current!.rotation.y = yaw.current;

    r.legL.current!.rotation.x = sw; r.legR.current!.rotation.x = -sw;
    r.armL.current!.rotation.x = -sw * 0.9; r.armR.current!.rotation.x = sw * 0.9 * (1 - k);
    r.armR.current!.rotation.z = k * (2.5 + Math.sin(t * 9) * 0.3);
    r.body.current!.rotation.x = 0.07 * amp.current;
    r.body.current!.position.y = Math.abs(Math.sin(phase.current)) * 0.05 * amp.current + Math.sin(t * 2) * 0.004 * (1 - amp.current) + Math.sin(hop * Math.PI) * 0.2;
    r.head.current!.rotation.x = Math.sin(phase.current * 2) * 0.025 * amp.current + Math.sin(t * 6) * 0.07 * k;

    // camera: follows with a soft pointer sway and a small push-in while celebrating
    sway.current.lerp(new THREE.Vector2(st.pointer.x, st.pointer.y), 1 - Math.exp(-dt * 3));
    const compact = path.compact, base = compact ? new THREE.Vector3(pos.x * 0.5 + 1.2, 4.6, pos.z + 6.2) : new THREE.Vector3(pos.x * 0.5 + 2.5, 6, pos.z + 8.5);
    base.x += sway.current.x * (compact ? 0.5 : 1); base.y += sway.current.y * 0.35;
    const tgt = new THREE.Vector3(pos.x * 0.4, compact ? 0.8 : 0.9, pos.z - (compact ? 2 : 2.5));
    base.lerp(tgt, 0.07 * k);
    cam.current.lerp(base, 1 - Math.exp(-dt * 5)); look.current.lerp(tgt, 1 - Math.exp(-dt * 7));
    camera.position.copy(cam.current); camera.lookAt(look.current);
    // constant pixel scale: the character is the same size on screen whatever height the canvas has
    const fov = clamp((2 * Math.atan(st.size.height / (2 * (compact ? 564 : 1307))) * 180) / Math.PI, 22, 62);
    if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
  });

  return <Character rig={rig} stage={stage} c={c} onTap={() => { cel.current = CELEBRATE; }} />;
}

export default function Scene({ progress, onStage, active }: { progress: MotionValue<number>; onStage: (i: number) => void; active: boolean }) {
  const c = useColors();
  const [compact, setCompact] = useState(() => matchMedia("(max-width: 1023px)").matches);
  const [stage, setStage] = useState(0);
  useEffect(() => { const mq = matchMedia("(max-width: 1023px)"), on = () => setCompact(mq.matches); mq.addEventListener("change", on); return () => mq.removeEventListener("change", on); }, []);
  const path = useMemo(() => buildPath(compact), [compact]);
  return (
    <Canvas key={c.bg.getHexString() + c.accent.getHexString() + compact} frameloop={active ? "always" : "never"} dpr={[1, 1.5]} camera={{ fov: 40, position: [0, 6, 9] }} gl={{ antialias: true, powerPreference: "high-performance" }} aria-hidden>
      <color attach="background" args={[c.bg]} /><fog attach="fog" args={[c.bg, 10, 30]} />
      <hemisphereLight args={[c.text.clone().lerp(c.bg, 0.3), c.bg.clone().lerp(c.accent, 0.3), 1.1]} />
      <directionalLight position={[4, 9, 6]} intensity={2.3} />
      <World c={c} path={path} stage={stage} />
      <Walker progress={progress} onStage={(i) => { setStage(i); onStage(i); }} c={c} path={path} />
    </Canvas>
  );
}
