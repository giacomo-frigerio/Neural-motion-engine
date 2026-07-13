import { Canvas } from "@react-three/fiber";
import { useMemo } from "react";
import AmbientDust from "./components/AmbientDust";
import CameraRig from "./components/CameraRig";
import NeuralField from "./components/NeuralField";
import PostProcessing from "./components/PostProcessing";
import { createNeuralConfig } from "./config";
import { useInteractionEnergy } from "./hooks/useInteractionEnergy";

interface NeuralExperienceProps {
  onInteraction: () => void;
}

export default function NeuralExperience({
  onInteraction,
}: NeuralExperienceProps) {
  const config = useMemo(createNeuralConfig, []);
  const {
    shockwave,
    gravity,
    triggerShockwave,
    setGravityDirection,
  } = useInteractionEnergy();

  return (
    <Canvas
      className="neural-canvas"
      camera={{ position: [0, 0, 11.5], fov: 55, near: 0.1, far: 60 }}
      dpr={[1, 1.8]}
      gl={{
        antialias: false,
        alpha: false,
        powerPreference: "high-performance",
      }}
      onPointerMove={onInteraction}
      onPointerDown={() => {
        onInteraction();
        triggerShockwave();
        setGravityDirection(-1);
      }}
      onPointerUp={() => setGravityDirection(1)}
      onPointerLeave={() => setGravityDirection(1)}
      onDoubleClick={() => {
        triggerShockwave();
        window.setTimeout(triggerShockwave, 150);
      }}
    >
      <color attach="background" args={["#01030a"]} />
      <fog attach="fog" args={["#01030a", 10, 26]} />

      <CameraRig />
      <AmbientDust />
      <NeuralField
        config={config}
        shockwave={shockwave}
        gravity={gravity}
        onInteraction={onInteraction}
      />
      <PostProcessing />
    </Canvas>
  );
}
