import glyphData from "./script-glyphs.json";

type Point = readonly [number, number];

type Glyph = {
  w: number;
  s: readonly (readonly (readonly number[])[])[];
};

export type GlassSurface = {
  centerX: number;
  centerY: number;
  radius: number;
};

export type ScriptStroke = {
  path: string;
  start: number;
  end: number;
};

export type ScriptDrip = {
  path: string;
  start: number;
};

const glyphs = glyphData as Record<string, Glyph>;
const GLYPH_HEIGHT = 34;
const WORD_GAP = 12;
const VIEW_TILT = 0.145;

const normalize = (text: string) => text.replace(/[‘’ʻʼ]/g, "'");

const wobble = (seed: number) => Math.sin(seed * 12.9898) * 0.32;

function layoutLine(text: string) {
  const strokes: Point[][] = [];
  let cursor = 0;
  let seed = text.length;

  for (const character of normalize(text)) {
    const glyph = glyphs[character];
    if (!glyph) {
      cursor += WORD_GAP;
      continue;
    }
    for (const stroke of glyph.s) {
      strokes.push(
        stroke.map(([x, y]) => {
          seed += 1;
          return [cursor + x + wobble(seed), y + wobble(seed + 0.5)] as const;
        }),
      );
    }
    cursor += glyph.w;
  }

  return { strokes, width: cursor };
}

function wrapOnGlass([x, y]: Point, surface: GlassSurface): Point {
  const angle = Math.max(-1.35, Math.min(1.35, x / surface.radius));
  return [
    surface.centerX + Math.sin(angle) * surface.radius,
    surface.centerY + y + (Math.cos(angle) - 1) * surface.radius * VIEW_TILT,
  ];
}

const format = (value: number) => value.toFixed(1);

function toSmoothPath(points: readonly Point[]) {
  const commands = [`M${format(points[0][0])} ${format(points[0][1])}`];

  for (let index = 0; index < points.length - 1; index += 1) {
    const previous = points[Math.max(0, index - 1)];
    const current = points[index];
    const next = points[index + 1];
    const following = points[Math.min(points.length - 1, index + 2)];
    const controls = [
      current[0] + (next[0] - previous[0]) / 6,
      current[1] + (next[1] - previous[1]) / 6,
      next[0] - (following[0] - current[0]) / 6,
      next[1] - (following[1] - current[1]) / 6,
      next[0],
      next[1],
    ];
    commands.push(`C${controls.map(format).join(" ")}`);
  }

  return commands.join("");
}

const strokeLength = (points: readonly Point[]) =>
  points
    .slice(1)
    .reduce(
      (total, point, index) =>
        total + Math.hypot(point[0] - points[index][0], point[1] - points[index][1]),
      0,
    );

export function writeOnGlass(lines: readonly string[], surface: GlassSurface) {
  const layouts = lines.map(layoutLine);
  const widest = Math.max(...layouts.map((line) => line.width));
  const scale = Math.min(4, (surface.radius * 1.8) / widest);
  const lineHeight = GLYPH_HEIGHT * scale;

  const wrapped = layouts.flatMap((line, row) => {
    const offsetY = (row - (layouts.length - 1) / 2) * lineHeight;
    return line.strokes.map((stroke) =>
      stroke.map(([x, y]) =>
        wrapOnGlass([(x - line.width / 2) * scale, y * scale + offsetY], surface),
      ),
    );
  });

  const total = wrapped.reduce((sum, stroke) => sum + strokeLength(stroke), 0);
  let travelled = 0;

  const strokes: ScriptStroke[] = wrapped.map((stroke) => {
    const start = travelled / total;
    travelled += strokeLength(stroke);
    return { path: toSmoothPath(stroke), start, end: travelled / total };
  });

  const drips: ScriptDrip[] = [0.22, 0.58, 0.9].map((position, index) => {
    const stroke = wrapped[Math.floor(position * (wrapped.length - 1))];
    const lowest = stroke.reduce((low, point) => (point[1] > low[1] ? point : low));
    const length = [46, 72, 38][index];
    return {
      path: `M${format(lowest[0])} ${format(lowest[1])}q1.6 ${format(length / 2)} 0 ${length}`,
      start: Math.min(0.9, position + 0.1),
    };
  });

  return { strokes, drips, strokeWidth: scale * 2.5 };
}
