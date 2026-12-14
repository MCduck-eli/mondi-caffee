import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { drinkCategories, drinks } from "@/lib/drinks";

export function DrinksMenu() {
  return (
    <section
      id="drinks-menu"
      aria-label="Ichimliklar ro‘yxati"
      className="bg-sky px-5 py-24 md:px-10 md:py-36"
    >
      <div className="space-y-24 md:space-y-36">
        {drinkCategories.map((category) => (
          <div key={category.id}>
            <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-[14ch] font-display text-[2.6rem] leading-[1.04] tracking-[-0.015em] md:text-[clamp(3rem,5.4vw,6rem)]">
                {category.title}
              </h2>
              <p className="max-w-xs text-lg leading-relaxed text-ink-soft">
                {category.description}
              </p>
            </Reveal>
            <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 md:mt-14 md:grid-cols-3 lg:grid-cols-5">
              {drinks
                .filter((drink) => drink.category === category.id)
                .map((drink, index) => (
                  <li key={drink.id}>
                    <Reveal delay={index * 0.06} className="group">
                      <div className="relative aspect-4/5">
                        <Image
                          src={`/images/drinks/${drink.id}/final.webp`}
                          alt={`${drink.name}, shaffof stakanda`}
                          fill
                          sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw"
                          className="origin-bottom object-cover object-bottom transition-transform duration-[1200ms] ease-soft group-hover:-rotate-3 group-hover:scale-[1.05]"
                        />
                      </div>
                      <h3 className="mt-4 font-display text-xl leading-tight md:text-2xl">
                        {drink.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft md:text-base">
                        {drink.description}
                      </p>
                      <p className="mt-3 text-sm">{drink.price}</p>
                    </Reveal>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
