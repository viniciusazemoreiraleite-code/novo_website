import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Briefcase, GraduationCap, Wrench } from "lucide-react";
import {
  COURSES,
  EDUCATION,
  EXPERIENCE_ITEMS,
  PROFILE,
  TOOL_GROUPS,
} from "@/data/content";

export function ExperienceAndTools() {
  return (
    <section
      id="experiencia"
      aria-labelledby="experience-heading"
      className="overflow-x-clip border-t border-stroke bg-bg py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="min-w-0">
            <h2
              id="experience-heading"
              className="break-words font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text-primary"
            >
              Experiência e ferramentas
            </h2>
            <p className="mt-3 max-w-[58ch] text-sm sm:text-base text-muted">
              Empresas por onde passei, formação acadêmica e ferramentas do meu
              dia a dia.
            </p>
          </div>

          <a
            href={PROFILE.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="ui-press inline-flex min-h-[44px] shrink-0 self-start items-center gap-2 whitespace-nowrap rounded-full border border-stroke bg-surface px-5 py-2.5 text-sm font-medium text-text-primary hover:border-[#89AACC] hover:text-[#9BC0E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC] focus-visible:ring-offset-2 focus-visible:ring-offset-bg sm:self-auto"
          >
            <span>Baixar currículo (PDF)</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="mb-14">
          <div className="mb-6 flex items-center gap-2 text-sm font-semibold text-text-primary">
            <Briefcase className="h-4 w-4 text-[#9BC0E6]" aria-hidden="true" />
            <span>Experiência profissional</span>
          </div>

          <div className="divide-y divide-stroke border-t border-b border-stroke">
            {EXPERIENCE_ITEMS.map((exp) => (
              <article
                key={`${exp.company}-${exp.period}`}
                className={`grid grid-cols-1 gap-4 py-7 lg:grid-cols-12 lg:gap-8 ${
                  exp.highlight ? "border-l-2 border-l-[#9BC0E6] pl-5 sm:pl-6" : ""
                }`}
              >
                <div className="lg:col-span-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-[#9BC0E6]">
                      {exp.company}
                    </span>
                    {exp.highlight && (
                      <span className="rounded-md border border-[#32516F] bg-[#101A24] px-2 py-0.5 text-xs font-medium text-[#B8D4F0]">
                        Produto e CRO
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs font-medium text-muted">
                    {exp.period}
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <h3
                    className={`font-display font-bold text-text-primary ${
                      exp.highlight ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
                    }`}
                  >
                    {exp.role}
                  </h3>

                  <p className="mt-2.5 max-w-[64ch] text-sm leading-relaxed text-muted">
                    {exp.description}
                  </p>

                  {exp.caseSlug && (
                    <div className="mt-4">
                      <Link
                        to={`/case/${exp.caseSlug}`}
                        className="group inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-[#9BC0E6] transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC]"
                      >
                        <span>Ver estudo de caso</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-150 ease-out-ui group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="min-w-0 overflow-hidden rounded-2xl border border-stroke bg-surface p-6 md:p-7 lg:col-span-7">
            <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-text-primary">
              <Wrench className="h-4 w-4 text-[#9BC0E6]" aria-hidden="true" />
              <span>Ferramentas por disciplina</span>
            </div>

            <div className="space-y-5">
              {TOOL_GROUPS.map((group) => (
                <div
                  key={group.category}
                  className="border-b border-stroke pb-5 last:border-b-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-text-primary">
                      {group.category}
                    </h3>
                    <span className="text-xs text-muted">{group.context}</span>
                  </div>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {group.items.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-lg border border-stroke bg-bg px-3 py-1.5 text-xs font-medium text-[#E4E4E7]"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="min-w-0 rounded-2xl border border-stroke bg-surface p-6 md:p-7 lg:col-span-5">
            <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-text-primary">
              <GraduationCap className="h-4 w-4 text-[#9BC0E6]" aria-hidden="true" />
              <span>Formação e cursos</span>
            </div>

            <div className="rounded-xl border border-stroke bg-bg p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-muted">
                  Graduação
                </span>
                <span className="text-xs font-semibold text-[#9BC0E6]">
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
                  <span className="shrink-0 text-xs tabular-nums text-muted">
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
