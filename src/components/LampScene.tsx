"use client";

import { Float, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

type Finish = "natural" | "brass" | "linen";
export type LampVariant = "woven" | "dome" | "cone";

const finishColors: Record<Finish, string> = {
  natural: "#b77c40",
  brass: "#b38a53",
  linen: "#d7cbb8",
};

function wovenGeometry() {
  const parts: THREE.BufferGeometry[] = [];
  const strandCount = 42;
  const profileRadius = (t: number) => 0.72 + 0.18 * Math.pow(Math.sin(Math.PI * t), 0.95);
  const pointOnShade = (t: number, angle: number) => {
    const y = 0.82 - t * 1.64;
    const radius = profileRadius(t);
    return new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
  };

  for (let strand = 0; strand < strandCount; strand += 1) {
    const angle = (strand / strandCount) * Math.PI * 2;
    const points = Array.from({ length: 33 }, (_, step) => pointOnShade(step / 32, angle));
    parts.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 34, 0.0065, 5, false));
  }

  for (let band = 0; band <= 4; band += 1) {
    const t = 0.035 + (band / 4) * 0.93;
    const ring = new THREE.TorusGeometry(profileRadius(t), band === 0 || band === 4 ? 0.018 : 0.014, 7, 72);
    ring.rotateX(Math.PI / 2);
    ring.translate(0, 0.82 - t * 1.64, 0);
    parts.push(ring);
  }

  const merged = mergeGeometries(parts, false);
  parts.forEach((part) => part.dispose());
  if (!merged) return new THREE.BufferGeometry();
  merged.computeVertexNormals();
  return merged;
}

function shadeGeometry(variant: LampVariant) {
  if (variant === "dome") {
    return new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.01, 0.82),
        new THREE.Vector2(0.24, 0.78),
        new THREE.Vector2(0.46, 0.65),
        new THREE.Vector2(0.66, 0.45),
        new THREE.Vector2(0.81, 0.19),
        new THREE.Vector2(0.84, -0.06),
        new THREE.Vector2(0.8, -0.16),
        new THREE.Vector2(0.62, -0.18),
        new THREE.Vector2(0.34, -0.17),
        new THREE.Vector2(0.01, -0.16),
      ],
      64,
    );
  }
  if (variant === "cone") {
    return new THREE.CylinderGeometry(0.8, 0.22, 1.64, 56, 1, false);
  }
  return wovenGeometry();
}

function WovenLamp({
  finish,
  autoRotate,
  variant,
  lightOn,
}: {
  finish: Finish;
  autoRotate: boolean;
  variant: LampVariant;
  lightOn: boolean;
}) {
  const lamp = useRef<THREE.Group>(null);
  const shade = useMemo(() => shadeGeometry(variant), [variant]);
  const shadeColor =
    variant === "dome" && finish === "natural"
      ? finishColors.brass
      : variant === "cone" && finish === "natural"
        ? "#34383a"
        : finishColors[finish];

  useFrame((_, delta) => {
    if (lamp.current && autoRotate) lamp.current.rotation.y += delta * 0.11;
  });

  const lampModel = (
      <group ref={lamp} position={[0, 0.1, 0]} rotation={[0.02, -0.18, -0.02]}>
        <mesh position={[0, 1.43, 0]} castShadow>
          <cylinderGeometry args={[0.018, 0.018, 1, 12]} />
          <meshStandardMaterial color="#49423b" roughness={0.72} />
        </mesh>
        <mesh position={[0, 0.87, 0]} castShadow>
          <cylinderGeometry args={[0.11, 0.16, 0.12, 32]} />
          <meshStandardMaterial color="#8e6a3f" metalness={0.72} roughness={0.3} />
        </mesh>
        <mesh geometry={shade} castShadow receiveShadow>
          <meshStandardMaterial
            color={shadeColor}
            roughness={variant === "woven" ? (finish === "brass" ? 0.3 : 0.86) : finish === "brass" ? 0.28 : 0.48}
            metalness={variant === "woven" ? (finish === "brass" ? 0.58 : 0.03) : finish === "linen" ? 0.08 : 0.76}
          />
        </mesh>
        <mesh position={[0, 0.02, 0]} castShadow>
          <sphereGeometry args={[0.17, 32, 32]} />
          <meshStandardMaterial
            color="#fff0cd"
            emissive="#ffb64f"
            emissiveIntensity={lightOn ? 2.3 : 0}
            roughness={0.22}
          />
        </mesh>
        <pointLight position={[0, 0.02, 0]} color="#ffca79" intensity={lightOn ? 1.7 : 0} distance={2.7} />
      </group>
  );
  return autoRotate ? <Float speed={0.9} floatIntensity={0.035} rotationIntensity={0.018}>{lampModel}</Float> : lampModel;
}

export default function LampScene({
  finish,
  autoRotate,
  variant = "woven",
  lightOn = true,
}: {
  finish: Finish;
  autoRotate: boolean;
  variant?: LampVariant;
  lightOn?: boolean;
}) {
  return (
    <Canvas
      aria-label={`Modelo 3D interactivo de luminaria ${variant === "woven" ? "de fibras naturales" : variant === "dome" ? "de cúpula" : "cónica"}`}
      camera={{ position: [0, 0.5, 4.5], fov: 32 }}
      dpr={[1, 1.4]}
      frameloop={autoRotate ? "always" : "demand"}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
    >
      <ambientLight intensity={1.9} />
      <directionalLight position={[-2, 3, 2]} intensity={3.2} castShadow />
      <directionalLight position={[3, 1, -1]} intensity={1.2} color="#f4c98d" />
      <WovenLamp finish={finish} autoRotate={autoRotate} variant={variant} lightOn={lightOn} />
      <OrbitControls
        enableDamping={autoRotate}
        enablePan={false}
        enableZoom={false}
        maxPolarAngle={Math.PI * 0.79}
        minPolarAngle={Math.PI * 0.2}
        rotateSpeed={0.62}
      />
    </Canvas>
  );
}
