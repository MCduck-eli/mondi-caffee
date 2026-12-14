"use client";

import { motion, useMotionValueEvent, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef } from "react";
import { drinkPhase } from "@/lib/drink-timeline";
import { findDrink, type ShowcaseDrink } from "@/lib/drinks";
import { DrinkGarnish } from "./drink-garnish";
import { DrinkNote } from "./drink-note";
import { FrostedName } from "./frosted-name";
import { useFrameSequence } from "./use-frame-sequence";

type DrinkSceneProps = {
  drink: ShowcaseDrink;
  time: MotionValue<number>;
  enabled: boolean;
};

export function DrinkScene({ drink, time, enabled }: DrinkSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const seek = useFrameSequence(canvasRef, drink.id, enabled);
  const product = findDrink(drink.id);

  const phase = useTransform(time, drinkPhase);
  const frame = useTransform(phase, (value) => value.frame);
  const visibility = useTransform(phase, (value) => (value.visible ? "visible" : "hidden"));
  const glassX = useTransform(phase, (value) => `${value.offset * 100}cqw`);
  const backdropX = useTransform(phase, (value) => `${value.offset * 62}cqw`);
  const backdropOpacity = useTransform(phase, (value) => 1 - Math.min(1, Math.abs(value.offset) * 1.5));
  const frost = useTransform(phase, (value) => value.frost);
  const writing = useTransform(phase, (value) => value.writing);
  const copyOpacity = useTransform(phase, (value) => value.copy);
  const copyY = useTransform(phase, (value) => (1 - value.copy) * 28);

  useMotionValueEvent(frame, "change", seek);
  useEffect(() => {
    if (enabled) seek(frame.get());
  }, [enabled, frame, seek]);

  const behind = drink.garnish.filter((item) => item.behind);
  const front = drink.garnish.filter((item) => !item.behind);

  return (
    <motion.article style={{ visibility }} className="absolute inset-0">
      <motion.p
        aria-hidden
        style={{ x: backdropX, opacity: backdropOpacity }}
        className="absolute inset-x-0 top-[19svh] text-center font-display text-[21vw] leading-none tracking-[-0.02em] text-sky-bright select-none md:landscape:top-[12svh] md:text-[19vw]"
      >
        {drink.backdrop}
      </motion.p>

      {behind.map((item) => (
        <DrinkGarnish key={`${item.x}${item.y}`} item={item} phase={phase} time={time} />
      ))}

      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          style={{ x: glassX }}
          className="relative aspect-3/4 shrink-0 h-[min(78svh,168vw)] -translate-y-[5svh] will-change-transform md:h-[98svh] md:translate-y-0"
        >
          <canvas
            ref={canvasRef}
            width={1080}
            height={1440}
            aria-hidden
            className="absolute inset-0 size-full"
          />
          <FrostedName drink={drink} enabled={enabled} frost={frost} writing={writing} />
        </motion.div>
      </div>

      {front.map((item) => (
        <DrinkGarnish key={`${item.x}${item.y}`} item={item} phase={phase} time={time} />
      ))}

      {drink.notes.map((note, order) => (
        <DrinkNote key={note.title} note={note} order={order} time={time} />
      ))}

      <motion.div
        style={{ opacity: copyOpacity, y: copyY }}
        className="absolute inset-x-5 bottom-7 text-center md:inset-x-auto md:bottom-10 md:left-10 md:max-w-[22vw] md:text-left"
      >
        <h3 className="font-display text-3xl leading-tight tracking-[-0.01em] md:text-[clamp(2rem,3.2vw,3.5rem)]">
          {product.name}
        </h3>
        <p className="mx-auto mt-2 max-w-xs leading-relaxed text-ink-soft md:mx-0">
          {product.description}
        </p>
      </motion.div>
    </motion.article>
  );
}
