export const STAGE_UNITS = 1400;
export const EXPLODED_HEIGHT_UNITS = 2880;

export type Pose = {
  x: number;
  y: number;
  scaleY: number;
  rotate: number;
};

export type BurgerLayer = {
  id: string;
  image: string;
  shade?: string;
  width: number;
  size: readonly [number, number];
  assembled: Pose;
  exploded: Pose;
  window: readonly [number, number];
  label: {
    title: readonly [string, string];
    detail: string;
    side: "left" | "right";
  };
};

const asset = (name: string) => `/images/burger/${name}.webp`;

export const burgerLayers: readonly BurgerLayer[] = [
  {
    id: "base",
    image: asset("base"),
    shade: asset("base-shade"),
    width: 1332,
    size: [1100, 612],
    assembled: { x: 41, y: 212, scaleY: 0.8, rotate: 0 },
    exploded: { x: 41, y: 1080, scaleY: 1, rotate: 0 },
    window: [0.06, 0.62],
    label: {
      title: ["Issiq", "non"],
      detail: "Panjaradan iliq olingan, ko‘katlar ostida",
      side: "right",
    },
  },
  {
    id: "patty",
    image: asset("patty"),
    shade: asset("patty-shade"),
    width: 1170,
    size: [929, 601],
    assembled: { x: 0, y: 137, scaleY: 0.64, rotate: 0 },
    exploded: { x: 0, y: 640, scaleY: 1, rotate: -3 },
    window: [0.09, 0.64],
    label: {
      title: ["Angus", "go‘shti"],
      detail: "Olovda pishgan, usti qarsildoq",
      side: "left",
    },
  },
  {
    id: "cheese",
    image: asset("cheese"),
    shade: asset("cheese-shade"),
    width: 1330,
    size: [1100, 447],
    assembled: { x: 5, y: 147, scaleY: 0.66, rotate: 1 },
    exploded: { x: 20, y: 240, scaleY: 1, rotate: 4 },
    window: [0.14, 0.68],
    label: {
      title: ["Erigan", "pishloq"],
      detail: "Mayin chedder, chetlari ohista egilgan",
      side: "right",
    },
  },
  {
    id: "tomato",
    image: asset("tomato"),
    shade: asset("tomato-shade"),
    width: 1100,
    size: [958, 546],
    assembled: { x: -5, y: 7, scaleY: 0.52, rotate: 1 },
    exploded: { x: -20, y: -130, scaleY: 0.94, rotate: -5 },
    window: [0.16, 0.68],
    label: {
      title: ["Pishgan", "pomidor"],
      detail: "Quyoshda yetilgan, qalin bir tilim",
      side: "left",
    },
  },
  {
    id: "sauce",
    image: asset("sauce"),
    shade: asset("sauce-shade"),
    width: 1060,
    size: [986, 339],
    assembled: { x: 40, y: 12, scaleY: 0.62, rotate: 0 },
    exploded: { x: 30, y: -455, scaleY: 1, rotate: 3 },
    window: [0.13, 0.66],
    label: {
      title: ["Maxsus", "sous"],
      detail: "Salqin, xushbo‘y va faqat bizniki",
      side: "right",
    },
  },
  {
    id: "lettuce",
    image: asset("lettuce"),
    shade: asset("lettuce-shade"),
    width: 1400,
    size: [1100, 534],
    assembled: { x: 0, y: -38, scaleY: 0.62, rotate: 2 },
    exploded: { x: -10, y: -780, scaleY: 0.96, rotate: -4 },
    window: [0.1, 0.64],
    label: {
      title: ["Yangi", "salat"],
      detail: "Qarsildoq, jingalak, yoshligida uzilgan",
      side: "left",
    },
  },
  {
    id: "bun-top",
    image: asset("bun-top"),
    width: 1250,
    size: [1100, 378],
    assembled: { x: 0, y: -243, scaleY: 1.22, rotate: 0 },
    exploded: { x: 10, y: -1180, scaleY: 1.16, rotate: 3 },
    window: [0.06, 0.62],
    label: {
      title: ["Tillarang", "briosh"],
      detail: "Yaltiroq, kunjutli, parqudek yumshoq",
      side: "right",
    },
  },
];

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const easeInOut = (value: number) =>
  value < 0.5 ? 4 * value ** 3 : 1 - (-2 * value + 2) ** 3 / 2;

const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;

export function layerPose(layer: BurgerLayer, progress: number, spread: number): Pose {
  const [start, end] = layer.window;
  const amount = easeInOut(clamp01((progress - start) / (end - start)));
  const drift = Math.sin(progress * Math.PI * 4 + layer.assembled.y) * 14 * amount;

  return {
    x: mix(layer.assembled.x, layer.exploded.x, amount),
    y: mix(layer.assembled.y, layer.exploded.y * spread, amount) + drift,
    scaleY: mix(layer.assembled.scaleY, layer.exploded.scaleY, amount),
    rotate: mix(layer.assembled.rotate, layer.exploded.rotate, amount),
  };
}

export function explodedFit(stageWidth: number, viewportWidth: number, viewportHeight: number) {
  const compact = viewportWidth < 768;
  const available = viewportHeight * (compact ? 0.8 : 0.85);
  const unit = stageWidth / STAGE_UNITS;
  const heightScale = available / (EXPLODED_HEIGHT_UNITS * unit);
  const widthScale = (viewportWidth * (compact ? 0.62 : 0.5)) / stageWidth;
  const scale = Math.min(heightScale, widthScale);
  const spread = Math.min(1.4, Math.max(1, heightScale / scale));

  return { scale, spread };
}
