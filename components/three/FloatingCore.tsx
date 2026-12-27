"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { CUBE_FACES } from "@/components/three/cubeFaces";
import { createCubeFaceTextures } from "@/components/three/createCubeFaceTextures";

interface TerminalCubeProps {
  activeFaceIndex: number;
  onCycleFace: () => void;
  scrollProgressRef?: React.RefObject<number>;
}

const FACE_OFFSET = 1.066;

export function TerminalCube({
  activeFaceIndex,
  onCycleFace,
  scrollProgressRef,
}: TerminalCubeProps) {
  const rootRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  const textures = useMemo(() => createCubeFaceTextures(), []);

  useEffect(() => {
    return () => {
      Object.values(textures).forEach((t) => t.dispose());
    };
  }, [textures]);

  const targetQuat = useMemo(() => new THREE.Quaternion(), []);
  const targetEuler = useMemo(() => new THREE.Euler(0, 0, 0, "XYZ"), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const active = CUBE_FACES[activeFaceIndex] ?? CUBE_FACES[0]!;
    const scrollP = THREE.MathUtils.clamp(scrollProgressRef?.current ?? 0, 0, 1);

    // Subtle handsome studio presentation angle + hover parallax + scroll sway
    const baseRotX = active.rotation[0] + 0.14 - pointer.y * 0.18 + scrollP * 0.28;
    const baseRotY = active.rotation[1] - 0.24 + pointer.x * 0.26 + Math.sin(t * 0.5) * 0.06 + scrollP * 0.55;

    targetEuler.set(baseRotX, baseRotY, 0, "XYZ");
    targetQuat.setFromEuler(targetEuler);

    if (rootRef.current) {
      rootRef.current.quaternion.slerp(targetQuat, 1 - Math.exp(-dt * 6.5));
      rootRef.current.position.y = Math.sin(t * 1.1) * 0.06;
    }
  });

  const faceConfigs = [
    {
      key: "docucheck",
      position: [0, 0, FACE_OFFSET] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
    },
    {
      key: "hirelens",
      position: [FACE_OFFSET, 0, 0] as [number, number, number],
      rotation: [0, Math.PI / 2, 0] as [number, number, number],
    },
    {
      key: "looplearn",
      position: [0, 0, -FACE_OFFSET] as [number, number, number],
      rotation: [0, Math.PI, 0] as [number, number, number],
    },
    {
      key: "stack",
      position: [-FACE_OFFSET, 0, 0] as [number, number, number],
      rotation: [0, -Math.PI / 2, 0] as [number, number, number],
    },
    {
      key: "metrics",
      position: [0, FACE_OFFSET, 0] as [number, number, number],
      rotation: [-Math.PI / 2, 0, 0] as [number, number, number],
    },
    {
      key: "contact",
      position: [0, -FACE_OFFSET, 0] as [number, number, number],
      rotation: [Math.PI / 2, 0, 0] as [number, number, number],
    },
  ];

  return (
    <group
      ref={rootRef}
      scale={0.95}
      onClick={(e) => {
        e.stopPropagation();
        onCycleFace();
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      {/* Precision brushed espresso-titanium chassis */}
      <RoundedBox args={[2.12, 2.12, 2.12]} radius={0.14} smoothness={5}>
        <meshPhysicalMaterial
          color="#241E1C"
          metalness={0.78}
          roughness={0.24}
          clearcoat={0.6}
          clearcoatRoughness={0.2}
        />
      </RoundedBox>

      {/* 6 crisp Retina IDE / Project CanvasTexture faces */}
      {faceConfigs.map((face) => (
        <mesh
          key={face.key}
          position={face.position}
          rotation={face.rotation}
        >
          <planeGeometry args={[1.92, 1.92]} />
          <meshBasicMaterial map={textures[face.key]} toneMapped={false} />
        </mesh>
      ))}

      {/* Subtle outer optical glass bevel shell catching specular studio sweeps */}
      <RoundedBox args={[2.18, 2.18, 2.18]} radius={0.15} smoothness={5}>
        <meshPhysicalMaterial
          color="#FFFFFF"
          transparent
          opacity={0.12}
          roughness={0.04}
          metalness={0.04}
          clearcoat={1}
          clearcoatRoughness={0.04}
          reflectivity={1}
          depthWrite={false}
        />
      </RoundedBox>
    </group>
  );
}
