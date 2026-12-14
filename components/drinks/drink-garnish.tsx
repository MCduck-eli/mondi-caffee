"use client";

import Image from "next/image";
import { motion, useTransform, type MotionValue } from "motion/react";
import type { DrinkPhase } from "@/lib/drink-timeline";
import type { DrinkGarnish as Garnish } from "@/lib/drinks";

type DrinkGarnishProps = {
  item: Garnish;
  phase: MotionValue<DrinkPhase>;
  time: MotionValue<number>;
};

export function DrinkGarnish({ item, phase, time }: DrinkGarnishProps) {
  const x = useTransform(() => {
    const { offset, surge } = phase.get();
    return `calc(${item.x * (1 + surge * 0.16)}cqmin + ${offset * 100 * (0.9 + item.depth * 0.4)}cqw)`;
  });
  const y = useTransform(() => {
    const drift = Math.sin(time.get() * 5 + item.x) * 2.2 * item.depth;
    return `${item.y + drift - phase.get().surge * 9 * item.depth}cqmin`;
  });
  const rotate = useTransform(() => item.rotate + time.get() * 70 * item.depth);

  return (
    <motion.div
      className={`absolute top-1/2 left-1/2 will-change-transform ${item.soft ? "max-md:hidden" : ""}`}
      style={{
        x,
        y,
        rotate,
        width: `${item.size}cqmin`,
        marginLeft: `${-item.size / 2}cqmin`,
        marginTop: `${-item.size / 2}cqmin`,
      }}
    >
      <Image
        src={item.image}
        alt=""
        width={480}
        height={480}
        sizes={item.soft ? "40vmin" : "25vmin"}
        className={`h-auto w-full ${item.soft ? "blur-[6px]" : ""}`}
      />
    </motion.div>
  );
}
