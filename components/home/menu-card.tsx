import Image from "next/image";
import type { MenuItem } from "@/lib/menu";

type MenuCardProps = {
  item: MenuItem;
  mediaClassName: string;
  sizes: string;
};

export function MenuCard({ item, mediaClassName, sizes }: MenuCardProps) {
  const isCutout = item.presentation === "cutout";

  return (
    <article className="group @container">
      <div className={`relative overflow-hidden ${isCutout ? "bg-sky" : "bg-mist"} ${mediaClassName}`}>
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes={sizes}
          className={`transition-transform duration-[1400ms] ease-soft group-hover:scale-[1.04] ${
            isCutout ? "object-contain p-[9%]" : "object-cover"
          }`}
        />
      </div>
      <div className="mt-5 flex flex-col gap-x-8 gap-y-2 @sm:flex-row @sm:items-baseline @sm:justify-between">
        <h3 className="font-display text-3xl tracking-[-0.01em] md:text-4xl">{item.name}</h3>
        <p className="shrink-0 text-sm text-ink-soft">{item.price}</p>
      </div>
      <p className="mt-2 max-w-md leading-relaxed text-ink-soft">{item.description}</p>
    </article>
  );
}
