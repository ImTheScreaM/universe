export const GALAXY_BRANCHES = 3;

export const GALAXY_RADIUS = 14;

export function createGalaxyPosition(count: number): Float32Array {
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const type = Math.random();
    const index = i * 3;

    if (type < 0.25) {
      const radius = Math.pow(Math.random(), 2.5) * 2.2;
      const angle = Math.random() * Math.PI * 2;
      positions[index] = Math.cos(angle) * radius;
      positions[index + 1] = (Math.random() - 0.5) * 0.5;
      positions[index + 2] = Math.sin(angle) * radius;
      continue;
    }
    if (type < 0.9) {
      const radius = Math.pow(Math.random(), 1.35) * GALAXY_RADIUS;
      const branch = i % GALAXY_BRANCHES;
      const branchAngle = (branch / GALAXY_BRANCHES) * Math.PI * 2;
      const spin = radius * 1.15;
      const spread = (0.1 + radius * 0.08) * (Math.random() - 0.5);
      const angle = branchAngle + spin + spread;
      positions[index] = Math.cos(angle) * radius;
      positions[index + 1] = (Math.random() - 0.5) * (0.15 + radius * 0.05);
      positions[index + 2] = Math.sin(angle) * radius;
      continue;
    }
    const radius = 10 + Math.random() * 6;
    const angle = Math.random() * Math.PI * 2;
    positions[index] = Math.cos(angle) * radius;
    positions[index + 1] = (Math.random() - 0.5) * 3;
    positions[index + 2] = Math.sin(angle) * radius;
  }

  return positions;
}

export function createExplosionGalaxy(
  count: number,
  galaxy: Float32Array,
): Float32Array {
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const index = i * 3;
    const x = galaxy[index];
    const y = galaxy[index + 1];
    const z = galaxy[index + 2];
    const length = Math.sqrt(x * x + y * y + z * z) || 1;
    const force = 2.5 + Math.random() * 3.5;
    positions[index] = (x / length) * length * force * 10;
    positions[index + 1] = (y / length) * length * force;
    positions[index + 2] = (z / length) * length * force * 5;
  }

  return positions;
}
