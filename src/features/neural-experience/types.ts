export interface NeuralFieldConfig {
  particleCount: number;
  connectionDistance: number;
  maxConnections: number;
  interactionRadius: number;
}

export interface NeuralFieldBuffers {
  positions: Float32Array;
  origins: Float32Array;
  velocities: Float32Array;
  colors: Float32Array;
  phases: Float32Array;
}
