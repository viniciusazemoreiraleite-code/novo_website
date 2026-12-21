import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/content";

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: PROFILE.linkedin },
  { label: "Behance", href: PROFILE.behance },
  { label: "Currículo PDF", href: PROFILE.resumePdf },
];

export function ContactFooter() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-stroke bg-bg pt-16 pb-10 md:pt-20 md:pb-12"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col items-center px-5 text-center sm:px-8 lg:px-12">
        <h2 className="max-w-2xl break-words font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text-primary">
          Vamos conversar sobre o seu produto
        </h2>
        <p className="mt-3 max-w-[52ch] text-sm sm:text-base text-muted">
          {PROFILE.availability}.
        </p>

        <a
          href={`mailto:${PROFILE.email}`}
          className="ui-press group mt-8 inline-flex min-h-[44px] max-w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-surface px-5 py-3.5 text-sm sm:px-6 sm:py-4 sm:text-base font-semibold text-text-primary hover:border-[#89AACC] hover:text-[#9BC0E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC] focus-visible:ring-offset-2 focus-visible:ring-offset-bg break-all sm:break-normal"
        >
          <span>{PROFILE.email}</span>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 transition-transform duration-150 ease-out-ui group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>

      <div className="mx-auto mt-14 flex max-w-[1200px] flex-col items-center justify-between gap-4 border-t border-stroke px-5 pt-8 sm:flex-row sm:px-8 lg:px-12">
        <nav aria-label="Links sociais" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 sm:justify-start">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1 rounded-full px-2 text-sm font-medium text-[#D4D4D8] transition-colors duration-150 hover:text-[#9BC0E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC] focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ))}
        </nav>

        <p className="text-xs sm:text-sm text-[#D4D4D8]">
          © 2026 {PROFILE.name}, {PROFILE.city}
        </p>
      </div>
    </footer>
  );
}
