"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import { useId } from "react";
import { rangeProgress } from "@/lib/drink-timeline";
import type { ShowcaseDrink } from "@/lib/drinks";
import { writeOnGlass, type ScriptStroke } from "@/lib/frost-script";

type FrostedNameProps = {
  drink: ShowcaseDrink;
  enabled: boolean;
  frost: MotionValue<number>;
  writing: MotionValue<number>;
};

type FingerStrokeProps = {
  stroke: Pick<ScriptStroke, "path" | "start" | "end">;
  writing: MotionValue<number>;
  width: number;
  color: string;
};

function FingerStroke({ stroke, writing, width, color }: FingerStrokeProps) {
  const offset = useTransform(writing, (value) => 1 - rangeProgress(value, stroke.start, stroke.end));
  const opacity = useTransform(writing, (value) => (value > stroke.start ? 1 : 0));

  return (
    <motion.path
      d={stroke.path}
      pathLength={1}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray="1 1"
      style={{ strokeDashoffset: offset, opacity }}
    />
  );
}

export function FrostedName({ drink, enabled, frost, writing }: FrostedNameProps) {
  const maskId = useId();
  const fadeId = useId();
  const { strokes, drips, strokeWidth } = writeOnGlass(drink.lettering, drink.surface);
  const dripStrokes = drips.map((drip) => ({
    path: drip.path,
    start: drip.start,
    end: Math.min(1, drip.start + 0.24),
  }));

  if (!enabled) return null;

  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 720 960"
      style={{ opacity: frost }}
      className="absolute inset-0 size-full"
    >
      <linearGradient id={fadeId} gradientUnits="userSpaceOnUse" x1="0" y1="260" x2="0" y2="920">
        <stop offset="0" stopColor="#3a3a3a" />
        <stop offset="0.3" stopColor="#c8c8c8" />
        <stop offset="0.5" stopColor="#ececec" />
        <stop offset="0.8" stopColor="#d6d6d6" />
        <stop offset="1" stopColor="#4a4a4a" />
      </linearGradient>
      <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="720" height="960">
        <rect width="720" height="960" fill={`url(#${fadeId})`} />
        {strokes.map((stroke) => (
          <FingerStroke
            key={stroke.path}
            stroke={stroke}
            writing={writing}
            width={strokeWidth * 1.3}
            color="#8c8c8c"
          />
        ))}
        {strokes.map((stroke) => (
          <FingerStroke
            key={stroke.path}
            stroke={stroke}
            writing={writing}
            width={strokeWidth}
            color="#0d0d0d"
          />
        ))}
        {dripStrokes.map((stroke) => (
          <FingerStroke
            key={stroke.path}
            stroke={stroke}
            writing={writing}
            width={strokeWidth * 0.3}
            color="#333333"
          />
        ))}
      </mask>
      <g opacity="0.42">
        {strokes.map((stroke) => (
          <FingerStroke
            key={stroke.path}
            stroke={stroke}
            writing={writing}
            width={strokeWidth}
            color={drink.trace}
          />
        ))}
      </g>
      <g mask={`url(#${maskId})`}>
        <image href={`/images/drinks/${drink.id}/frost.webp`} width="720" height="960" />
      </g>
    </motion.svg>
  );
}
