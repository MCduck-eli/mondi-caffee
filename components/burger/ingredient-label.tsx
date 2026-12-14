"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import type { BurgerLayer } from "@/lib/burger";

type IngredientLabelProps = {
  layer: BurgerLayer;
  order: number;
  progress: MotionValue<number>;
  unit: MotionValue<number>;
};

export function IngredientLabel({ layer, order, progress, unit }: IngredientLabelProps) {
  const start = 0.6 + order * 0.025;
  const range = [start, start + 0.1];
  const isLeft = layer.label.side === "left";
  const opacity = useTransform(progress, range, [0, 1]);
  const x = useTransform(progress, range, [isLeft ? 24 : -24, 0]);
  const y = useTransform(() => layer.exploded.y * unit.get());

  return (
    <motion.li
      style={{ y, opacity, x }}
      className={`absolute top-1/2 md:w-[calc(50%-19svh)] ${
        isLeft ? "left-4 md:left-0 md:pl-5" : "right-4 text-right md:right-0 md:pr-5 md:text-left"
      }`}
    >
      <div
        className={`flex -translate-y-1/2 items-center gap-5 ${
          isLeft ? "md:justify-end md:text-right" : "flex-row-reverse md:justify-end"
        }`}
      >
        <div>
          <p className="font-display text-[clamp(0.8rem,4vw,0.95rem)] leading-[1.1] md:text-[1.7rem]">
            <span className="block md:inline">{layer.label.title[0]}</span>{" "}
            <span className="block md:inline">{layer.label.title[1]}</span>
          </p>
          <p className="mt-1 hidden text-sm text-ink-soft md:block">{layer.label.detail}</p>
        </div>
        <span aria-hidden className="hidden h-px w-10 bg-ink/40 md:block lg:w-20" />
      </div>
    </motion.li>
  );
}
