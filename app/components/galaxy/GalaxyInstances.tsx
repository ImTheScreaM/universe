"use client";
import { forwardRef } from "react";
import * as THREE from "three";
import { GalaxyInstancesProps } from "../types/galaxy";
export const GalaxyInstances = forwardRef<
  THREE.InstancedMesh,
  GalaxyInstancesProps
>(function GalaxyInstances({ count, geometry }, ref) {
  return (
    <instancedMesh
      ref={ref}
      args={[geometry, undefined, count]}
      frustumCulled={false}
    >
      {" "}
      <meshStandardMaterial
        color="#ff2368"
        emissive="#ff0050"
        emissiveIntensity={2.2}
        roughness={0.25}
        metalness={0.1}
        toneMapped={false}
      />{" "}
    </instancedMesh>
  );
});
