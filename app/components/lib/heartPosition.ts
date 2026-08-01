import * as THREE from "three";

export function createHeartPositions(
  count: number,
  name: string,
): Float32Array {
  const positions = new Float32Array(count * 3);

  const baseScale = 5;
  const nameLength = name.trim().length;

  const textScale = THREE.MathUtils.clamp(
    2 + Math.max(0, nameLength - 6) * 0.045,
    1,
    1.35,
  );

  const heartScale = baseScale * textScale;

  for (let i = 0; i < count; i++) {
    const t = Math.random() * Math.PI * 2;

    const radius = Math.sqrt(1); // or Math.random() for pink background 

    const x = 15 * Math.pow(Math.sin(t), 3);

    const y =
      14 * Math.cos(t) -
      4 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t);

    positions[i * 3] = x * radius * heartScale * 0.06;

    positions[i * 3 + 1] = y * radius * heartScale * 0.06;

    positions[i * 3 + 2] = (Math.random() + 4.5) * 0.035;
  }

  return positions;
}
