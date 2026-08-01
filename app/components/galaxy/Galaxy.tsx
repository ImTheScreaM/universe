"use client";

import { useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";

import {
  createExplosionGalaxy,
  createGalaxyPosition,
} from "../lib/galaxyPosition";

import { HeartGeometry } from "../lib/heartGeometry";
import { createHeartPositions } from "../lib/heartPosition";

import NameText from "../lib/nameText";
import { GalaxyProps } from "../types/galaxy";
import GalaxyButton from "./GalaxyButton";
import { GalaxyInstances } from "./GalaxyInstances";

const HEART_COUNT = 30000;

const Galaxy = ({ name = "Екатерина" }: GalaxyProps) => {
  const galaxyRef = useRef<THREE.Group>(null);
  const heartRef = useRef<THREE.InstancedMesh>(null);
  const flashRef = useRef<THREE.PointLight>(null);
  const nameGroupRef = useRef<THREE.Group>(null);
  const progress = useRef({
    value: 0,
  });

  const [started, setStarted] = useState(false);

  const { pointer } = useThree();
  const heartScales = useMemo(() => {
    const scales = new Float32Array(HEART_COUNT);

    for (let i = 0; i < HEART_COUNT; i++) {
      scales[i] = 0.018 + Math.random() * 0.045;
    }

    return scales;
  }, []);

  const heartGeometry = useMemo(() => {
    return HeartGeometry();
  }, []);

  const galaxyPosition = useMemo(() => {
    return createGalaxyPosition(HEART_COUNT);
  }, []);

  const explosionPosition = useMemo(() => {
    return createExplosionGalaxy(HEART_COUNT, galaxyPosition);
  }, [galaxyPosition]);

  const heartPosition = useMemo(() => {
    return createHeartPositions(HEART_COUNT, name);
  }, []);

  const handleClick = () => {
    if (started) return;

    setStarted(true);

    gsap.to(progress.current, {
      value: 1,
      duration: 4,

      ease: "power3.inOut",
    });
  };

  useFrame((state, delta) => {
    if (!heartRef.current) return;

    const time = state.clock.elapsedTime;
    const scale = -Math.cos(time * 1.5) * 0.15;
    const forGalaxy = 1;
    const forHeart = 1.2;

    const p = progress.current.value;

    if (galaxyRef.current) {
      if (!started) {
        const targetRotationX = pointer.y * 0.4 + 0.04;
        const targetRotationZ =
          -0.3 + pointer.x * 0.15 + Math.sin(time * 0.15) * 0.03;

        galaxyRef.current.scale.set(
          scale + forGalaxy,
          scale + forGalaxy,
          scale + forGalaxy,
        );
        
        galaxyRef.current.rotation.y += delta * 0.2;

        galaxyRef.current.rotation.x = THREE.MathUtils.damp(
          galaxyRef.current.rotation.x,
          targetRotationX,
          3,
          delta,
        );

        galaxyRef.current.rotation.z = THREE.MathUtils.damp(
          galaxyRef.current.rotation.z,
          targetRotationZ,
          3,
          delta,
        );
      } else {
        galaxyRef.current.scale.set(
          scale + forHeart,
          scale + forHeart,
          scale + forHeart,
        );
        galaxyRef.current.rotation.x = THREE.MathUtils.damp(
          galaxyRef.current.rotation.x,
          0,
          1.5,
          delta,
        );

        galaxyRef.current.rotation.y = THREE.MathUtils.damp(
          galaxyRef.current.rotation.y,
          0.2,
          1.5,
          delta,
        );

        galaxyRef.current.rotation.z = THREE.MathUtils.damp(
          galaxyRef.current.rotation.z,
          0,
          1.5,
          delta,
        );
      }
    }

    if (nameGroupRef.current) {
      const nameProgress = THREE.MathUtils.smoothstep(p, 0.82, 1);
      nameGroupRef.current.visible = nameProgress > 0.001;
      const nameScale = 0.7 + nameProgress * 0.3;
      nameGroupRef.current.scale.setScalar(nameScale);
      nameGroupRef.current.position.y =
        Math.sin(time * 1.5) * 0.03 * nameProgress;
    }

    const dummy = new THREE.Object3D();
    for (let i = 0; i < HEART_COUNT; i++) {
      let fromX: number;
      let fromY: number;
      let fromZ: number;

      let toX: number;
      let toY: number;
      let toZ: number;

      if (p <= 0.25) {
        fromX = galaxyPosition[i * 3];
        fromY = galaxyPosition[i * 3 + 1];
        fromZ = galaxyPosition[i * 3 + 2];
        toX = explosionPosition[i * 3];
        toY = explosionPosition[i * 3 + 1];
        toZ = explosionPosition[i * 3 + 2];
      } else {
        fromX = explosionPosition[i * 3];
        fromY = explosionPosition[i * 3 + 1];
        fromZ = explosionPosition[i * 3 + 2];
        toX = heartPosition[i * 3];
        toY = heartPosition[i * 3 + 1];
        toZ = heartPosition[i * 3 + 2];
      }

      const localProgress = p <= 0.25 ? p / 0.25 : (p - 0.25) / 0.75;

      const smoothProgress = THREE.MathUtils.smootherstep(localProgress, 0, 1);

      dummy.position.set(
        THREE.MathUtils.lerp(fromX, toX, smoothProgress),
        THREE.MathUtils.lerp(fromY, toY, smoothProgress),
        THREE.MathUtils.lerp(fromZ, toZ, smoothProgress),
      );

      const finalScale = p > 0.25 ? heartScales[i] * 0.8 : heartScales[i];
      dummy.scale.setScalar(finalScale);
      dummy.updateMatrix();
      heartRef.current.setMatrixAt(i, dummy.matrix);
    }

    heartRef.current.instanceMatrix.needsUpdate = true;
    if (flashRef.current) {
      const flashProgress = THREE.MathUtils.clamp(1 - p * 7, 0, 1);

      flashRef.current.intensity = 45 * flashProgress * flashProgress;
    }
  });

  return (
    <>
      <pointLight ref={flashRef} color="#ff3c8b" intensity={0} distance={50} />

      <group ref={galaxyRef}>
        <GalaxyInstances
          ref={heartRef}
          count={HEART_COUNT}
          geometry={heartGeometry}
        />
      </group>

      <group ref={nameGroupRef} visible={false} position={[0, 0, 0.4]}>
        <NameText name={name} />
      </group>

      {!started && (
        <mesh onClick={handleClick}>
          <sphereGeometry args={[12, 32, 32]} />

          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          <GalaxyButton onClick={handleClick} />
        </mesh>
      )}
    </>
  );
};

export default Galaxy;
