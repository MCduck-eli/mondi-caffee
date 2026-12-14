import { showcase } from "./drinks";

export const INTRO_UNITS = 0.4;
export const TOTAL_UNITS = INTRO_UNITS + showcase.length;

const TRAVEL = 0.22;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export const rangeProgress = (value: number, start: number, end: number) =>
  clamp01((value - start) / (end - start));

const easeOut = (value: number) => 1 - (1 - value) ** 3;

const easeInOut = (value: number) => value * value * (3 - 2 * value);

export const drinkTime = (progress: number, index: number) =>
  progress * TOTAL_UNITS - INTRO_UNITS - index;

export function drinkPhase(time: number) {
  const entering = easeOut(rangeProgress(time, 0, TRAVEL));
  const leaving = easeOut(rangeProgress(time, 1, 1 + TRAVEL));

  return {
    visible: time > -0.02 && time < 1 + TRAVEL,
    offset: entering - 1 + leaving,
    frame: rangeProgress(time, 0, 0.7),
    surge: easeInOut(rangeProgress(time, 0.26, 0.42)) * easeInOut(1 - rangeProgress(time, 0.44, 0.62)),
    frost: easeInOut(rangeProgress(time, 0.64, 0.74)),
    writing: rangeProgress(time, 0.72, 0.93),
    copy: easeInOut(rangeProgress(time, 0.14, 0.26)) * (1 - rangeProgress(time, 0.98, 1.05)),
  };
}

export type DrinkPhase = ReturnType<typeof drinkPhase>;
