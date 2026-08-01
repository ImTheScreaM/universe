"use client";

import { Text } from "@react-three/drei";
import { NameTextProps } from "../types/galaxy";

export default function NameText({ name }: NameTextProps) {
  return (
    <group position={[0, 0, 0.4]}>
      <mesh position={[0, 0, -0.03]}>
        <meshBasicMaterial
          color="black"
          transparent
          opacity={0.45}
          depthWrite={false}
        />
      </mesh>

      <Text
        position={[0,0,0]}
        fontSize={1.35}
        color="pink"
        anchorX="center"
        anchorY="middle"
        maxWidth={8}
        letterSpacing={0.025}
      >
        {name}
      </Text>
    </group>
  );
}
