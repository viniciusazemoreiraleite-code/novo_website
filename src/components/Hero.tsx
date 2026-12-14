import { ArrowDown } from "lucide-react";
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
      className="relative overflow-hidden border-b border-stroke bg-bg pt-12 pb-16 sm:pt-16 sm:pb-24"
    >
      <div
        aria-hidden="true"
        className="hero-ambient-glow pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-center px-5 text-center sm:px-8 lg:px-12">
        <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
          <img
            src="/images/Vinícius_Azeredo_Img.webp"
            alt="Retrato de Vinícius Azeredo"
            width={56}
            height={56}
            fetchPriority="high"
            decoding="async"
            className="h-14 w-14 shrink-0 rounded-full border border-white/20 object-cover shadow-lg"
          />
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#2A4158] bg-[#101820] px-4 py-2 text-xs sm:text-sm font-medium text-[#A9C7E6]">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 shrink-0 rounded-full bg-emerald-400"
            />
            <span>{PROFILE.availability}</span>
          </div>
        </div>

        <h1
          id="hero-heading"
          className="max-w-full break-words font-display text-4xl sm:text-6xl md:text-7xl font-bold leading-[1.02] tracking-tight text-text-primary"
        >
          {PROFILE.name}
        </h1>

        <p className="mt-5 max-w-2xl text-lg sm:text-xl md:text-2xl font-medium leading-relaxed text-[#E4E4E7]">
          Product Designer com {PROFILE.yearsExperience} de experiência focado em
          e-commerce, CRO e produtos digitais de alta conversão.
        </p>

        <p className="mt-3 max-w-xl text-sm sm:text-base text-muted">
          Do discovery ao deploy: pesquisa competitiva, prototipagem no Figma,
          análise comportamental no Microsoft Clarity e entrega em produção.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => scrollTo("work")}
            className="group inline-flex items-center gap-2 rounded-full bg-text-primary px-6 py-3.5 text-sm font-semibold text-bg transition-all duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC] focus-visible:ring-offset-2 focus-visible:ring-offset-bg active:translate-y-0"
          >
            <span>Explorar Cases</span>
            <ArrowDown
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => scrollTo("contact")}
            className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-6 py-3.5 text-sm font-medium text-text-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC] focus-visible:ring-offset-2 focus-visible:ring-offset-bg active:translate-y-0"
          >
            <span>Fale comigo</span>
          </button>
        </div>

        <ul
          aria-label="Principais indicadores de impacto"
          className="mt-12 grid w-full grid-cols-1 gap-4 text-left md:grid-cols-3"
        >
          {HERO_STATS.map((stat) => (
            <li
              key={stat.value}
              className="min-w-0 rounded-2xl border border-stroke bg-surface p-6 transition-colors duration-200 hover:border-white/25"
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
