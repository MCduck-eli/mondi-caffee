import Image from "next/image";
import { Parallax } from "@/components/ui/parallax";
import { ParallaxPhoto } from "@/components/ui/parallax-photo";
import { Reveal } from "@/components/ui/reveal";

export function Philosophy() {
  return (
    <section id="about" className="overflow-hidden px-5 pt-28 pb-16 md:px-10 md:pt-44 md:pb-20">
      <Reveal>
        <h2 className="max-w-[17ch] font-display text-[2.6rem] leading-[1.04] tracking-[-0.015em] md:text-[clamp(3.5rem,6.6vw,7rem)]">
          Oz narsa, lekin <em>go‘zal</em>. Va undan bahra olishga yetarli vaqt.
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-14 md:mt-28 md:grid-cols-12 md:gap-10">
        <Reveal className="order-2 self-end md:order-1 md:col-span-4 lg:col-span-3 lg:col-start-2">
          <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
            <p>
              MONDI oddiy bir ishonchdan boshlangan: mehr bilan tuzilgan qisqa menyu eng uzunidan ham ko‘proq narsa ayta oladi.
            </p>
            <p>
              Shuning uchun nonni tongda yopamiz, go‘shtni buyurtma bilan pishiramiz, qahvani shoshmay quyamiz. Likopchada tasodifiy narsa bo‘lmaydi.
            </p>
          </div>
        </Reveal>

        <div className="relative order-1 md:order-2 md:col-span-7 md:col-start-6">
          <ParallaxPhoto
            src="/images/photos/milk-pour.jpg"
            alt="Qo‘ldagi muzli qahva stakaniga sovuq sut quyilmoqda"
            sizes="(min-width: 768px) 58vw, 100vw"
            className="aspect-[4/5] md:aspect-[5/6]"
          />
          <Parallax
            distance={28}
            className="absolute -bottom-12 -left-3 w-[46%] md:-bottom-20 md:-left-[18%] md:w-[44%]"
          >
            <Image
              src="/images/burger/tomato.webp"
              alt=""
              width={958}
              height={546}
              sizes="(min-width: 768px) 26vw, 46vw"
              className="h-auto w-full -rotate-12"
            />
          </Parallax>
        </div>
      </div>
    </section>
  );
}
