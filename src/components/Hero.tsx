import { ArrowDown, MapPin } from "lucide-react";
import { HERO_STATS, PROFILE } from "@/data/content";

export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-stroke bg-bg pt-12 pb-16 sm:pt-20 sm:pb-24"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col items-center px-5 text-center sm:px-8 lg:px-12">
        <div className="mb-6 flex flex-wrap items-center justify-center gap-3.5">
          <img
            src="/images/Vinícius_Azeredo_Img.webp"
            alt="Retrato de Vinícius Azeredo"
            width={72}
            height={72}
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            className="h-16 w-16 sm:h-[72px] sm:w-[72px] shrink-0 rounded-full border border-white/25 object-cover"
          />

          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#32516F] bg-[#101A24] px-4 py-2 text-xs sm:text-sm font-medium text-[#B8D4F0]">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 shrink-0 rounded-full bg-emerald-400"
            />
            <span>{PROFILE.role}</span>
          </div>
        </div>

        <h1
          id="hero-heading"
          className="max-w-4xl break-words font-display text-4xl sm:text-6xl md:text-7xl font-bold leading-[1.03] tracking-tight text-text-primary"
        >
          {PROFILE.name}
        </h1>

        <p className="mt-5 max-w-[58ch] text-base sm:text-lg leading-relaxed text-[#E4E4E7]">
          Designer com 5+ anos de experiência, sendo 3 em UX/UI e Product Design
          para produtos digitais e e-commerces. Levo projetos da pesquisa e
          prototipagem no Figma à análise no Clarity e entrega em produção.
        </p>

        <p className="mt-4 inline-flex flex-wrap items-center justify-center gap-1.5 text-xs sm:text-sm font-medium text-[#D4D4D8]">
          <MapPin className="h-4 w-4 shrink-0 text-[#9BC0E6]" aria-hidden="true" />
          <span>{PROFILE.availability}.</span>
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => scrollTo("work")}
            className="ui-press group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-text-primary px-6 py-3.5 text-sm font-semibold text-bg hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC] focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <span>Explorar Cases</span>
            <ArrowDown
              className="h-4 w-4 transition-transform duration-150 ease-out-ui group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => scrollTo("contact")}
            className="ui-press inline-flex min-h-[44px] items-center gap-2 rounded-full border border-stroke bg-surface px-6 py-3.5 text-sm font-medium text-text-primary hover:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC] focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <span>Fale comigo</span>
          </button>
        </div>

        <ul
          aria-label="Principais indicadores de impacto"
          className="mt-14 grid w-full grid-cols-1 divide-y divide-stroke border-t border-b border-stroke text-left md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {HERO_STATS.map((stat) => (
            <li
              key={stat.value}
              className="min-w-0 py-6 md:px-7 md:first:pl-0 md:last:pr-0"
            >
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#9BC0E6]">
                {stat.value}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {stat.label}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
