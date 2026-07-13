import { Points, PointMaterial } from "@react-three/drei";
import { useMemo } from "react";

const DUST_COUNT = 900;

export default function AmbientDust() {
  const positions = useMemo(() => {
    const values = new Float32Array(DUST_COUNT * 3);

    for (let index = 0; index < DUST_COUNT; index += 1) {
      const offset = index * 3;
      values[offset] = (Math.random() - 0.5) * 28;
      values[offset + 1] = (Math.random() - 0.5) * 18;
      values[offset + 2] = (Math.random() - 0.5) * 18;
    }

    return values;
  }, []);

  return (
    <Points positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#8deaff"
        size={0.018}
        sizeAttenuation
        depthWrite={false}
        opacity={0.45}
      />
    </Points>
  );
}
