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
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9BC0E6]">
          Vamos Conversar
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text-primary">
          Procurando um Product Designer focado em conversão?
        </h2>

        <a
          href={`mailto:${PROFILE.email}`}
          className="group mt-8 inline-flex max-w-full items-center gap-2 rounded-full border border-stroke bg-surface px-6 py-4 text-sm sm:text-base font-medium text-text-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-[#89AACC] hover:text-[#9BC0E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC] focus-visible:ring-offset-2 focus-visible:ring-offset-bg break-all sm:break-normal"
        >
          <span>{PROFILE.email}</span>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>

      <div className="mx-auto mt-14 flex max-w-[1200px] flex-col items-center justify-between gap-4 border-t border-stroke px-5 pt-8 sm:flex-row sm:px-8 lg:px-12">
        <nav aria-label="Links sociais" className="flex flex-wrap items-center gap-6">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-muted transition-colors duration-200 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC] focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ))}
        </nav>

        <p className="text-xs sm:text-sm text-muted">
          © 2026 {PROFILE.name} · {PROFILE.city} · {PROFILE.availability}
        </p>
      </div>
    </footer>
  );
}
