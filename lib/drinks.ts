import type { GlassSurface } from "./frost-script";

export type DrinkCategory = "coffee" | "juice";

export type DrinkItem = {
  id: string;
  name: string;
  description: string;
  price: string;
  category: DrinkCategory;
};

export type DrinkNote = {
  title: string;
  detail: string;
  side: "left" | "right";
};

export type DrinkGarnish = {
  image: string;
  size: number;
  x: number;
  y: number;
  rotate: number;
  depth: number;
  behind?: boolean;
  soft?: boolean;
};

export type ShowcaseDrink = {
  id: string;
  backdrop: string;
  lettering: readonly string[];
  surface: GlassSurface;
  trace: string;
  notes: readonly DrinkNote[];
  garnish: readonly DrinkGarnish[];
};

export const FRAME_COUNT = 44;

const pendingPrice = "Narxi tez orada";

export const drinkCategories: readonly {
  id: DrinkCategory;
  title: string;
  description: string;
}[] = [
  {
    id: "coffee",
    title: "Nafis qahvalar",
    description: "Donning fe’lini tinglab, shoshmasdan damlangan.",
  },
  {
    id: "juice",
    title: "Yangi siqilgan sharbatlar",
    description: "Mevaning o‘zi, quyoshi va salqini bilan.",
  },
];

export const drinks: readonly DrinkItem[] = [
  {
    id: "latte",
    name: "Muzli latte",
    description: "Sovuq sutga ohista singayotgan to‘q espresso.",
    price: pendingPrice,
    category: "coffee",
  },
  {
    id: "caramel",
    name: "Karamelli qahva",
    description: "Kuydirilgan shakarning iliq xotirasi, mayin ko‘pik ostida.",
    price: pendingPrice,
    category: "coffee",
  },
  {
    id: "espresso",
    name: "Espresso",
    description: "Bir qultum, bir nafas, butun boshli tong.",
    price: pendingPrice,
    category: "coffee",
  },
  {
    id: "americano",
    name: "Muzli americano",
    description: "Tiniq, sokin va o‘ziga ishongan achchiqlik.",
    price: pendingPrice,
    category: "coffee",
  },
  {
    id: "signature",
    name: "MONDI maxsus qahvasi",
    description: "Faqat shu yerda uchraydigan, baxmaldek quyuq uyg‘unlik.",
    price: pendingPrice,
    category: "coffee",
  },
  {
    id: "orange",
    name: "Apelsin sharbati",
    description: "Stakanga quyilgan quyoshli tong.",
    price: pendingPrice,
    category: "juice",
  },
  {
    id: "strawberry",
    name: "Qulupnay sharbati",
    description: "Iyunning ilk shirinligi, shabnami hali qurimagan.",
    price: pendingPrice,
    category: "juice",
  },
  {
    id: "watermelon",
    name: "Tarvuz sharbati",
    description: "Saraton tushida topilgan salqin soya.",
    price: pendingPrice,
    category: "juice",
  },
  {
    id: "mango",
    name: "Mango fresh",
    description: "Olis janubning asaldek quyuq nafasi.",
    price: pendingPrice,
    category: "juice",
  },
  {
    id: "lemonmint",
    name: "Limon va yalpiz",
    description: "Nordon tiniqlik va yalpizning yengil shabadasi.",
    price: pendingPrice,
    category: "juice",
  },
];

const garnish = (name: string) => `/images/drinks/garnish/${name}.webp`;

export const showcase: readonly ShowcaseDrink[] = [
  {
    id: "latte",
    backdrop: "Latte",
    lettering: ["Muzli", "latte"],
    surface: { centerX: 360, centerY: 640, radius: 160 },
    trace: "#4a2410",
    notes: [
      { title: "Mayin qahva", detail: "Sekin qovurilgan arabika", side: "right" },
      { title: "Muzdek tetiklik", detail: "Yirik va tiniq muz bo‘laklari", side: "left" },
    ],
    garnish: [
      { image: garnish("bean-2"), size: 7, x: -37, y: -24, rotate: -20, depth: 0.5 },
      { image: garnish("bean-5"), size: 8, x: 33, y: 24, rotate: 35, depth: 0.8 },
      { image: garnish("bean-3"), size: 5.5, x: 27, y: -30, rotate: 80, depth: 0.3, behind: true },
      { image: garnish("bean-5"), size: 17, x: 63, y: 32, rotate: -60, depth: 1.4, soft: true },
    ],
  },
  {
    id: "caramel",
    backdrop: "Karamel",
    lettering: ["Karamelli", "qahva"],
    surface: { centerX: 360, centerY: 626, radius: 160 },
    trace: "#75390c",
    notes: [
      { title: "Maxsus MONDI retsepti", detail: "Qo‘lda eritilgan karamel", side: "left" },
      { title: "Baxmal ko‘pik", detail: "Iliq sutdan yengil qatlam", side: "right" },
    ],
    garnish: [
      { image: garnish("bean-5"), size: 7.5, x: 35, y: -8, rotate: 15, depth: 0.6 },
      { image: garnish("bean-2"), size: 6, x: -29, y: -32, rotate: 70, depth: 0.3, behind: true },
      { image: garnish("bean-1"), size: 6, x: -36, y: 16, rotate: -30, depth: 0.7 },
      { image: garnish("bean-2"), size: 18, x: 63, y: 32, rotate: 110, depth: 1.4, soft: true },
    ],
  },
  {
    id: "orange",
    backdrop: "Apelsin",
    lettering: ["Apelsin", "sharbati"],
    surface: { centerX: 360, centerY: 712, radius: 160 },
    trace: "#a84300",
    notes: [
      { title: "Tabiiy apelsin", detail: "Bir tomchi ham shakar qo‘shilmagan", side: "left" },
      { title: "Tong quyoshi", detail: "Buyurtma bilan birga siqiladi", side: "right" },
    ],
    garnish: [
      { image: garnish("orange-slice"), size: 17, x: -40, y: 22, rotate: -18, depth: 0.7 },
      { image: garnish("orange-slice"), size: 11, x: 37, y: -30, rotate: 40, depth: 0.35, behind: true },
      { image: garnish("orange-slice"), size: 30, x: 66, y: 34, rotate: 70, depth: 1.4, soft: true },
    ],
  },
  {
    id: "strawberry",
    backdrop: "Qulupnay",
    lettering: ["Qulupnay", "sharbati"],
    surface: { centerX: 360, centerY: 574, radius: 170 },
    trace: "#840c12",
    notes: [
      { title: "Yangi uzilgan qulupnay", detail: "Tongda terilib, kunduzi tortilgan", side: "right" },
      { title: "Ilk yoz shirinligi", detail: "Pishgan mevaning o‘z ta’mi", side: "left" },
    ],
    garnish: [
      { image: garnish("strawberry"), size: 17, x: -38, y: 20, rotate: -35, depth: 0.7 },
      { image: garnish("strawberry"), size: 10, x: 36, y: -28, rotate: 60, depth: 0.35, behind: true },
      { image: garnish("strawberry"), size: 32, x: 66, y: 34, rotate: 15, depth: 1.4, soft: true },
    ],
  },
  {
    id: "mango",
    backdrop: "Mango",
    lettering: ["Mango", "fresh"],
    surface: { centerX: 360, centerY: 640, radius: 162 },
    trace: "#9c5200",
    notes: [
      { title: "Asaldek mango", detail: "Faqat to‘liq pishgan mevalardan", side: "left" },
      { title: "Baxmal quyuqlik", detail: "Mag‘zi bilan birga ko‘pirtirilgan", side: "right" },
    ],
    garnish: [
      { image: garnish("mango"), size: 25, x: 39, y: 22, rotate: 8, depth: 0.7 },
      { image: garnish("mango"), size: 13, x: -36, y: -28, rotate: -30, depth: 0.35, behind: true },
      { image: garnish("mango"), size: 38, x: -68, y: -34, rotate: 24, depth: 1.4, soft: true },
    ],
  },
];

export const findDrink = (id: string) => {
  const drink = drinks.find((item) => item.id === id);
  if (!drink) throw new Error(`Unknown drink: ${id}`);
  return drink;
};
