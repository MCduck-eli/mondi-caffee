"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";
import { FRAME_COUNT } from "@/lib/drinks";

const COMPACT_QUERY = "(max-width: 767px)";
const LAST_FRAME = FRAME_COUNT - 1;

const frameSource = (id: string, index: number, compact: boolean) =>
  `/images/drinks/${id}/${compact ? "s" : "l"}/${String(index).padStart(2, "0")}.webp`;

const coarseToFine = [8, 4, 2, 1].flatMap((step, pass, steps) =>
  Array.from({ length: FRAME_COUNT }, (_, index) => index).filter(
    (index) => index % step === 0 && (pass === 0 || index % steps[pass - 1] !== 0),
  ),
);

const loadOrder = [LAST_FRAME, ...coarseToFine.filter((index) => index !== LAST_FRAME)];

function nearestLoaded(frames: readonly (HTMLImageElement | undefined)[], target: number) {
  for (let distance = 0; distance < FRAME_COUNT; distance += 1) {
    const match = frames[target - distance] ?? frames[target + distance];
    if (match) return match;
  }
  return undefined;
}

export function useFrameSequence(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  id: string,
  enabled: boolean,
) {
  const frames = useRef<(HTMLImageElement | undefined)[]>([]);
  const target = useRef(0);
  const painted = useRef<HTMLImageElement | undefined>(undefined);

  const paint = useCallback(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const frame = nearestLoaded(frames.current, target.current);
    if (!canvas || !context || !frame || painted.current === frame) return;
    painted.current = frame;
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(frame, 0, 0, canvas.width, canvas.height);
  }, [canvasRef]);

  const seek = useCallback(
    (progress: number) => {
      target.current = Math.round(progress * LAST_FRAME);
      paint();
    },
    [paint],
  );

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    const compact = window.matchMedia(COMPACT_QUERY).matches;
    const queue = [...loadOrder];

    const loadNext = async (): Promise<void> => {
      const index = queue.shift();
      if (index === undefined || cancelled) return;
      const image = new Image();
      image.src =
        index === LAST_FRAME ? `/images/drinks/${id}/final.webp` : frameSource(id, index, compact);
      const ready = await image.decode().then(
        () => true,
        () => false,
      );
      if (cancelled) return;
      if (ready) {
        frames.current[index] = image;
        paint();
      }
      return loadNext();
    };

    void Promise.all(Array.from({ length: 5 }, loadNext));

    return () => {
      cancelled = true;
      frames.current = [];
      painted.current = undefined;
    };
  }, [enabled, id, paint]);

  return seek;
}
