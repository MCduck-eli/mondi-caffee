"use client";

import {
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, useState } from "react";
import { drinkTime, INTRO_UNITS, rangeProgress, TOTAL_UNITS } from "@/lib/drink-timeline";
import { showcase, type ShowcaseDrink } from "@/lib/drinks";
import { DrinkScene } from "./drink-scene";

type TimedSceneProps = {
  drink: ShowcaseDrink;
  index: number;
  progress: MotionValue<number>;
  enabled: boolean;
};

function TimedScene({ drink, index, progress, enabled }: TimedSceneProps) {
  const time = useTransform(progress, (value) => drinkTime(value, index));
  return <DrinkScene drink={drink} time={time} enabled={enabled} />;
}

const settle = (progress: number) => {
  if (progress < 0.04) return 0;
  const index = Math.floor(progress * showcase.length);
  return (INTRO_UNITS + Math.min(index, showcase.length - 1) + 0.96) / TOTAL_UNITS;
};

export function DrinksExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const nearby = useInView(sectionRef, { margin: "150% 0px" });
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const smoothed = useSpring(scrollYProgress, { stiffness: 140, damping: 34, mass: 0.4 });
  const progress = useTransform(() => {
    const raw = scrollYProgress.get();
    const eased = smoothed.get();
    return reduced ? settle(raw) : eased;
  });

  const { scrollYProgress: arrival } = useScroll({
    target: sectionRef,
    offset: ["start end", "start start"],
  });
  const discScale = useTransform(() => 0.5 + arrival.get() * 0.5 + progress.get() * TOTAL_UNITS * 12);
  const introOpacity = useTransform(
    progress,
    (value) => 1 - rangeProgress(value * TOTAL_UNITS, INTRO_UNITS * 0.75, INTRO_UNITS + 0.1),
  );
  const introX = useTransform(
    progress,
    (value) => `${rangeProgress(value * TOTAL_UNITS, INTRO_UNITS * 0.75, INTRO_UNITS + 0.2) * 45}vw`,
  );

  useMotionValueEvent(progress, "change", (value) => {
    const current = Math.floor(value * TOTAL_UNITS - INTRO_UNITS);
    setActive(Math.max(0, Math.min(showcase.length - 1, current)));
  });

  return (
    <section
      ref={sectionRef}
      id="drinks"
      aria-labelledby="drinks-title"
      className="relative h-[860svh] md:h-[1020svh] motion-reduce:h-[500svh]"
    >
      <div className="@container-[size] sticky top-0 h-svh overflow-hidden bg-white">
        <div className="absolute inset-0 grid place-items-center">
          <motion.div
            style={{ scale: discScale }}
            className="size-[min(96vw,84svh)] rounded-full bg-sky"
          />
        </div>

        <motion.div
          style={{ opacity: introOpacity, x: introX }}
          className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center"
        >
          <h2
            id="drinks-title"
            className="max-w-[13ch] font-display text-[clamp(2.6rem,7.4vw,8rem)] leading-[1.02] tracking-[-0.02em]"
          >
            Har qultumda <em className="block">bir fasl</em>
          </h2>
          <p className="mt-6 max-w-xs text-lg leading-relaxed text-ink-soft">
            Tongning qahvasi, yozning mevasi va muzning sokin jarangi.
          </p>
        </motion.div>

        {showcase.map((drink, index) => (
          <TimedScene
            key={drink.id}
            drink={drink}
            index={index}
            progress={progress}
            enabled={nearby && Math.abs(index - active) <= 1}
          />
        ))}
      </div>
    </section>
  );
}
