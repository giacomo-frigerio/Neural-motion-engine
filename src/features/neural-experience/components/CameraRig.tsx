import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function CameraRig() {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3());

  useFrame(({ clock }, delta) => {
    const time = clock.elapsedTime;

    target.current.set(
      pointer.x * 0.65 + Math.sin(time * 0.13) * 0.35,
      pointer.y * 0.4 + Math.cos(time * 0.11) * 0.25,
      11.5 + Math.sin(time * 0.08) * 0.35,
    );

    camera.position.lerp(target.current, 1 - Math.exp(-delta * 1.8));
    camera.lookAt(0, 0, 0);
  });

  return null;
}
