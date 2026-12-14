import { useState, type MouseEvent } from "react";
import { ArrowUpRight, Briefcase, GraduationCap, Wrench } from "lucide-react";
import {
  COURSES,
  EDUCATION,
  EXPERIENCE_ITEMS,
  PROFILE,
  TOOLS,
} from "@/data/content";

function StackTiltCard({ label }: { label: string }) {
  const [transform, setTransform] = useState<string | undefined>(undefined);

  const handleMouseMove = (e: MouseEvent<HTMLLIElement>) => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateX = (-py * 8).toFixed(2);
    const rotateY = (px * 8).toFixed(2);
    setTransform(
      `perspective(420px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`
    );
  };

  const handleMouseLeave = () => {
    setTransform(undefined);
  };

  return (
    <li
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={transform ? { transform } : undefined}
      className="cursor-default select-none rounded-xl border border-stroke bg-bg px-3.5 py-2 text-xs sm:text-sm font-medium text-text-primary transition-[transform,border-color,color] duration-200 ease-out hover:border-[#89AACC]/60 hover:text-[#9BC0E6]"
    >
      {label}
    </li>
  );
}

export function ExperienceAndTools() {
  return (
    <section
      id="experiencia"
      aria-labelledby="experience-heading"
      className="overflow-x-clip border-t border-stroke bg-bg py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9BC0E6]">
              Trajetória &amp; Stack
            </p>
            <h2
              id="experience-heading"
              className="mt-3 break-words font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text-primary"
            >
              Experiência Profissional &amp; Ferramentas
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-muted">
              Histórico profissional, formação acadêmica, cursos e as
              ferramentas que uso no dia a dia para tirar produtos do papel.
            </p>
          </div>

          <a
            href={PROFILE.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] self-start items-center gap-2 rounded-full border border-stroke bg-surface px-5 py-2.5 text-sm font-medium text-text-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-[#89AACC] hover:text-[#9BC0E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC] focus-visible:ring-offset-2 focus-visible:ring-offset-bg sm:self-auto"
          >
            <span>Baixar currículo (PDF)</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mb-10">
          <div className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9BC0E6]">
            <Briefcase className="h-4 w-4" aria-hidden="true" />
            <span>Experiência Profissional</span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {EXPERIENCE_ITEMS.map((exp) => (
              <article
                key={`${exp.company}-${exp.period}`}
                className="flex min-w-0 flex-col justify-between rounded-2xl border border-stroke bg-surface p-6 transition-colors duration-200 hover:border-white/25"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9BC0E6]">
                      {exp.company}
                    </span>
                    <span className="rounded-full border border-stroke bg-bg px-3 py-1 text-xs text-muted">
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-text-primary">
                    {exp.role}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {exp.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 overflow-hidden rounded-2xl border border-stroke bg-surface p-6 md:p-7 lg:col-span-6">
            <div className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9BC0E6]">
              <Wrench className="h-4 w-4" aria-hidden="true" />
              <span>Stack de Produto &amp; Design</span>
            </div>

            <ul className="flex flex-wrap gap-2.5">
              {TOOLS.map((tool) => (
                <StackTiltCard key={tool} label={tool} />
              ))}
            </ul>
          </div>

          <div className="min-w-0 rounded-2xl border border-stroke bg-surface p-6 md:p-7 lg:col-span-6">
            <div className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9BC0E6]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Formação &amp; Cursos</span>
            </div>

            <div className="rounded-xl border border-stroke bg-bg p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-[0.16em] text-muted">
                  Graduação
                </span>
                <span className="text-xs font-medium text-[#9BC0E6]">
                  {EDUCATION.year}
                </span>
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-text-primary">
                {EDUCATION.degree}
              </h3>
              <p className="mt-0.5 text-sm text-muted">
                {EDUCATION.institution}
              </p>
            </div>

            <ul className="mt-5 divide-y divide-stroke">
              {COURSES.map((course) => (
                <li
                  key={course.title}
                  className="flex items-center justify-between gap-4 py-2.5 text-sm"
                >
                  <span className="text-text-primary">{course.title}</span>
                  <span className="shrink-0 font-mono text-xs text-muted">
                    {course.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
