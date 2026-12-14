import { ArrowDownRight } from "lucide-react";

type CtaLinkProps = {
  href: string;
  children: string;
};

export function CtaLink({ href, children }: CtaLinkProps) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-3 rounded-full bg-ink py-1.5 pr-1.5 pl-5 text-sm font-medium text-white transition-transform duration-500 ease-soft active:scale-[0.97]"
    >
      {children}
      <span className="grid size-8 place-items-center rounded-full bg-sky text-ink transition duration-500 ease-soft group-hover:rotate-45 group-hover:bg-white">
        <ArrowDownRight aria-hidden className="size-4" strokeWidth={1.75} />
      </span>
    </a>
  );
}
