import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { getWorkBySlug, PROFILE } from "@/data/content";
import { Navbar } from "@/components/Navbar";
import { ContactFooter } from "@/components/ContactFooter";
import { ExpandableFullPage } from "@/components/ExpandableFullPage";
import NotFound from "@/pages/NotFound";

export function CaseStudy() {
  const { slug } = useParams<{ slug: string }>();
  const work = slug ? getWorkBySlug(slug) : undefined;
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (work) {
      const title = `${work.title} | ${PROFILE.name}`;
      const url = `https://viniciusazeredo.vercel.app/case/${work.slug}`;
      const image = `https://viniciusazeredo.vercel.app${encodeURI(work.image)}`;
      document.title = title;
      const setMeta = (selector: string, value: string) => {
        const el = document.querySelector<HTMLMetaElement>(selector);
        if (el) el.content = value;
      };
      const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (canonical) canonical.href = url;
      setMeta('meta[name="description"]', work.lead);
      setMeta('meta[property="og:title"]', title);
      setMeta('meta[property="og:description"]', work.lead);
      setMeta('meta[property="og:url"]', url);
      setMeta('meta[property="og:image"]', image);
      setMeta('meta[property="og:image:secure_url"]', image);
      setMeta('meta[name="twitter:title"]', title);
      setMeta('meta[name="twitter:description"]', work.lead);
      setMeta('meta[name="twitter:image"]', image);
    }
  }, [work]);

  if (!work) {
    return <NotFound />;
  }

  const nextWork = work.nextSlug ? getWorkBySlug(work.nextSlug) : undefined;

  const handleCopyHex = (hex: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex((prev) => (prev === hex ? null : prev)), 1800);
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-bg text-text-primary">
      <a href="#case-content" className="skip-link">
        Pular para o conteúdo do estudo de caso
      </a>

      <Navbar />

      <main id="case-content" className="w-full overflow-x-clip pb-16 pt-8 sm:pt-12">
        <article className="mx-auto max-w-[1120px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/"
              className="ui-press group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-stroke bg-surface px-4 py-2 text-sm font-medium text-[#9BC0E6] hover:border-[#89AACC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC] focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-150 ease-out-ui group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>Voltar para Home</span>
            </Link>

            <span className="text-xs font-medium text-muted">
              {work.category}
            </span>
          </div>

          <div className="border-b border-stroke pb-10">
            <p className="text-sm font-medium text-[#9BC0E6]">
              {work.role} ({work.period})
            </p>
            <h1 className="mt-3 break-words font-display text-3xl sm:text-5xl md:text-6xl font-bold leading-[1.08] tracking-tight text-text-primary">
              {work.headline}
            </h1>
            <p className="mt-5 max-w-[65ch] text-base sm:text-lg leading-relaxed text-muted">
              {work.lead}
            </p>

            {work.liveUrl && (
              <div className="mt-6">
                <a
                  href={work.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ui-press group inline-flex items-center gap-2 rounded-full bg-text-primary px-5 py-3 text-sm font-semibold text-bg hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC] focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                >
                  <span>{work.liveLabel ?? "Abrir projeto"}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-150 ease-out-ui group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            )}

            <dl className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-stroke bg-surface p-5 sm:grid-cols-3 sm:p-6">
              <div>
                <dt className="text-xs font-medium text-[#9BC0E6]">
                  Meu papel
                </dt>
                <dd className="mt-1 text-sm text-text-primary">{work.role}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#9BC0E6]">
                  Stakeholders
                </dt>
                <dd className="mt-1 text-sm text-text-primary">
                  {work.stakeholders}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#9BC0E6]">
                  Cliente e período
                </dt>
                <dd className="mt-1 text-sm text-text-primary">
                  {work.client} ({work.period})
                </dd>
              </div>
            </dl>
          </div>

          {work.metrics.length > 0 && (
            <section
              aria-labelledby="case-kpis-heading"
              className="py-10 border-b border-stroke"
            >
              <h2
                id="case-kpis-heading"
                className="font-display text-xl sm:text-2xl font-bold text-text-primary"
              >
                Resultados principais
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {work.metrics.map((metric) => (
                  <li
                    key={metric.label}
                    className="rounded-2xl border border-stroke bg-surface p-5"
                  >
                    <p className="font-display text-3xl font-bold text-[#9BC0E6]">
                      {metric.value}
                    </p>
                    <p className="mt-2 text-sm font-medium leading-snug text-text-primary">
                      {metric.label}
                    </p>
                    {metric.context && (
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">
                        {metric.context}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
              {work.measurementNote && (
                <p className="mt-4 rounded-xl border border-stroke bg-surface/60 px-4 py-3 text-xs sm:text-sm leading-relaxed text-muted">
                  {work.measurementNote}
                </p>
              )}
            </section>
          )}

          <div className="space-y-8 py-12">
            {work.sections.map((section) => (
              <section
                key={section.number}
                aria-labelledby={`section-${section.number}`}
                className="rounded-2xl border border-stroke bg-surface p-6 sm:p-8"
              >
                <p className="text-xs font-medium text-[#9BC0E6]">
                  Etapa {section.number}
                </p>
                <h2
                  id={`section-${section.number}`}
                  className="mt-2 break-words font-display text-2xl sm:text-3xl font-bold text-text-primary"
                >
                  {section.title}
                </h2>

                <div className="mt-4 max-w-[68ch] space-y-4">
                  {section.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-sm sm:text-base leading-relaxed text-[#D4D4D8]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {section.colorPalette && (
                  <div className="mt-7 border-t border-stroke pt-6">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9BC0E6]">
                      Paleta de cores aplicada
                    </h3>
                    <p role="status" aria-live="polite" className="sr-only">
                      {copiedHex ? `Código ${copiedHex} copiado para a área de transferência.` : ""}
                    </p>
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                      {section.colorPalette.map((swatch) => {
                        const isCopied = copiedHex === swatch.hex;
                        return (
                          <button
                            key={swatch.hex}
                            type="button"
                            onClick={() => handleCopyHex(swatch.hex)}
                            aria-label={`Copiar código hexadecimal ${swatch.hex} (${swatch.name})`}
                            className="ui-press group flex flex-col overflow-hidden rounded-xl border border-stroke bg-bg text-left hover:border-[#89AACC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC]"
                          >
                            <div
                              style={{ backgroundColor: swatch.hex }}
                              className="flex h-20 w-full items-end justify-between p-3"
                            >
                              <span
                                className={`rounded-md px-2 py-0.5 font-mono text-xs font-semibold ${
                                  swatch.darkText
                                    ? "bg-black/10 text-[#0A0A0A]"
                                    : "bg-black/35 text-white"
                                }`}
                              >
                                {swatch.hex}
                              </span>
                              <span
                                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium ${
                                  swatch.darkText
                                    ? "bg-black/10 text-[#0A0A0A]"
                                    : "bg-black/35 text-white"
                                }`}
                              >
                                {isCopied ? (
                                  <>
                                    <Check className="h-3 w-3" aria-hidden="true" />
                                    Copiado
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3 w-3" aria-hidden="true" />
                                    Copiar
                                  </>
                                )}
                              </span>
                            </div>
                            <div className="p-3.5">
                              <p className="text-sm font-semibold text-text-primary">
                                {swatch.name}
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-muted">
                                {swatch.usage}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {section.typography && (
                  <div className="mt-6 border-t border-stroke pt-6">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9BC0E6]">
                      Tipografia definida
                    </h3>
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {section.typography.map((typeItem) => (
                        <div
                          key={typeItem.family}
                          className="rounded-xl border border-stroke bg-bg p-4"
                        >
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9BC0E6]">
                            {typeItem.role}
                          </p>
                          <p className="mt-1.5 font-display text-2xl font-bold text-text-primary">
                            {typeItem.family}
                          </p>
                          <p className="mt-2 text-sm text-muted">
                            {typeItem.sample}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            ))}
          </div>

          {(work.gallery.length > 0 || work.fullHomeImage) && (
            <section
              aria-labelledby="case-visuals-heading"
              className="space-y-6 border-t border-stroke py-12"
            >
              <div>
                <h2
                  id="case-visuals-heading"
                  className="font-display text-2xl sm:text-3xl font-bold text-text-primary"
                >
                  Interfaces em produção
                </h2>
              </div>

              {work.gallery.length > 0 && (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {work.gallery.map((item) => (
                    <figure
                      key={item.src}
                      className="overflow-hidden rounded-2xl border border-stroke bg-surface"
                    >
                      <div className="overflow-hidden border-b border-stroke bg-bg">
                        <img
                          src={item.src}
                          alt={item.alt}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[16/10] w-full object-cover"
                        />
                      </div>
                      <figcaption className="p-5">
                        <h3 className="font-display text-lg font-bold text-text-primary">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted">
                          {item.caption}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}

              {work.fullHomeImage && (
                <ExpandableFullPage
                  key={work.slug}
                  src={work.fullHomeImage}
                  alt={work.fullHomeAlt ?? `Interface completa de ${work.title}`}
                  label={work.fullPageLabel}
                  expandButtonLabel={work.fullPageExpandLabel}
                  collapseButtonLabel={work.fullPageCollapseLabel}
                  overlayButtonLabel={work.fullPageOverlayLabel}
                  footerCollapseLabel={work.fullPageFooterCollapseLabel}
                />
              )}
            </section>
          )}

          {work.learnings && work.learnings.length > 0 && (
            <section
              aria-labelledby="case-learnings-heading"
              className="border-t border-stroke py-12"
            >
              <h2
                id="case-learnings-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-text-primary"
              >
                O que aprendi com esse projeto
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
                {work.learnings.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-stroke bg-surface p-6"
                  >
                    <h3 className="font-display text-lg font-bold leading-snug text-text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          )}

          <section
            aria-labelledby="deliverables-heading"
            className="border-t border-stroke py-10"
          >
            <h2
              id="deliverables-heading"
              className="font-display text-lg font-bold text-text-primary"
            >
              Entregáveis e ferramentas
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {work.deliverables.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-stroke bg-surface px-3.5 py-1.5 text-xs sm:text-sm font-medium text-text-primary"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="case-cta-heading"
            className="mt-6 rounded-2xl border border-stroke bg-surface p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h2
                  id="case-cta-heading"
                  className="font-display text-2xl font-bold text-text-primary"
                >
                  Quer conversar sobre este projeto?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Posso mostrar o processo completo e conversar sobre como contribuir no seu time.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}?subject=Contato%20sobre%20o%20case%20${encodeURIComponent(work.title)}`}
                  className="ui-press inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-text-primary px-5 py-2.5 text-sm font-semibold text-bg hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC] focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  <span>Enviar e-mail</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ui-press inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full border border-stroke bg-bg px-5 py-2.5 text-sm font-medium text-text-primary hover:border-[#89AACC] hover:text-[#9BC0E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          <nav
            aria-label="Navegação entre estudos de caso"
            className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[#3A5572] bg-[#111922] p-6 sm:flex-row sm:items-center"
          >
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full py-2 text-sm font-medium text-muted transition-colors duration-150 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC]"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Voltar para todos os cases</span>
            </Link>

            {nextWork && (
              <Link
                to={`/case/${nextWork.slug}`}
                className="ui-press group inline-flex min-h-[44px] max-w-full items-center justify-center gap-2 rounded-full bg-text-primary px-5 py-3 text-center text-sm font-semibold text-bg hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111922]"
              >
                <span>Próximo case: {nextWork.title}</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-150 ease-out-ui group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            )}
          </nav>
        </article>
      </main>

      <ContactFooter />
    </div>
  );
}

export default CaseStudy;
