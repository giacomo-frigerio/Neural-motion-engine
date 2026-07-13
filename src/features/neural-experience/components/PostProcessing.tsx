import {
  Bloom,
  ChromaticAberration,
  EffectComposer,
  Noise,
  Vignette,
} from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { Vector2 } from "three";

export default function PostProcessing() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={1.65}
        luminanceThreshold={0.08}
        luminanceSmoothing={0.22}
        mipmapBlur
      />
      <ChromaticAberration
        offset={new Vector2(0.00065, 0.00065)}
        radialModulation
        modulationOffset={0.2}
      />
      <Noise opacity={0.025} blendFunction={BlendFunction.SOFT_LIGHT} />
      <Vignette offset={0.18} darkness={0.88} />
    </EffectComposer>
  );
}
