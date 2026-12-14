"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { CtaLink } from "@/components/ui/cta-link";
import { navigation, site } from "@/lib/site";
import { MobileMenu } from "./mobile-menu";

export function SiteHeader() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    const home = document.getElementById("home");
    const pastHome = home ? current >= home.offsetHeight - 80 : current > 80;
    setSolid(pastHome);
    setHidden(pastHome && current > previous);
  });

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition duration-700 ease-soft has-focus-visible:translate-y-0 ${
        solid ? "bg-white" : "bg-transparent"
      } ${hidden ? "-translate-y-full" : "translate-y-0"}`}
    >
      <div className="grid h-18 grid-cols-[1fr_auto] items-center px-5 md:h-20 md:grid-cols-[auto_1fr_auto] lg:grid-cols-[1fr_auto_1fr] md:px-10">
        <a href="#home" className="w-fit font-display text-2xl tracking-[0.02em]">
          {site.name}
        </a>

        <nav aria-label="Asosiy menyu" className="hidden justify-self-center md:block">
          <ul className="flex gap-5 text-sm whitespace-nowrap lg:gap-9">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative block py-2 after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-ink after:transition-transform after:duration-500 after:ease-soft hover:after:origin-left hover:after:scale-x-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden justify-self-end whitespace-nowrap md:block">
          <CtaLink href="#menu">Menyuni ko‘rish</CtaLink>
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}
