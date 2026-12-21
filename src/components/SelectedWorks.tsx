import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SELECTED_WORKS } from "@/data/content";

export function SelectedWorks() {
  const featuredWorks = SELECTED_WORKS.filter((item) => item.featured);
  const complementaryWorks = SELECTED_WORKS.filter((item) => !item.featured);

  return (
    <section
      id="work"
      aria-labelledby="cases-heading"
      className="overflow-x-clip bg-bg py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 max-w-[60ch] md:mb-12">
          <h2
            id="cases-heading"
            className="break-words font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text-primary"
          >
            Estudos de caso
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
            Projetos reais de e-commerce e aquisição paga, do diagnóstico aos
            números em produção.
          </p>
        </div>

        <div className="space-y-6">
          {featuredWorks.map((work) => (
            <article
              key={work.id}
              className="group overflow-hidden rounded-2xl border border-stroke bg-surface transition-[border-color] duration-200 ease-out-ui hover:border-[#3A5572]"
            >
              <Link
                to={`/case/${work.slug}`}
                aria-label={`Abrir estudo de caso completo: ${work.headline}`}
                className="grid grid-cols-1 gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:items-center lg:gap-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#89AACC]"
              >
                <div className="min-w-0 overflow-hidden rounded-xl border border-stroke bg-bg lg:col-span-5">
                  <img
                    src={work.image}
                    alt={work.imageAlt}
                    width={640}
                    height={400}
                    loading="lazy"
                    decoding="async"
                    className="hover-img-scale aspect-[16/10] w-full object-cover"
                  />
                </div>

                <div className="flex min-w-0 flex-col justify-between lg:col-span-7">
                  <div>
                    <p className="text-xs font-medium text-[#9BC0E6]">
                      {work.role} ({work.period})
                    </p>
                    <h3 className="mt-2 break-words font-display text-2xl sm:text-3xl font-bold leading-snug text-text-primary transition-colors duration-150 group-hover:text-white">
                      {work.headline}
                    </h3>
                    <p className="mt-3 max-w-[62ch] text-sm sm:text-base leading-relaxed text-muted">
                      {work.shortSummary}
                    </p>
                  </div>

                  {work.metrics.length > 0 && (
                    <ul
                      aria-label={`Resultados do case ${work.title}`}
                      className="mt-5 flex flex-wrap gap-2"
                    >
                      {work.metrics.map((metric) => (
                        <li
                          key={`${work.id}-${metric.label}`}
                          className="rounded-lg border border-stroke bg-bg px-3 py-1.5 text-xs font-medium text-text-primary"
                        >
                          <strong className="font-semibold text-[#9BC0E6]">
                            {metric.value}
                          </strong>{" "}
                          {metric.label}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#9BC0E6]">
                    <span>Ler estudo de caso</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 ease-out-ui group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-text-primary">
            Outros projetos web
          </h3>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            {complementaryWorks.map((work) => (
              <article
                key={work.id}
                className="group min-w-0 overflow-hidden rounded-2xl border border-stroke bg-surface transition-[border-color] duration-200 ease-out-ui hover:border-[#3A5572]"
              >
                <Link
                  to={`/case/${work.slug}`}
                  aria-label={`Ver estudo de caso: ${work.title}`}
                  className="flex h-full flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#89AACC]"
                >
                  <div>
                    <div className="overflow-hidden border-b border-stroke bg-bg">
                      <img
                        src={work.image}
                        alt={work.imageAlt}
                        width={600}
                        height={340}
                        loading="lazy"
                        decoding="async"
                        className="hover-img-scale aspect-[16/9] w-full object-cover object-top"
                      />
                    </div>

                    <div className="p-6 pb-0">
                      <p className="text-xs font-medium text-[#9BC0E6]">
                        {work.category}
                      </p>
                      <h4 className="mt-1.5 font-display text-xl font-bold text-text-primary">
                        {work.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {work.shortSummary}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-5">
                    {work.metrics.length > 0 && (
                      <ul className="mb-4 flex flex-wrap gap-2">
                        {work.metrics.map((metric) => (
                          <li
                            key={`${work.id}-${metric.label}`}
                            className="rounded-lg border border-stroke bg-bg px-3 py-1 text-xs font-medium text-text-primary"
                          >
                            <strong className="font-semibold text-[#9BC0E6]">
                              {metric.value}
                            </strong>{" "}
                            {metric.label}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9BC0E6]">
                      <span>Ver projeto</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 ease-out-ui group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
