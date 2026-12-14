import { Reveal } from "@/components/ui/reveal";
import { signatureMenu } from "@/lib/menu";
import { MenuCard } from "./menu-card";

const placements = [
  {
    column: "md:col-span-7",
    media: "aspect-square md:aspect-[7/6]",
    sizes: "(min-width: 768px) 58vw, 100vw",
  },
  {
    column: "md:col-span-4 md:col-start-9 md:mt-40",
    media: "aspect-[4/5]",
    sizes: "(min-width: 768px) 33vw, 100vw",
  },
  {
    column: "md:col-span-4 md:col-start-2",
    media: "aspect-[4/5]",
    sizes: "(min-width: 768px) 33vw, 100vw",
  },
  {
    column: "md:col-span-6 md:col-start-7 md:mt-24",
    media: "aspect-[4/5] md:aspect-square",
    sizes: "(min-width: 768px) 50vw, 100vw",
  },
];

export function SignatureMenu() {
  return (
    <section id="menu" className="px-5 py-24 md:px-10 md:pt-32 md:pb-44">
      <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 className="font-display text-[2.6rem] leading-[1.04] tracking-[-0.015em] md:text-[clamp(3.5rem,6.6vw,7rem)]">
          Qisqa ro‘yxat
        </h2>
        <p className="max-w-sm text-lg leading-relaxed text-ink-soft">
          Tanishuv uchun to‘rtta maxsus taom. Har biri o‘z o‘rniga munosib, hech biri ortiqcha urinmaydi.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-x-10 gap-y-16 md:mt-20 md:grid-cols-12 md:gap-y-24">
        {signatureMenu.map((item, index) => {
          const placement = placements[index % placements.length];
          return (
            <Reveal key={item.name} className={placement.column}>
              <MenuCard item={item} mediaClassName={placement.media} sizes={placement.sizes} />
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
