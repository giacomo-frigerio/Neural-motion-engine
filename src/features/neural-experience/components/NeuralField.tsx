import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import type { MutableRefObject } from "react";
import type { NeuralFieldConfig } from "../types";
import { createParticleBuffers } from "../utils/createParticleBuffers";

interface NeuralFieldProps {
  config: NeuralFieldConfig;
  shockwave: MutableRefObject<number>;
  gravity: MutableRefObject<number>;
  onInteraction: () => void;
}

export default function NeuralField({
  config,
  shockwave,
  gravity,
  onInteraction,
}: NeuralFieldProps) {
  const { pointer, viewport } = useThree();
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const pointerWorld = useMemo(() => new THREE.Vector3(), []);

  const buffers = useMemo(
    () => createParticleBuffers(config.particleCount),
    [config.particleCount],
  );

  const linePositions = useMemo(
    () => new Float32Array(config.maxConnections * 2 * 3),
    [config.maxConnections],
  );

  const pointGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(buffers.positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(buffers.colors, 3));
    return geometry;
  }, [buffers]);

  const lineGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    return geometry;
  }, [linePositions]);

  useFrame(({ clock }, delta) => {
    const time = clock.elapsedTime;
    const frameFactor = Math.min(delta * 60, 2);
    const { positions, origins, velocities, phases } = buffers;

    pointerWorld.set(
      pointer.x * viewport.width * 0.5,
      pointer.y * viewport.height * 0.5,
      0,
    );

    shockwave.current *= Math.pow(0.935, frameFactor);

    for (let index = 0; index < config.particleCount; index += 1) {
      const offset = index * 3;
      const x = positions[offset];
      const y = positions[offset + 1];
      const z = positions[offset + 2];

      const dx = pointerWorld.x - x;
      const dy = pointerWorld.y - y;
      const dz = pointerWorld.z - z;
      const distance = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.001;

      if (distance < config.interactionRadius) {
        const proximity = 1 - distance / config.interactionRadius;
        const direction = gravity.current;
        const force = proximity * 0.0048 * direction * frameFactor;

        velocities[offset] += dx * force;
        velocities[offset + 1] += dy * force;
        velocities[offset + 2] += dz * force * 0.35;
      }

      if (shockwave.current > 0.01 && distance < 5.2) {
        const proximity = 1 - distance / 5.2;
        const force = proximity * shockwave.current * 0.075 * frameFactor;

        velocities[offset] -= (dx / distance) * force;
        velocities[offset + 1] -= (dy / distance) * force;
        velocities[offset + 2] -= (dz / distance) * force;
      }

      const breathing = Math.sin(time * 0.75 + phases[index]) * 0.0017;
      const curl = Math.cos(time * 0.42 + origins[offset + 1] * 0.38) * 0.001;

      velocities[offset] +=
        ((origins[offset] - x) * 0.0016 + breathing + curl) * frameFactor;
      velocities[offset + 1] +=
        ((origins[offset + 1] - y) * 0.0016 + breathing * 0.7) * frameFactor;
      velocities[offset + 2] +=
        ((origins[offset + 2] - z) * 0.00135 + curl * 0.55) * frameFactor;

      const damping = Math.pow(0.935, frameFactor);
      velocities[offset] *= damping;
      velocities[offset + 1] *= damping;
      velocities[offset + 2] *= damping;

      positions[offset] += velocities[offset] * frameFactor;
      positions[offset + 1] += velocities[offset + 1] * frameFactor;
      positions[offset + 2] += velocities[offset + 2] * frameFactor;
    }

    let connectionCount = 0;
    const searchWindow = 82;

    for (
      let source = 0;
      source < config.particleCount && connectionCount < config.maxConnections;
      source += 3
    ) {
      const sourceOffset = source * 3;
      const maxTarget = Math.min(source + searchWindow, config.particleCount);

      for (
        let target = source + 5;
        target < maxTarget && connectionCount < config.maxConnections;
        target += 7
      ) {
        const targetOffset = target * 3;
        const dx = positions[sourceOffset] - positions[targetOffset];
        const dy = positions[sourceOffset + 1] - positions[targetOffset + 1];
        const dz = positions[sourceOffset + 2] - positions[targetOffset + 2];
        const distanceSquared = dx * dx + dy * dy + dz * dz;

        if (distanceSquared < config.connectionDistance ** 2) {
          const lineOffset = connectionCount * 6;

          linePositions[lineOffset] = positions[sourceOffset];
          linePositions[lineOffset + 1] = positions[sourceOffset + 1];
          linePositions[lineOffset + 2] = positions[sourceOffset + 2];
          linePositions[lineOffset + 3] = positions[targetOffset];
          linePositions[lineOffset + 4] = positions[targetOffset + 1];
          linePositions[lineOffset + 5] = positions[targetOffset + 2];

          connectionCount += 1;
        }
      }
    }

    lineGeometry.setDrawRange(0, connectionCount * 2);
    pointGeometry.attributes.position.needsUpdate = true;
    lineGeometry.attributes.position.needsUpdate = true;
  });

  return (
    <group>
      <points
        ref={pointsRef}
        geometry={pointGeometry}
        onPointerMove={onInteraction}
        onPointerDown={() => {
          onInteraction();
        }}
      >
        <pointsMaterial
          size={0.052}
          vertexColors
          transparent
          opacity={0.92}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          sizeAttenuation
        />
      </points>

      <lineSegments ref={linesRef} geometry={lineGeometry}>
        <lineBasicMaterial
          color="#59dfff"
          transparent
          opacity={0.2}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}
