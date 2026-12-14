import { MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/site";

const termClass = "text-sm text-ink/75";
const valueClass = "mt-2 font-display text-2xl leading-snug md:text-3xl";

export function Visit() {
  return (
    <section id="contact" className="bg-sky-bright">
      <div className="grid lg:grid-cols-2">
        <div className="px-5 py-24 md:px-10 md:py-32">
          <Reveal>
            <h2 className="font-display text-[3.4rem] leading-[0.98] tracking-[-0.02em] md:text-[clamp(4rem,7.6vw,8rem)]">
              Keling, <em className="block">boringizcha.</em>
            </h2>
          </Reveal>
          <Reveal className="mt-14 md:mt-24" delay={0.1}>
            <dl className="grid gap-10 sm:grid-cols-2">
              <div>
                <dt className={termClass}>Manzil</dt>
                <dd className={valueClass}>
                  {site.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className={termClass}>Telefon</dt>
                <dd className={valueClass}>{site.phone}</dd>
              </div>
              {site.hours.map((slot) => (
                <div key={slot.days}>
                  <dt className={termClass}>{slot.days}</dt>
                  <dd className={valueClass}>{slot.time}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="relative min-h-[22rem] overflow-hidden bg-sky lg:min-h-0">
          {site.mapEmbedUrl ? (
            <iframe
              src={site.mapEmbedUrl}
              title={`${site.name} xaritada`}
              loading="lazy"
              className="absolute inset-0 size-full border-0"
            />
          ) : (
            <>
              <svg
                aria-hidden
                viewBox="0 0 800 800"
                preserveAspectRatio="xMidYMid slice"
                className="absolute inset-0 size-full fill-none stroke-white"
              >
                <path strokeWidth="26" d="M-20 610 C 180 560 260 420 400 400 S 640 300 820 180" />
                <path strokeWidth="14" d="M250 -20 C 280 180 330 300 400 400 S 560 640 590 820" />
                <path strokeWidth="8" d="M-20 250 L 310 245 M 120 -20 L 170 590 M 480 -20 L 520 345 M 660 270 L 730 820 M 455 480 L 820 430 M -20 740 L 560 720 M 330 440 L 290 820" />
              </svg>
              <div className="absolute inset-0 grid place-items-center">
                <div className="flex flex-col items-center gap-3">
                  <span className="grid size-14 place-items-center rounded-full bg-ink text-white">
                    <MapPin aria-hidden strokeWidth={1.5} />
                  </span>
                  <p className="bg-white px-3 py-1 text-sm">Xarita tez orada qo‘shiladi</p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
