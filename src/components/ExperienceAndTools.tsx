import { motion } from "framer-motion";
import { ArrowUpRight, GraduationCap, Wrench, Briefcase } from "lucide-react";
import {
  COURSES,
  EDUCATION,
  EXPERIENCE_ITEMS,
  PRACTICE_AREAS,
  PROFILE,
  TOOLS,
} from "@/data/content";

export function ExperienceAndTools() {
  return (
    <section
      id="experiencia"
      className="border-t border-stroke bg-bg py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6 md:mb-16"
        >
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">
                Trajetória &amp; Stack
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-text-primary">
              Experiências &amp;{" "}
              <span className="font-display italic font-normal">
                ferramentas
              </span>
            </h2>
            <p className="mt-3 max-w-lg text-sm md:text-base text-muted">
              Histórico profissional, formação, cursos e as ferramentas que
              utilizo no dia a dia para tirar produtos do papel.
            </p>
          </div>

          <a
            href={PROFILE.resumePdf}
            target="_blank"
            rel="noreferrer"
            className="group relative inline-flex self-start sm:self-auto rounded-full transition-transform duration-300 hover:scale-105"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <span className="relative z-10 inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-5 py-2.5 text-sm text-text-primary transition-colors duration-300 group-hover:border-transparent">
              <span>Baixar currículo (PDF)</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </motion.div>
        <div className="mb-12 md:mb-16">
          <div className="mb-6 flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] text-[#89AACC]">
            <Briefcase className="h-3.5 w-3.5" />
            <span>Experiência Profissional</span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {EXPERIENCE_ITEMS.map((exp, idx) => (
              <motion.article
                key={`${exp.company}-${exp.period}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.75,
                  delay: idx * 0.08,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                viewport={{ once: true, margin: "-60px" }}
                className="flex flex-col justify-between rounded-3xl border border-stroke bg-surface/40 p-6 md:p-7 transition-colors duration-300 hover:bg-surface hover:border-white/15"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#89AACC]">
                      {exp.company}
                    </span>
                    <span className="rounded-full border border-stroke bg-bg px-3 py-1 text-[11px] text-muted">
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display italic text-2xl sm:text-3xl text-text-primary">
                    {exp.role}
                  </h3>

                  <p className="mt-3 text-sm text-muted leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-6 rounded-3xl border border-stroke bg-surface/40 p-6 md:p-8"
          >
            <div className="mb-6 flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] text-[#89AACC]">
              <GraduationCap className="h-4 w-4" />
              <span>Formação &amp; Cursos</span>
            </div>
            <div className="rounded-2xl border border-stroke bg-bg/70 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] uppercase tracking-[0.2em] text-muted">
                  Graduação
                </span>
                <span className="text-xs text-[#89AACC]">{EDUCATION.year}</span>
              </div>
              <h4 className="mt-1.5 font-display italic text-2xl text-text-primary">
                {EDUCATION.degree}
              </h4>
              <p className="mt-0.5 text-xs sm:text-sm text-muted">
                {EDUCATION.institution}
              </p>
            </div>
            <div className="mt-6">
              <span className="text-[11px] uppercase tracking-[0.2em] text-muted">
                Cursos &amp; Especializações
              </span>
              <ul className="mt-3 divide-y divide-stroke">
                {COURSES.map((course) => (
                  <li
                    key={course.title}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <span className="text-text-primary/90">{course.title}</span>
                    <span className="shrink-0 font-mono text-xs text-muted">
                      {course.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.1,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-6 flex flex-col justify-between rounded-3xl border border-stroke bg-surface/40 p-6 md:p-8"
          >
            <div>
              <div className="mb-6 flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] text-[#89AACC]">
                <Wrench className="h-3.5 w-3.5" />
                <span>Áreas de Atuação &amp; Ferramentas</span>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-muted">
                  Áreas de atuação
                </span>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {PRACTICE_AREAS.map((area) => (
                    <span
                      key={area}
                      className="rounded-full border border-[#89AACC]/35 bg-bg/80 px-4 py-2 text-xs sm:text-sm font-medium text-text-primary"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-8">
                <span className="text-[11px] uppercase tracking-[0.2em] text-muted">
                  Ferramentas &amp; Stack
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {TOOLS.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-stroke bg-bg px-3.5 py-2 text-xs sm:text-sm text-muted transition-colors duration-200 hover:border-[#89AACC]/50 hover:text-text-primary"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-stroke pt-5 text-xs text-muted leading-relaxed">
              Atuando entre estratégia de UX, direção visual de UI e
              implementação front-end — aproximando as necessidades das pessoas
              dos objetivos de negócio.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
