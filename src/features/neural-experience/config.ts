import type { NeuralFieldConfig } from "./types";

function isLowPowerDevice(): boolean {
  const cores = navigator.hardwareConcurrency ?? 8;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return cores <= 4 || reducedMotion;
}

export function createNeuralConfig(): NeuralFieldConfig {
  const lowPower = isLowPowerDevice();

  return {
    particleCount: lowPower ? 1100 : 2400,
    connectionDistance: 1.35,
    maxConnections: lowPower ? 420 : 950,
    interactionRadius: 3.7,
  };
}
