"use client";

import Image from "next/image";
import { motion, useTransform, type MotionValue } from "motion/react";
import { STAGE_UNITS, layerPose, type BurgerLayer as Layer } from "@/lib/burger";

type BurgerLayerProps = {
  layer: Layer;
  progress: MotionValue<number>;
  spread: MotionValue<number>;
};

const toStage = (units: number) => `${(units / STAGE_UNITS) * 100}cqw`;

export function BurgerLayer({ layer, progress, spread }: BurgerLayerProps) {
  const pose = useTransform(() => layerPose(layer, progress.get(), spread.get()));
  const x = useTransform(() => toStage(pose.get().x));
  const y = useTransform(() => toStage(pose.get().y));
  const scaleY = useTransform(() => pose.get().scaleY);
  const rotate = useTransform(() => pose.get().rotate);
  const shadeOpacity = useTransform(progress, [layer.window[0], layer.window[0] + 0.32], [1, 0]);

  const [width, height] = layer.size;

  return (
    <div className="absolute inset-0 grid place-items-center">
      <motion.div
        className="relative shrink-0 will-change-transform"
        style={{
          width: toStage(layer.width),
          aspectRatio: `${width} / ${height}`,
          x,
          y,
          scaleY,
          rotate,
        }}
      >
        <Image
          src={layer.image}
          alt=""
          fill
          sizes="(min-width: 768px) 50vw, 90vw"
          loading="eager"
          fetchPriority={layer.id === "bun-top" ? "high" : "auto"}
        />
        {layer.shade ? (
          <motion.div className="absolute inset-0" style={{ opacity: shadeOpacity }}>
            <Image src={layer.shade} alt="" fill unoptimized loading="eager" />
          </motion.div>
        ) : null}
      </motion.div>
    </div>
  );
}
