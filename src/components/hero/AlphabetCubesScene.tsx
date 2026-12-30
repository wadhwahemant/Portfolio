"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

interface CubeConfig {
  id: string;
  letter: string;
  row: "top" | "bottom";
  index: number;
  targetPos: [number, number, number];
  startPos: [number, number, number];
  startRot: [number, number, number];
  variant: "ivory" | "obsidian";
}

const TOP_LETTERS = ["H", "E", "M", "A", "N", "T"];
const BOTTOM_LETTERS = ["W", "A", "D", "H", "W", "A"];

/**
 * Generates a crisp high-DPI architectural texture for each cube face.
 */
function createLetterFaceTexture(
  letter: string,
  variant: "ivory" | "obsidian",
  indexLabel: string,
  showLetter = true
): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const isIvory = variant === "ivory";

    const grad = ctx.createRadialGradient(
      size * 0.35,
      size * 0.3,
      size * 0.08,
      size * 0.5,
      size * 0.5,
      size * 0.78
    );
    if (isIvory) {
      grad.addColorStop(0, "#FFFFFF");
      grad.addColorStop(0.65, "#F2EFE9");
      grad.addColorStop(1, "#DED9CE");
    } else {
      grad.addColorStop(0, "#242424");
      grad.addColorStop(0.65, "#141414");
      grad.addColorStop(1, "#090909");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Subtle hairline architectural frame
    ctx.strokeStyle = isIvory
      ? "rgba(17, 17, 17, 0.16)"
      : "rgba(255, 255, 255, 0.18)";
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 28, size - 56, size - 56);

    if (showLetter) {
      ctx.fillStyle = isIvory ? "#111111" : "#FFFFFF";
      ctx.font = "500 270px 'Host Grotesk', 'Inter', system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(letter, size / 2, size / 2 + 12);

      ctx.fillStyle = isIvory
        ? "rgba(17, 17, 17, 0.42)"
        : "rgba(255, 255, 255, 0.42)";
      ctx.font = "500 22px ui-monospace, monospace";
      ctx.textAlign = "right";
      ctx.fillText(indexLabel, size - 44, size - 44);
    } else {
      ctx.fillStyle = isIvory
        ? "rgba(17, 17, 17, 0.2)"
        : "rgba(255, 255, 255, 0.2)";
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, 14, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function PhysicalCube({
  config,
  scrollProgressRef,
}: {
  config: CubeConfig;
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const spinOffsetRef = useRef(0);
  const elapsedRef = useRef(0);

  const { frontTexture, sideTexture } = useMemo(() => {
    const idxNumber =
      config.row === "top"
        ? `0${config.index + 1}`
        : String(config.index + 7).padStart(2, "0");

    return {
      frontTexture: createLetterFaceTexture(
        config.letter,
        config.variant,
        idxNumber,
        true
      ),
      sideTexture: createLetterFaceTexture(
        config.letter,
        config.variant,
        idxNumber,
        false
      ),
    };
  }, [config.letter, config.variant, config.row, config.index]);

  useEffect(() => {
    return () => {
      frontTexture.dispose();
      sideTexture.dispose();
    };
  }, [frontTexture, sideTexture]);

  useFrame((_, delta) => {
    const mesh = groupRef.current;
    if (!mesh) return;

    const dt = Math.min(delta, 0.05);
    elapsedRef.current += dt;
    const t = elapsedRef.current;

    const delay = config.index * 0.05 + (config.row === "bottom" ? 0.12 : 0);
    const rawT = Math.max(0, Math.min(1, (t - delay) / 0.95));
    const easeT = 1 - Math.pow(1 - rawT, 4);

    const scrollP = scrollProgressRef.current;
    const phase = config.index * 0.65 + (config.row === "bottom" ? 1.8 : 0);
    const floatY = Math.sin(t * 1.2 + phase) * 0.035;

    const targetX =
      THREE.MathUtils.lerp(config.startPos[0], config.targetPos[0], easeT) +
      (config.index - 2.5) * scrollP * 0.28;
    const targetY =
      THREE.MathUtils.lerp(config.startPos[1], config.targetPos[1], easeT) +
      floatY +
      (config.row === "top" ? 1 : -1) * scrollP * 0.35;
    const targetZ =
      THREE.MathUtils.lerp(config.startPos[2], config.targetPos[2], easeT) +
      (hovered ? 0.35 : 0);

    mesh.position.x = THREE.MathUtils.damp(mesh.position.x, targetX, 8, dt);
    mesh.position.y = THREE.MathUtils.damp(mesh.position.y, targetY, 8, dt);
    mesh.position.z = THREE.MathUtils.damp(mesh.position.z, targetZ, 8, dt);

    const goalRotX =
      THREE.MathUtils.lerp(config.startRot[0], 0, easeT) +
      Math.sin(t * 0.75 + phase) * 0.04 +
      (hovered ? -0.18 : 0);
    const goalRotY =
      THREE.MathUtils.lerp(config.startRot[1], 0, easeT) +
      Math.cos(t * 0.65 + phase) * 0.05 +
      (hovered ? 0.24 : 0) +
      spinOffsetRef.current;
    const goalRotZ = THREE.MathUtils.lerp(config.startRot[2], 0, easeT);

    mesh.rotation.x = THREE.MathUtils.damp(mesh.rotation.x, goalRotX, 7, dt);
    mesh.rotation.y = THREE.MathUtils.damp(mesh.rotation.y, goalRotY, 7, dt);
    mesh.rotation.z = THREE.MathUtils.damp(mesh.rotation.z, goalRotZ, 7, dt);

    const targetScale = hovered ? 1.08 : 1;
    const nextScale = THREE.MathUtils.damp(mesh.scale.x, targetScale, 8, dt);
    mesh.scale.setScalar(nextScale);
  });

  const isIvory = config.variant === "ivory";

  return (
    <group
      ref={groupRef}
      position={config.startPos}
      rotation={config.startRot}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
      onClick={(e) => {
        e.stopPropagation();
        spinOffsetRef.current += Math.PI * 2;
      }}
    >
      <RoundedBox args={[0.92, 0.92, 0.92]} radius={0.085} smoothness={4}>
        <meshPhysicalMaterial
          color={isIvory ? "#F0EDE6" : "#161616"}
          roughness={isIvory ? 0.32 : 0.26}
          metalness={isIvory ? 0.12 : 0.45}
          clearcoat={isIvory ? 0.4 : 0.7}
          clearcoatRoughness={0.2}
        />
      </RoundedBox>

      <mesh position={[0, 0, 0.464]}>
        <planeGeometry args={[0.8, 0.8]} />
        <meshStandardMaterial
          map={frontTexture}
          roughness={isIvory ? 0.35 : 0.28}
          metalness={isIvory ? 0.08 : 0.25}
        />
      </mesh>

      <mesh position={[0, 0, -0.464]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[0.8, 0.8]} />
        <meshStandardMaterial
          map={frontTexture}
          roughness={isIvory ? 0.35 : 0.28}
          metalness={isIvory ? 0.08 : 0.25}
        />
      </mesh>

      <mesh position={[0, 0.464, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.78, 0.78]} />
        <meshStandardMaterial map={sideTexture} roughness={0.38} metalness={0.2} />
      </mesh>
      <mesh position={[0.464, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[0.78, 0.78]} />
        <meshStandardMaterial map={sideTexture} roughness={0.38} metalness={0.2} />
      </mesh>
      <mesh position={[-0.464, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[0.78, 0.78]} />
        <meshStandardMaterial map={sideTexture} roughness={0.38} metalness={0.2} />
      </mesh>
    </group>
  );
}

function CubeCluster() {
  const clusterRef = useRef<THREE.Group>(null);
  const scrollProgressRef = useRef(0);
  const { viewport } = useThree();

  const cubes = useMemo<CubeConfig[]>(() => {
    const spacingX = 1.05;
    const rowY = 0.58;

    const topCubes: CubeConfig[] = TOP_LETTERS.map((letter, idx) => {
      const targetX = (idx - 2.5) * spacingX - 0.12;
      const seed = (idx + 1) * 1.7;
      return {
        id: `top-${idx}`,
        letter,
        row: "top",
        index: idx,
        targetPos: [targetX, rowY, idx % 2 === 0 ? 0.04 : -0.04],
        startPos: [
          targetX + Math.sin(seed) * 0.9,
          rowY + Math.cos(seed) * 1.1 + 0.4,
          -1.8 - (idx % 3) * 0.5,
        ],
        startRot: [
          Math.sin(seed) * 0.5,
          Math.cos(seed) * 0.75,
          Math.sin(seed * 1.5) * 0.28,
        ],
        variant: "ivory",
      };
    });

    const bottomCubes: CubeConfig[] = BOTTOM_LETTERS.map((letter, idx) => {
      const targetX = (idx - 2.5) * spacingX + 0.12;
      const seed = (idx + 7) * 1.3;
      return {
        id: `bottom-${idx}`,
        letter,
        row: "bottom",
        index: idx,
        targetPos: [targetX, -rowY, idx % 2 === 0 ? -0.04 : 0.04],
        startPos: [
          targetX + Math.cos(seed) * 0.9,
          -rowY - Math.sin(seed) * 1.1 - 0.4,
          -2.0 - (idx % 3) * 0.5,
        ],
        startRot: [
          Math.cos(seed) * 0.5,
          -Math.sin(seed) * 0.75,
          Math.cos(seed * 1.3) * 0.28,
        ],
        variant: "obsidian",
      };
    });

    return [...topCubes, ...bottomCubes];
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight || 900;
      scrollProgressRef.current = Math.max(0, Math.min(1, window.scrollY / vh));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useFrame((state, delta) => {
    if (!clusterRef.current) return;
    const dt = Math.min(delta, 0.05);

    // Ensure all 6 horizontal cubes never clip on narrow/tablet viewports
    if (viewport.width > 1) {
      const fitScale = Math.min(1, Math.max(0.44, (viewport.width * 0.9) / 6.45));
      clusterRef.current.scale.setScalar(fitScale);
    }

    const targetRotY = state.pointer.x * 0.18;
    const targetRotX = -state.pointer.y * 0.12;
    clusterRef.current.rotation.y = THREE.MathUtils.damp(
      clusterRef.current.rotation.y,
      targetRotY,
      5,
      dt
    );
    clusterRef.current.rotation.x = THREE.MathUtils.damp(
      clusterRef.current.rotation.x,
      targetRotX,
      5,
      dt
    );
  });

  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[5, 6, 6]} intensity={2.2} color="#FFF4E8" />
      <directionalLight position={[-6, -2, 4]} intensity={0.9} color="#F16B0D" />
      <spotLight position={[0, 6, -4]} angle={0.5} penumbra={0.9} intensity={2.0} color="#FFFFFF" />

      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 0.4]}>
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#FFFFFF"
            scale={[10, 4, 1]}
            position={[0, 5, -4]}
          />
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#F5F3EE"
            scale={[6, 8, 1]}
            position={[-6, 1, 2]}
            rotation={[0, Math.PI / 2, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.2}
            color="#F16B0D"
            scale={5}
            position={[5, -2, 3]}
          />
        </group>
      </Environment>

      <group ref={clusterRef} position={[0, 0.1, 0]}>
        {cubes.map((cube) => (
          <PhysicalCube
            key={cube.id}
            config={cube}
            scrollProgressRef={scrollProgressRef}
          />
        ))}
      </group>

      <ContactShadows
        position={[0, -1.55, 0]}
        opacity={0.42}
        scale={10}
        blur={2.2}
        far={3.5}
        color="#000000"
      />
    </>
  );
}

/**
 * Interactive Three.js + React Three Fiber 3D Alphabet Cube Sculpture
 * spelling HEMANT WADHWA. Uses fixed world camera framing and explicit parent dimensions.
 */
export default function AlphabetCubesScene() {
  return (
    <div className="h-full w-full">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.1, 9.2], fov: 31 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        className="h-full w-full touch-pan-y"
      >
        <CubeCluster />
      </Canvas>
    </div>
  );
}
