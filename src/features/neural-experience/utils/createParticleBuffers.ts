import type { NeuralFieldBuffers } from "../types";

export function createParticleBuffers(count: number): NeuralFieldBuffers {
  const positions = new Float32Array(count * 3);
  const origins = new Float32Array(count * 3);
  const velocities = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const phases = new Float32Array(count);

  for (let index = 0; index < count; index += 1) {
    const offset = index * 3;
    const angle = Math.random() * Math.PI * 2;
    const isCentralParticle = index < count * 0.16;
    const radius = isCentralParticle
      ? Math.pow(Math.random(), 0.8) * 3.7
      : 0.9 + Math.pow(Math.random(), 0.62) * 9.1;
    const verticalCompression = 0.68;
    const spiral = Math.sin(angle * 3) * (isCentralParticle ? 0.25 : 0.5);

    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius * verticalCompression;
    const z = (Math.random() - 0.5) * 6 + spiral;

    positions[offset] = x;
    positions[offset + 1] = y;
    positions[offset + 2] = z;

    origins[offset] = x;
    origins[offset + 1] = y;
    origins[offset + 2] = z;

    velocities[offset] = (Math.random() - 0.5) * 0.008;
    velocities[offset + 1] = (Math.random() - 0.5) * 0.008;
    velocities[offset + 2] = (Math.random() - 0.5) * 0.008;

    const colorMix = Math.random();
    colors[offset] = 0.22 + colorMix * 0.45;
    colors[offset + 1] = 0.6 + colorMix * 0.35;
    colors[offset + 2] = 1;

    phases[index] = Math.random() * Math.PI * 2;
  }

  return { positions, origins, velocities, colors, phases };
}
