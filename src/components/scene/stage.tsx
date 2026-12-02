import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { eras } from "@/data/eras";

const SPACING = 5.2;
const INK = "#171c22";
const BONE = "#e7dfd2";
const COPPER = "#c56a32";
const WOOD = "#6a4632";
const RUBBER = "#141210";

function Box({
  args,
  position,
  color,
  metalness = 0.22,
  roughness = 0.48,
  emissive,
  emissiveIntensity = 0,
}: {
  args: [number, number, number];
  position: [number, number, number];
  color: string;
  metalness?: number;
  roughness?: number;
  emissive?: string;
  emissiveIntensity?: number;
}) {
  const matte = color === INK || color === WOOD;
  const m = matte ? Math.min(metalness, 0.16) : metalness;
  const r = matte ? Math.max(roughness, 0.46) : roughness;
  return (
    <mesh position={position} castShadow>
      <boxGeometry args={args} />
      <meshStandardMaterial
        color={color}
        metalness={m}
        roughness={r}
        emissive={emissive ?? "#000000"}
        emissiveIntensity={emissiveIntensity}
      />
    </mesh>
  );
}

function Wheel({
  position,
  radius = 0.32,
  width = 0.12,
}: {
  position: [number, number, number];
  radius?: number;
  width?: number;
}) {
  return (
    <group position={position} rotation={[0, 0, Math.PI / 2]}>
      <mesh castShadow>
        <cylinderGeometry args={[radius, radius, width, 22]} />
        <meshStandardMaterial color={RUBBER} roughness={0.74} metalness={0.12} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[radius * 0.52, radius * 0.52, width + 0.012, 14]} />
        <meshStandardMaterial color={BONE} metalness={0.72} roughness={0.28} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[radius * 0.14, radius * 0.14, width + 0.028, 10]} />
        <meshStandardMaterial color={COPPER} metalness={0.82} roughness={0.28} />
      </mesh>
    </group>
  );
}

function AeroWheel({ position, radius = 0.3 }: { position: [number, number, number]; radius?: number }) {
  const width = 0.16;
  return (
    <group position={position} rotation={[0, 0, Math.PI / 2]}>
      <mesh castShadow>
        <cylinderGeometry args={[radius, radius, width, 24]} />
        <meshStandardMaterial color={RUBBER} roughness={0.62} metalness={0.2} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[radius * 0.84, radius * 0.84, width * 0.42, 24]} />
        <meshStandardMaterial color={BONE} metalness={0.7} roughness={0.22} />
      </mesh>
    </group>
  );
}

function GlassBox({
  args,
  position,
}: {
  args: [number, number, number];
  position: [number, number, number];
}) {
  return (
    <mesh position={position}>
      <boxGeometry args={args} />
      <meshPhysicalMaterial
        color="#d5e6ee"
        roughness={0.05}
        metalness={0}
        transmission={0.9}
        thickness={0.4}
        ior={1.45}
        transparent
      />
    </mesh>
  );
}

function Steam({ motion }: { motion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const geo = useMemo(() => new THREE.SphereGeometry(0.055, 10, 10), []);
  const mats = useMemo(
    () =>
      Array.from({ length: 9 }, () =>
        new THREE.MeshBasicMaterial({
          color: "#f3ece1",
          transparent: true,
          opacity: 0.35,
          depthWrite: false,
        }),
      ),
    [],
  );

  useEffect(
    () => () => {
      geo.dispose();
      mats.forEach((material) => material.dispose());
    },
    [geo, mats],
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    group.current?.children.forEach((child, i) => {
      const phase = motion ? (t * 0.2 + i / 9) % 1 : 0.25 + (i % 3) * 0.15;
      child.position.set(Math.sin(i + t * 0.35) * 0.07 * phase, phase * 1.05, Math.cos(i) * 0.04);
      child.scale.setScalar(0.7 + phase * 1.5);
      mats[i].opacity = (1 - phase) * 0.42;
    });
  });

  return (
    <group ref={group} position={[0, 1.72, 0.78]}>
      {mats.map((material, i) => (
        <mesh key={i} geometry={geo} material={material} />
      ))}
    </group>
  );
}

function Fardier({ motion }: { motion: boolean }) {
  return (
    <group>
      <Wheel position={[-0.74, 0.58, -0.42]} radius={0.58} width={0.14} />
      <Wheel position={[0.74, 0.58, -0.42]} radius={0.58} width={0.14} />
      <Wheel position={[0, 0.3, 1.12]} radius={0.3} width={0.1} />
      <mesh position={[0, 0.58, -0.42]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.045, 0.045, 1.35, 10]} />
        <meshStandardMaterial color={WOOD} roughness={0.8} metalness={0.05} />
      </mesh>
      <Box args={[0.16, 0.1, 1.85]} position={[-0.42, 0.42, 0.25]} color={WOOD} metalness={0.08} roughness={0.78} />
      <Box args={[0.16, 0.1, 1.85]} position={[0.42, 0.42, 0.25]} color={WOOD} metalness={0.08} roughness={0.78} />
      <Box args={[1.05, 0.1, 0.16]} position={[0, 0.42, -0.42]} color={WOOD} metalness={0.08} roughness={0.78} />
      <mesh position={[0, 0.92, 0.48]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.32, 0.32, 0.92, 24]} />
        <meshStandardMaterial color={COPPER} metalness={0.86} roughness={0.26} />
      </mesh>
      <mesh position={[0, 0.92, 0.96]} castShadow>
        <sphereGeometry args={[0.32, 20, 16]} />
        <meshStandardMaterial color={COPPER} metalness={0.86} roughness={0.26} />
      </mesh>
      <mesh position={[0, 1.42, 0.78]} castShadow>
        <cylinderGeometry args={[0.07, 0.1, 0.55, 12]} />
        <meshStandardMaterial color={INK} metalness={0.4} roughness={0.45} />
      </mesh>
      <Box args={[0.62, 0.28, 0.42]} position={[0, 0.68, -0.35]} color={INK} metalness={0.3} roughness={0.55} />
      <Steam motion={motion} />
    </group>
  );
}

function Benz() {
  return (
    <group>
      <Wheel position={[-0.72, 0.46, -0.32]} radius={0.46} width={0.07} />
      <Wheel position={[0.72, 0.46, -0.32]} radius={0.46} width={0.07} />
      <Wheel position={[0, 0.32, 1.02]} radius={0.32} width={0.06} />
      <Box args={[0.08, 0.08, 1.7]} position={[-0.55, 0.48, 0.22]} color={INK} metalness={0.55} roughness={0.38} />
      <Box args={[0.08, 0.08, 1.7]} position={[0.55, 0.48, 0.22]} color={INK} metalness={0.55} roughness={0.38} />
      <Box args={[1.25, 0.08, 0.08]} position={[0, 0.48, -0.32]} color={INK} metalness={0.55} roughness={0.38} />
      <Box args={[0.72, 0.32, 0.5]} position={[0, 0.74, -0.08]} color={BONE} metalness={0.2} roughness={0.58} />
      <Box args={[0.36, 0.28, 0.4]} position={[0, 0.52, -0.68]} color={COPPER} metalness={0.74} roughness={0.32} />
      <mesh position={[0.32, 0.48, -0.68]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.18, 0.18, 0.05, 16]} />
        <meshStandardMaterial color={INK} metalness={0.6} roughness={0.35} />
      </mesh>
      <Box args={[0.04, 0.28, 0.5]} position={[0, 0.78, 0.72]} color={WOOD} metalness={0.1} roughness={0.7} />
    </group>
  );
}

function ModelT() {
  return (
    <group>
      <Wheel position={[-0.64, 0.36, 0.82]} radius={0.36} width={0.1} />
      <Wheel position={[0.64, 0.36, 0.82]} radius={0.36} width={0.1} />
      <Wheel position={[-0.64, 0.36, -0.78]} radius={0.36} width={0.1} />
      <Wheel position={[0.64, 0.36, -0.78]} radius={0.36} width={0.1} />
      <Box args={[1.2, 0.22, 2.15]} position={[0, 0.52, 0]} color={INK} metalness={0.58} roughness={0.3} />
      <Box args={[1.08, 0.4, 0.95]} position={[0, 0.82, -0.12]} color={INK} metalness={0.5} roughness={0.34} />
      <Box args={[0.86, 0.28, 0.7]} position={[0, 0.66, 0.78]} color={INK} metalness={0.5} roughness={0.34} />
      <Box args={[0.7, 0.46, 0.08]} position={[0, 0.66, 1.16]} color={COPPER} metalness={0.82} roughness={0.24} />
      <Box args={[1.16, 0.05, 1.2]} position={[0, 1.08, -0.08]} color={INK} metalness={0.4} roughness={0.4} />
      <Box args={[0.05, 0.28, 0.05]} position={[-0.5, 0.92, 0.32]} color={INK} />
      <Box args={[0.05, 0.28, 0.05]} position={[0.5, 0.92, 0.32]} color={INK} />
      <Box args={[0.05, 0.28, 0.05]} position={[-0.5, 0.92, -0.48]} color={INK} />
      <Box args={[0.05, 0.28, 0.05]} position={[0.5, 0.92, -0.48]} color={INK} />
      <mesh position={[-0.38, 0.62, 1.22]}>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshStandardMaterial color={BONE} emissive={BONE} emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[0.38, 0.62, 1.22]}>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshStandardMaterial color={BONE} emissive={BONE} emissiveIntensity={0.35} />
      </mesh>
    </group>
  );
}

function CitroenDS() {
  return (
    <group>
      <Wheel position={[-0.62, 0.28, 0.78]} radius={0.28} width={0.12} />
      <Wheel position={[0.62, 0.28, 0.78]} radius={0.28} width={0.12} />
      <Wheel position={[-0.62, 0.28, -0.82]} radius={0.28} width={0.12} />
      <Wheel position={[0.62, 0.28, -0.82]} radius={0.28} width={0.12} />
      <Box args={[1.32, 0.2, 2.55]} position={[0, 0.36, 0]} color={BONE} metalness={0.55} roughness={0.28} />
      <Box args={[1.12, 0.14, 0.62]} position={[0, 0.34, 1.2]} color={BONE} metalness={0.55} roughness={0.28} />
      <Box args={[1.18, 0.1, 0.55]} position={[0, 0.32, -1.15]} color={BONE} metalness={0.55} roughness={0.28} />
      <GlassBox args={[1.05, 0.28, 1.12]} position={[0, 0.58, -0.05]} />
      <Box args={[1.12, 0.04, 1.2]} position={[0, 0.74, -0.05]} color={BONE} metalness={0.5} roughness={0.3} />
      <Box args={[0.04, 0.22, 0.04]} position={[-0.52, 0.56, 0.42]} color={INK} />
      <Box args={[0.04, 0.22, 0.04]} position={[0.52, 0.56, 0.42]} color={INK} />
      <mesh position={[-0.42, 0.4, 1.42]}>
        <sphereGeometry args={[0.05, 10, 10]} />
        <meshStandardMaterial color="#f6f1e8" emissive="#f3ece1" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0.42, 0.4, 1.42]}>
        <sphereGeometry args={[0.05, 10, 10]} />
        <meshStandardMaterial color="#f6f1e8" emissive="#f3ece1" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

function ClasseS() {
  return (
    <group>
      <Wheel position={[-0.64, 0.32, 0.8]} radius={0.32} width={0.13} />
      <Wheel position={[0.64, 0.32, 0.8]} radius={0.32} width={0.13} />
      <Wheel position={[-0.64, 0.32, -0.85]} radius={0.32} width={0.13} />
      <Wheel position={[0.64, 0.32, -0.85]} radius={0.32} width={0.13} />
      <Box args={[1.28, 0.28, 1.05]} position={[0, 0.5, 0.72]} color={INK} metalness={0.62} roughness={0.28} />
      <Box args={[1.22, 0.42, 1.15]} position={[0, 0.7, -0.1]} color={INK} metalness={0.6} roughness={0.3} />
      <Box args={[1.24, 0.3, 0.72]} position={[0, 0.52, -0.95]} color={INK} metalness={0.62} roughness={0.28} />
      <GlassBox args={[1.08, 0.28, 0.95]} position={[0, 0.74, -0.08]} />
      <Box args={[1.3, 0.06, 0.08]} position={[0, 0.36, 1.26]} color={BONE} metalness={0.8} roughness={0.22} />
      <Box args={[1.26, 0.06, 0.08]} position={[0, 0.36, -1.3]} color={BONE} metalness={0.8} roughness={0.22} />
      <mesh position={[-0.42, 0.48, 1.22]}>
        <boxGeometry args={[0.16, 0.08, 0.04]} />
        <meshStandardMaterial color="#f3ece1" emissive="#f3ece1" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[0.42, 0.48, 1.22]}>
        <boxGeometry args={[0.16, 0.08, 0.04]} />
        <meshStandardMaterial color="#f3ece1" emissive="#f3ece1" emissiveIntensity={0.4} />
      </mesh>
    </group>
  );
}

function Roadster() {
  return (
    <group>
      <AeroWheel position={[-0.66, 0.28, 0.82]} />
      <AeroWheel position={[0.66, 0.28, 0.82]} />
      <AeroWheel position={[-0.68, 0.3, -0.78]} radius={0.32} />
      <AeroWheel position={[0.68, 0.3, -0.78]} radius={0.32} />
      <Box args={[1.38, 0.16, 2.5]} position={[0, 0.28, 0.02]} color={BONE} metalness={0.68} roughness={0.2} />
      <Box args={[1.12, 0.1, 0.7]} position={[0, 0.26, 1.05]} color={BONE} metalness={0.68} roughness={0.2} />
      <Box args={[1.2, 0.12, 0.55]} position={[0, 0.32, -1.02]} color={INK} metalness={0.55} roughness={0.32} />
      <Box args={[0.92, 0.16, 0.62]} position={[0, 0.42, -0.02]} color={BONE} metalness={0.6} roughness={0.22} />
      <GlassBox args={[0.78, 0.14, 0.55]} position={[0, 0.5, 0.02]} />
      <Box
        args={[0.06, 0.035, 2.15]}
        position={[0, 0.38, 0]}
        color={COPPER}
        emissive={COPPER}
        emissiveIntensity={0.85}
        metalness={0.4}
        roughness={0.32}
      />
      <mesh position={[-0.38, 0.34, 1.28]}>
        <boxGeometry args={[0.18, 0.045, 0.05]} />
        <meshStandardMaterial color="#fff6ea" emissive="#f3ece1" emissiveIntensity={0.7} />
      </mesh>
      <mesh position={[0.38, 0.34, 1.28]}>
        <boxGeometry args={[0.18, 0.045, 0.05]} />
        <meshStandardMaterial color="#fff6ea" emissive="#f3ece1" emissiveIntensity={0.7} />
      </mesh>
      <Box args={[0.04, 0.08, 0.22]} position={[-0.42, 0.16, -1.18]} color={COPPER} metalness={0.7} roughness={0.3} />
      <Box args={[0.04, 0.08, 0.22]} position={[0.42, 0.16, -1.18]} color={COPPER} metalness={0.7} roughness={0.3} />
      <Box args={[0.04, 0.08, 0.22]} position={[0, 0.16, -1.18]} color={COPPER} metalness={0.7} roughness={0.3} />
    </group>
  );
}

function Plinth({ active }: { active: boolean }) {
  return (
    <group>
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[1.18, 1.26, 0.1, 48]} />
        <meshPhysicalMaterial
          color="#8ea3ae"
          roughness={0.18}
          metalness={0.04}
          transmission={0.45}
          thickness={0.2}
          ior={1.35}
          transparent
          opacity={0.72}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.11, 0]}>
        <torusGeometry args={[1.22, 0.012, 8, 72]} />
        <meshStandardMaterial
          color={active ? COPPER : "#3a424c"}
          emissive={active ? COPPER : "#000000"}
          emissiveIntensity={active ? 0.75 : 0}
          roughness={0.35}
          metalness={0.5}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
        <circleGeometry args={[1.05, 32]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.38} depthWrite={false} />
      </mesh>
    </group>
  );
}

function Vehicle({ index, motion }: { index: number; motion: boolean }) {
  if (index === 0) return <Fardier motion={motion} />;
  if (index === 1) return <Benz />;
  if (index === 2) return <ModelT />;
  if (index === 3) return <CitroenDS />;
  if (index === 4) return <ClasseS />;
  return <Roadster />;
}

function Maquette({
  index,
  active,
  motion,
  onSelect,
}: {
  index: number;
  active: boolean;
  motion: boolean;
  onSelect: (index: number) => void;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }, delta) => {
    const group = ref.current;
    if (!group) return;
    const dt = Math.min(delta, 0.05);
    const damp = 1 - Math.exp(-4 * dt);
    const target = active ? 1 : 0.94;
    const scale = group.scale.x + (target - group.scale.x) * damp;
    group.scale.setScalar(scale);
    const y = active && motion ? Math.sin(clock.elapsedTime * 0.7 + index) * 0.018 : 0;
    group.position.y += (y - group.position.y) * damp;
  });

  return (
    <group position={[index * SPACING, 0, 0]}>
      <Plinth active={active} />
      <group
        ref={ref}
        position={[0, 0.1, 0]}
        onClick={(event) => {
          event.stopPropagation();
          onSelect(index);
        }}
      >
        <Vehicle index={index} motion={motion} />
      </group>
    </group>
  );
}

function CameraRig({ focus, motion }: { focus: number; motion: boolean }) {
  const look = useMemo(() => new THREE.Vector3(), []);
  const desired = useMemo(() => new THREE.Vector3(), []);
  const goal = useMemo(() => new THREE.Vector3(), []);
  const extra = useRef(0);
  const drag = useRef<{ x: number } | null>(null);
  const { gl, camera } = useThree();

  useEffect(() => {
    const el = gl.domElement;
    const down = (event: PointerEvent) => {
      if (event.button !== 0) return;
      drag.current = { x: event.clientX };
      el.style.cursor = "grabbing";
    };
    const move = (event: PointerEvent) => {
      if (!drag.current) return;
      const dx = event.clientX - drag.current.x;
      drag.current.x = event.clientX;
      extra.current = Math.max(-0.75, Math.min(0.75, extra.current + dx * 0.005));
    };
    const up = () => {
      drag.current = null;
      el.style.cursor = "grab";
    };
    el.style.cursor = "grab";
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [gl]);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!drag.current) extra.current += (0 - extra.current) * (1 - Math.exp(-1.6 * dt));
    desired.set(focus * SPACING, 0.78, 0);
    const damp = 1 - Math.exp(-3.1 * dt);
    if (motion) look.lerp(desired, damp);
    else look.copy(desired);
    const swing = (motion ? Math.sin(clock.elapsedTime * 0.25) * 0.12 : 0.2) + extra.current;
    const dist = 4.05;
    goal.set(
      look.x + Math.sin(0.78 + swing) * dist,
      motion ? 1.12 + Math.sin(clock.elapsedTime * 0.35) * 0.02 : 1.12,
      look.z + Math.cos(0.78 + swing) * dist,
    );
    if (motion) camera.position.lerp(goal, damp);
    else camera.position.copy(goal);
    camera.lookAt(look);
  });

  return null;
}

function StudioEnv() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const envScene = new THREE.Scene();
    envScene.add(new THREE.HemisphereLight("#f4efe6", "#8a5a3a", 1.5));
    const geo = new THREE.PlaneGeometry(8, 8);
    const mats = [
      new THREE.MeshBasicMaterial({ color: "#ffffff" }),
      new THREE.MeshBasicMaterial({ color: "#f0c7a4" }),
      new THREE.MeshBasicMaterial({ color: "#b7c9d4" }),
    ];
    const specs = [
      { p: [0, 4, -2], r: [-0.7, 0, 0], m: 0 },
      { p: [-4, 2.2, 2], r: [0, 0.8, 0], m: 1 },
      { p: [4, 1.6, 3], r: [0, -0.6, 0], m: 2 },
    ] as const;
    for (const item of specs) {
      const mesh = new THREE.Mesh(geo, mats[item.m]);
      mesh.position.set(item.p[0], item.p[1], item.p[2]);
      mesh.rotation.set(item.r[0], item.r[1], item.r[2]);
      envScene.add(mesh);
    }
    const target = pmrem.fromScene(envScene, 0.04);
    scene.environment = target.texture;
    return () => {
      scene.environment = null;
      target.texture.dispose();
      target.dispose();
      geo.dispose();
      mats.forEach((material) => material.dispose());
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
}

export function CarStage({
  index,
  motion,
  onSelect,
}: {
  index: number;
  motion: boolean;
  onSelect: (index: number) => void;
}) {
  const mid = ((eras.length - 1) * SPACING) / 2;

  return (
    <Canvas
      dpr={[1, 1.6]}
      shadows
      camera={{ position: [2.85, 1.12, 2.9], fov: 34, near: 0.1, far: 50 }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance", preserveDrawingBuffer: true }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.12;
      }}
    >
      <color attach="background" args={["#0b0e12"]} />
      <fog attach="fog" args={["#0b0e12", 14, 28]} />
      <StudioEnv />
      <hemisphereLight args={["#f4efe6", "#3a2a22", 0.85]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 7, 5]} intensity={3.6} color="#fff6ee" />
      <directionalLight position={[-5, 3, -2]} intensity={1.8} color="#c5d5e0" />
      <directionalLight position={[0, 2, -6]} intensity={2.2} color="#e7c4a4" />
      <CameraRig focus={index} motion={motion} />
      {eras.map((era, eraIndex) => (
        <Maquette
          key={era.id}
          index={eraIndex}
          active={eraIndex === index}
          motion={motion}
          onSelect={onSelect}
        />
      ))}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[mid, 0, 0]} receiveShadow>
        <circleGeometry args={[18, 72]} />
        <meshStandardMaterial color="#0c1016" metalness={0.28} roughness={0.78} />
      </mesh>
    </Canvas>
  );
}
