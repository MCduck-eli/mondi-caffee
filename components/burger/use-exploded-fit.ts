"use client";

import { useMotionValue } from "motion/react";
import { useEffect, type RefObject } from "react";
import { STAGE_UNITS, explodedFit } from "@/lib/burger";

export function useExplodedFit(
  viewportRef: RefObject<HTMLElement | null>,
  stageRef: RefObject<HTMLElement | null>,
) {
  const scale = useMotionValue(0.6);
  const spread = useMotionValue(1);
  const labelUnit = useMotionValue(0.28);

  useEffect(() => {
    const viewport = viewportRef.current;
    const stage = stageRef.current;
    if (!viewport || !stage) return;

    const measure = () => {
      const fit = explodedFit(stage.offsetWidth, viewport.offsetWidth, viewport.offsetHeight);
      scale.set(fit.scale);
      spread.set(fit.spread);
      labelUnit.set((stage.offsetWidth / STAGE_UNITS) * fit.scale * fit.spread);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(stage);

    return () => observer.disconnect();
  }, [viewportRef, stageRef, scale, spread, labelUnit]);

  return { scale, spread, labelUnit };
}
