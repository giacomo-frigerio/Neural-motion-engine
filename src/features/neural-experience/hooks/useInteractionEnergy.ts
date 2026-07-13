import { useCallback, useRef } from "react";

export function useInteractionEnergy() {
  const shockwave = useRef(0);
  const gravity = useRef(1);

  const triggerShockwave = useCallback(() => {
    shockwave.current = 1;
  }, []);

  const setGravityDirection = useCallback((direction: 1 | -1) => {
    gravity.current = direction;
  }, []);

  return {
    shockwave,
    gravity,
    triggerShockwave,
    setGravityDirection,
  };
}
