"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  distance?: number;
};

export function Parallax({ children, className, innerClassName, distance = 8 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const travel = reduced ? 0 : distance;
  const y = useTransform(scrollYProgress, (value) => `${(value * 2 - 1) * travel}%`);

  return (
    <div ref={ref} className={className}>
      <motion.div className={innerClassName} style={{ y }}>
        {children}
      </motion.div>
    </div>
  );
}
