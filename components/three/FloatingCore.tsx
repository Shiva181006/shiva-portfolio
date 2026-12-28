"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { CUBE_FACES } from "@/components/three/cubeFaces";
import { createCubeFaceTextures } from "@/components/three/createCubeFaceTextures";

interface TerminalCubeProps {
  activeFaceIndex: number;
  presetVersion: number;
  onActiveFaceChange: (index: number) => void;
  onCycleFace: () => void;
  scrollProgressRef?: React.RefObject<number>;
}

const FACE_OFFSET = 1.066;

const FACE_NORMALS: THREE.Vector3[] = [
  new THREE.Vector3(0, 0, 1), // docucheck
  new THREE.Vector3(1, 0, 0), // hirelens
  new THREE.Vector3(0, 0, -1), // looplearn
  new THREE.Vector3(-1, 0, 0), // stack
  new THREE.Vector3(0, 1, 0), // metrics
  new THREE.Vector3(0, -1, 0), // contact
];

const WORLD_X = new THREE.Vector3(1, 0, 0);
const WORLD_Y = new THREE.Vector3(0, 1, 0);

export function TerminalCube({
  activeFaceIndex,
  presetVersion,
  onActiveFaceChange,
  onCycleFace,
  scrollProgressRef,
}: TerminalCubeProps) {
  const rootRef = useRef<THREE.Group>(null);
  const { gl, pointer } = useThree();

  const textures = useMemo(() => createCubeFaceTextures(), []);

  useEffect(() => {
    return () => {
      Object.values(textures).forEach((t) => t.dispose());
    };
  }, [textures]);

  // Pure quaternion rotation state — zero gimbal lock, full 360° vertical & horizontal drag
  const modeRef = useRef<"preset" | "free">("preset");
  const isDraggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const dragDistRef = useRef(0);
  const velocityRef = useRef({ yaw: 0, pitch: 0 });
  const userQuatRef = useRef(new THREE.Quaternion());
  const lastFaceRef = useRef(activeFaceIndex);
  const prevPresetVersionRef = useRef(presetVersion);

  const targetQuat = useMemo(() => new THREE.Quaternion(), []);
  const targetEuler = useMemo(() => new THREE.Euler(0, 0, 0, "XYZ"), []);
  const qYaw = useMemo(() => new THREE.Quaternion(), []);
  const qPitch = useMemo(() => new THREE.Quaternion(), []);
  const worldNormal = useMemo(() => new THREE.Vector3(), []);
  const camDir = useMemo(() => new THREE.Vector3(0, 0, 1), []);

  // Re-engage smooth preset transition whenever user clicks a tab or Flip
  useEffect(() => {
    if (presetVersion !== prevPresetVersionRef.current) {
      prevPresetVersionRef.current = presetVersion;
      modeRef.current = "preset";
      velocityRef.current.yaw = 0;
      velocityRef.current.pitch = 0;
    }
  }, [presetVersion]);

  // Free screen-space quaternion arcball drag directly on the WebGL canvas
  useEffect(() => {
    const dom = gl.domElement;

    const onPointerDown = (e: PointerEvent) => {
      e.preventDefault();
      isDraggingRef.current = true;
      dragDistRef.current = 0;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
      velocityRef.current = { yaw: 0, pitch: 0 };

      if (rootRef.current) {
        userQuatRef.current.copy(rootRef.current.quaternion);
      }

      modeRef.current = "free";
      dom.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDraggingRef.current) return;
      const dx = e.clientX - lastPointerRef.current.x;
      const dy = e.clientY - lastPointerRef.current.y;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
      dragDistRef.current += Math.hypot(dx, dy);

      const sensitivity = 0.0085;
      const dYaw = dx * sensitivity;
      const dPitch = dy * sensitivity;

      // Pre-multiply around camera/world axes so drag ALWAYS matches cursor direction
      qYaw.setFromAxisAngle(WORLD_Y, dYaw);
      qPitch.setFromAxisAngle(WORLD_X, dPitch);
      userQuatRef.current.premultiply(qYaw).premultiply(qPitch).normalize();

      velocityRef.current.yaw = dYaw * 0.85;
      velocityRef.current.pitch = dPitch * 0.85;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      dom.releasePointerCapture?.(e.pointerId);

      // Quick tap / click (not a drag) cycles cleanly to the next face
      if (dragDistRef.current < 5) {
        modeRef.current = "preset";
        onCycleFace();
      }
    };

    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);

    return () => {
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, [gl, onCycleFace, qPitch, qYaw]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const mesh = rootRef.current;
    if (!mesh) return;

    mesh.position.y = Math.sin(t * 1.1) * 0.055;

    if (modeRef.current === "preset") {
      const active = CUBE_FACES[activeFaceIndex] ?? CUBE_FACES[0]!;
      const scrollP = THREE.MathUtils.clamp(scrollProgressRef?.current ?? 0, 0, 1);

      // Studio presentation angle + subtle cursor parallax + gentle scroll sway
      const baseRotX = active.rotation[0] + 0.14 - pointer.y * 0.14 + scrollP * 0.22;
      const baseRotY =
        active.rotation[1] - 0.24 + pointer.x * 0.2 + Math.sin(t * 0.5) * 0.05 + scrollP * 0.42;

      targetEuler.set(baseRotX, baseRotY, 0, "XYZ");
      targetQuat.setFromEuler(targetEuler);
      mesh.quaternion.slerp(targetQuat, 1 - Math.exp(-dt * 6.5));
      lastFaceRef.current = activeFaceIndex;
    } else {
      // Smooth world-axis inertial glide after releasing drag
      if (!isDraggingRef.current) {
        const { yaw, pitch } = velocityRef.current;
        if (Math.abs(yaw) > 0.0001 || Math.abs(pitch) > 0.0001) {
          qYaw.setFromAxisAngle(WORLD_Y, yaw);
          qPitch.setFromAxisAngle(WORLD_X, pitch);
          userQuatRef.current.premultiply(qYaw).premultiply(qPitch).normalize();

          const damping = Math.exp(-dt * 5.2);
          velocityRef.current.yaw *= damping;
          velocityRef.current.pitch *= damping;
        }
      }

      mesh.quaternion.slerp(userQuatRef.current, 1 - Math.exp(-dt * 20));

      // Automatically sync active face label/tab to whichever face points toward the camera
      camDir.copy(state.camera.position).normalize();
      let bestIdx = lastFaceRef.current;
      let bestDot = -Infinity;
      for (let i = 0; i < FACE_NORMALS.length; i++) {
        worldNormal.copy(FACE_NORMALS[i]!).applyQuaternion(mesh.quaternion);
        const d = worldNormal.dot(camDir);
        if (d > bestDot) {
          bestDot = d;
          bestIdx = i;
        }
      }
      if (bestIdx !== lastFaceRef.current) {
        lastFaceRef.current = bestIdx;
        onActiveFaceChange(bestIdx);
      }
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
    <group ref={rootRef} scale={1.01}>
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
