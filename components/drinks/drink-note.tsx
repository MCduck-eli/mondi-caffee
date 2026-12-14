"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import { rangeProgress } from "@/lib/drink-timeline";
import type { DrinkNote as Note } from "@/lib/drinks";

const heights = { left: "md:landscape:top-[48%]", right: "md:landscape:top-[54%]" } as const;

type DrinkNoteProps = {
  note: Note;
  order: number;
  time: MotionValue<number>;
};

export function DrinkNote({ note, order, time }: DrinkNoteProps) {
  const isLeft = note.side === "left";
  const start = 0.3 + order * 0.14;
  const reveal = useTransform(
    time,
    (value) => rangeProgress(value, start, start + 0.1) * (1 - rangeProgress(value, 0.98, 1.05)),
  );
  const x = useTransform(reveal, (value) => (1 - value) * (isLeft ? -28 : 28));

  return (
    <motion.div
      style={{ opacity: reveal, x }}
      className={`absolute top-[max(11%,5.25rem)] flex max-w-[42vw] items-center md:landscape:max-w-none md:landscape:gap-5 ${heights[note.side]} ${
        isLeft
          ? "left-4 md:landscape:right-[calc(50%+26svh)] md:landscape:left-6 md:landscape:justify-end md:landscape:text-right"
          : "right-4 flex-row-reverse text-right md:landscape:right-6 md:landscape:justify-end md:landscape:left-[calc(50%+26svh)] md:landscape:text-left"
      }`}
    >
      <div>
        <p className="font-display text-[0.95rem] leading-[1.15] md:landscape:text-2xl">{note.title}</p>
        <p className="mt-1 hidden text-sm text-ink-soft md:landscape:block">{note.detail}</p>
      </div>
      <motion.span
        aria-hidden
        style={{ scaleX: reveal }}
        className={`hidden h-px w-8 shrink-0 bg-ink/40 md:landscape:block md:landscape:xl:w-16 ${
          isLeft ? "origin-right" : "origin-left"
        }`}
      />
    </motion.div>
  );
}
