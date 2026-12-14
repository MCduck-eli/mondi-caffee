import { ArrowUpRight } from "lucide-react";
import { navigation, site, socialLinks } from "@/lib/site";

const linkClass =
  "underline decoration-transparent underline-offset-4 transition-colors duration-300 hover:decoration-ink";

export function SiteFooter() {
  return (
    <footer className="overflow-hidden bg-white px-5 pt-20 md:px-10 md:pt-28">
      <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <p className="max-w-xs font-display text-2xl leading-snug">
          Ta’mdan ham ortiq. <em>Yodda qoladigan lahza.</em>
        </p>
        <nav aria-label="Quyi menyu">
          <ul className="space-y-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <address className="space-y-2 not-italic">
          {site.address.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <p>{site.phone}</p>
        </address>
        <ul className="space-y-2">
          {socialLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 ${linkClass}`}
              >
                {item.label}
                <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-16 text-sm text-ink-soft">
        © {site.year} {site.name}. Barcha huquqlar himoyalangan.
      </p>
      <p
        aria-hidden
        className="mt-6 -mb-[2.5vw] text-center font-display text-[25.5vw] leading-[0.8] tracking-[-0.02em] text-sky select-none"
      >
        {site.name}
      </p>
    </footer>
  );
}
