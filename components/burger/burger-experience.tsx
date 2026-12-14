"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { burgerLayers } from "@/lib/burger";
import { site } from "@/lib/site";
import { BurgerLayer } from "./burger-layer";
import { IngredientLabel } from "./ingredient-label";
import { useExplodedFit } from "./use-exploded-fit";

const labelOrder = [...burgerLayers].reverse();

export function BurgerExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const smoothed = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.4 });
  const progress = useTransform(() => {
    const raw = scrollYProgress.get();
    const eased = smoothed.get();
    if (reduced) return raw > 0.45 ? 1 : 0;
    return eased;
  });

  const { scale: fitScale, spread, labelUnit } = useExplodedFit(viewportRef, stageRef);

  const stageScale = useTransform(() => {
    const amount = Math.min(1, Math.max(0, (progress.get() - 0.06) / 0.56));
    const eased = amount * amount * (3 - 2 * amount);
    return 1 + (fitScale.get() - 1) * eased;
  });
  const stageY = useTransform(progress, [0.06, 0.62], ["0svh", "3svh"]);
  const discScale = useTransform(progress, [0.04, 0.5], [1, 4.2]);
  const wordY = useTransform(progress, [0, 0.3], ["0%", "-45%"]);
  const wordOpacity = useTransform(progress, [0.08, 0.28], [1, 0]);
  const copyOpacity = useTransform(progress, [0.03, 0.16], [1, 0]);
  const copyY = useTransform(progress, [0.03, 0.16], [0, -40]);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="MONDI maxsus burgeri"
      className="relative h-[380svh] md:h-[460svh] motion-reduce:h-[220svh]"
    >
      <div ref={viewportRef} className="sticky top-0 h-svh overflow-hidden">
        <div className="absolute inset-0 grid place-items-center">
          <motion.div
            style={{ scale: discScale }}
            className="size-[min(96vw,84svh)] rounded-full bg-sky"
          />
        </div>

        <motion.p
          aria-hidden
          style={{ y: wordY, opacity: wordOpacity }}
          className="absolute inset-x-0 top-[18svh] text-center font-display text-[25.5vw] leading-[0.8] tracking-[-0.02em] text-sky-bright select-none md:top-[11svh]"
        >
          {site.name}
        </motion.p>

        <motion.div style={{ y: stageY }} className="absolute inset-0 grid place-items-center">
          <motion.div
            initial={{ y: 60 }}
            animate={{ y: 0 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              ref={stageRef}
              role="img"
              aria-label="Kunjutli briosh, salat, pomidor, erigan pishloq va olovda pishgan mol go‘shtidan chizburger"
              style={{ scale: stageScale }}
              className="@container relative aspect-[1400/1020] w-[min(90vw,46svh)] md:w-[min(56vw,80svh)] md:portrait:w-[min(84vw,62svh)]"
            >
              {burgerLayers.map((layer) => (
                <BurgerLayer key={layer.id} layer={layer} progress={progress} spread={spread} />
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ opacity: copyOpacity, y: copyY }}
          className="pointer-events-none absolute inset-x-5 bottom-20 flex flex-col items-center gap-3 text-center md:inset-x-10 md:bottom-10 md:flex-row md:items-end md:justify-between md:text-left"
        >
          <h1 className="font-display text-[clamp(1.6rem,8.4vw,2rem)] leading-[1.08] tracking-[-0.01em] md:max-w-[22vw] md:text-[clamp(1.9rem,3vw,3.4rem)]">
            Ta’mdan ham ortiq. <em className="block">Yodda qoladigan lahza.</em>
          </h1>
          <p className="max-w-[15rem] text-base leading-relaxed text-ink-soft md:max-w-[16vw] md:text-right">
            Mehr bilan tayyorlangan. Did bilan tortilgan.
          </p>
        </motion.div>

        <motion.div
          aria-hidden
          style={{ opacity: copyOpacity }}
          className="absolute inset-x-0 bottom-6 flex justify-center"
        >
          <span className="relative block h-10 w-px overflow-hidden bg-ink/20">
            <motion.span
              className="absolute inset-x-0 top-0 h-1/2 bg-ink"
              animate={reduced ? undefined : { y: ["-100%", "200%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </motion.div>

        <motion.ul style={{ y: stageY }} className="pointer-events-none absolute inset-0">
          {labelOrder.map((layer, order) => (
            <IngredientLabel
              key={layer.id}
              layer={layer}
              order={order}
              progress={progress}
              unit={labelUnit}
            />
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
