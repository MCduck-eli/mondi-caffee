import { ParallaxPhoto } from "@/components/ui/parallax-photo";
import { Reveal } from "@/components/ui/reveal";

export function Experience() {
  return (
    <section id="experience" className="overflow-hidden bg-mist py-28 md:py-44">
      <div className="grid md:grid-cols-12 md:gap-10">
        <ParallaxPhoto
          src="/images/photos/dining-room.jpg"
          alt="To‘qima chiroqlar, oq stullar va yashil o‘simliklar bilan bezatilgan quyoshli zal"
          sizes="(min-width: 768px) 58vw, 92vw"
          className="mr-8 aspect-[4/5] md:col-span-7 md:mr-0 md:aspect-[6/7]"
        />
        <div className="flex flex-col justify-between px-5 pt-14 md:col-span-5 md:pt-0 md:pr-10 md:pl-0">
          <Reveal className="relative z-10 md:-ml-[34%]">
            <h2 className="font-display text-[3.4rem] leading-[0.98] tracking-[-0.02em] md:pt-[18%] md:text-[clamp(4rem,8.6vw,9rem)]">
              Bir oz <em className="block md:pl-[16%]">qoling.</em>
            </h2>
          </Reveal>
          <Reveal className="mt-10 max-w-sm md:mt-0 md:ml-auto">
            <p className="text-lg leading-relaxed text-ink-soft">
              Och rangli yog‘och, ochiq derazalar va suhbat tugagunicha sizniki bo‘lgan stol. Bu xona shoshmaslik uchun yaratilgan, bemalol o‘tiring.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mt-16 px-5 md:mt-28 md:grid md:grid-cols-12 md:gap-10 md:px-10">
        <Reveal className="md:col-span-9 md:col-start-4">
          <figure>
            <ParallaxPhoto
              src="/images/photos/quiet-corner.jpg"
              alt="Sokin, och havorang xonadagi dumaloq oq stollar va egma yog‘och stullar"
              sizes="(min-width: 768px) 75vw, 100vw"
              className="aspect-[4/3] md:aspect-[16/9]"
            />
            <figcaption className="mt-4 text-sm text-ink-soft">
              Sokin burchak. Soat o‘ngacha ayniqsa go‘zal.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
