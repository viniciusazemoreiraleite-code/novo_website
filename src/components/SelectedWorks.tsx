import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import {
  SELECTED_WORKS,
  type WorkArea,
  type WorkItem,
} from "@/data/content";
import { useFocusTrap } from "@/hooks/useFocusTrap";

const ExpandableFullPage = lazy(() =>
  import("./ExpandableFullPage").then((m) => ({
    default: m.ExpandableFullPage,
  }))
);
const SevenXShowcase = lazy(() =>
  import("./SevenXShowcase").then((m) => ({ default: m.SevenXShowcase }))
);
const MetropaxWallpapersShowcase = lazy(() =>
  import("./MetropaxWallpapersShowcase").then((m) => ({
    default: m.MetropaxWallpapersShowcase,
  }))
);
const MoleskineShowcase = lazy(() =>
  import("./MoleskineShowcase").then((m) => ({
    default: m.MoleskineShowcase,
  }))
);

const WORK_AREAS: {
  id: WorkArea;
  label: string;
  description: string;
}[] = [
  {
    id: "product-design",
    label: "Product Design",
    description:
      "Estudos de caso em UX/UI, e-commerce e landing pages — da pesquisa à implementação.",
  },
  {
    id: "design-grafico",
    label: "Design Gráfico",
    description:
      "Direção de arte, redes sociais e materiais gráficos — da criação ao resultado.",
  },
];

export function SelectedWorks() {
  const [activeArea, setActiveArea] = useState<WorkArea>("product-design");
  const [activeWork, setActiveWork] = useState<WorkItem | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useFocusTrap(modalRef, activeWork !== null);

  const currentArea =
    WORK_AREAS.find((area) => area.id === activeArea) ?? WORK_AREAS[0];
  const filteredWorks = SELECTED_WORKS.filter(
    (project) => project.area === activeArea
  );

  useEffect(() => {
    if (!activeWork) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveWork(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeWork]);

  return (
    <section id="work" className="bg-bg py-12 md:py-16">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-8 flex flex-col gap-6 md:mb-10"
        >
          <div className="flex items-end justify-between gap-6">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-8 bg-stroke" />
                <span className="text-xs text-muted uppercase tracking-[0.3em]">
                  Trabalho Selecionado
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-text-primary">
                Projetos com propósito
              </h2>
              <p className="mt-3 max-w-md text-sm md:text-base text-muted">
                {currentArea.description}
              </p>
            </div>

            <a
              href="#explorations"
              className="group relative hidden md:inline-flex shrink-0 rounded-full transition-transform duration-300 hover:scale-105"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span className="relative z-10 inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-5 py-2.5 text-sm text-text-primary transition-colors duration-300 group-hover:border-transparent">
                <span>Ver laboratório visual</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filtrar cases por área"
              className="inline-flex max-w-full items-center rounded-full border border-stroke bg-surface p-1.5"
            >
              {WORK_AREAS.map((area) => {
                const isActive = activeArea === area.id;
                const count = SELECTED_WORKS.filter(
                  (w) => w.area === area.id
                ).length;

                return (
                  <button
                    key={area.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveArea(area.id)}
                    className={`relative rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-bg"
                        : "text-muted hover:text-text-primary"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="work-area-switch-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-text-primary shadow-sm"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap">
                      <span>{area.label}</span>
                      <span
                        className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold transition-colors ${
                          isActive
                            ? "bg-bg/15 text-bg"
                            : "bg-stroke/70 text-muted"
                        }`}
                      >
                        {count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeArea}
            role="tabpanel"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6"
          >
            {filteredWorks.map((project, idx) => (
              <motion.button
                key={project.id}
                type="button"
                onClick={() => setActiveWork(project)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                className={`group relative overflow-hidden rounded-3xl border border-stroke bg-surface text-left aspect-[4/3] md:aspect-auto md:h-[420px] lg:h-[460px] ${
                  filteredWorks.length === 1
                    ? "md:col-span-12"
                    : project.colSpan
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                    project.imagePosition ?? "object-center"
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/95 via-bg/60 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="halftone-overlay pointer-events-none absolute inset-0 opacity-20 mix-blend-multiply"
                />
                <div className="pointer-events-none absolute top-4 right-4 z-10 inline-flex items-center rounded-full border border-white/15 bg-bg/75 px-3 py-1.5 text-[11px] font-medium text-text-primary backdrop-blur-md md:hidden">
                  <span>Ver case</span>
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-bg/75 p-4 lg:p-6 text-center opacity-0 backdrop-blur-lg transition-opacity duration-300 group-hover:opacity-100">
                  <span className="relative inline-flex max-w-full rounded-full p-[2px] accent-gradient-animated shadow-lg">
                    <span className="inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 rounded-full bg-white px-4 lg:px-5 py-2.5 text-xs lg:text-sm font-medium text-bg text-center">
                      <span className="whitespace-nowrap shrink-0">Ver case —</span>
                      <span className="font-body font-semibold text-sm lg:text-base leading-tight">
                        {project.title}
                      </span>
                    </span>
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] text-text-primary/80 text-center">
                    {project.highlightBadge}
                  </span>
                </div>
                <div className="pointer-events-none absolute bottom-5 left-6 right-6 flex flex-col gap-1 transition-opacity duration-300 group-hover:opacity-0">
                  <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.2em] text-[#89AACC]">
                    <span>{project.category}</span>
                    <span className="text-text-primary/70">{project.period}</span>
                  </div>
                  <span className="font-body font-semibold text-2xl sm:text-3xl text-text-primary drop-shadow">
                    {project.title}
                  </span>
                  <span className="line-clamp-1 text-xs sm:text-sm text-text-primary/75">
                    {project.shortSummary}
                  </span>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
      <AnimatePresence>
        {activeWork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveWork(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-bg/88 p-3 sm:p-6 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={activeWork.title}
          >
            <motion.div
              ref={modalRef}
              tabIndex={-1}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-stroke bg-surface"
            >
              <div className="flex shrink-0 items-center justify-between border-b border-stroke bg-surface/95 px-6 py-4 backdrop-blur-md">
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-muted">
                  <span>{activeWork.category}</span>
                  <span className="hidden sm:inline">·</span>
                  <span className="hidden sm:inline text-text-primary/80">
                    {activeWork.period}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveWork(null)}
                  aria-label="Fechar case"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-bg/80 text-text-primary transition hover:bg-bg"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="overflow-y-auto">
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-stroke bg-bg">
                  <img
                    src={activeWork.modalImage ?? activeWork.image}
                    alt={activeWork.title}
                    className={`h-full w-full object-cover ${
                      activeWork.imagePosition ?? "object-center"
                    }`}
                  />
                </div>

                <div className="space-y-6 p-6 md:p-8">
                  <div>
                    <h3 className="font-body font-semibold text-3xl sm:text-4xl md:text-5xl text-text-primary">
                      {activeWork.title}
                    </h3>
                    <p className="mt-1.5 text-xs uppercase tracking-[0.2em] text-muted">
                      {activeWork.role} · {activeWork.client}
                    </p>
                    <p className="mt-4 text-sm md:text-base text-text-primary/85 leading-relaxed">
                      {activeWork.summary}
                    </p>
                  </div>
                  {activeWork.metrics.length > 0 && (
                    <div
                      className={`grid gap-3 ${
                        activeWork.metrics.length >= 4
                          ? "grid-cols-2 sm:grid-cols-4"
                          : activeWork.metrics.length === 3
                            ? "grid-cols-1 sm:grid-cols-3"
                            : "grid-cols-2"
                      }`}
                    >
                      {activeWork.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-2xl border border-stroke bg-bg/80 p-4"
                        >
                          <div className="font-display text-2xl sm:text-3xl text-[#89AACC]">
                            {m.value}
                          </div>
                          <div className="mt-1 text-xs text-muted leading-snug">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  {activeWork.deliveryFocus && activeWork.deliveryFocus.length > 0 && (
                    <div className="rounded-2xl border border-stroke bg-bg/60 p-5">
                      <span className="text-[11px] uppercase tracking-[0.25em] text-[#89AACC]">
                        Foco da entrega
                      </span>
                      <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {activeWork.deliveryFocus.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 rounded-xl border border-stroke/80 bg-surface/50 px-3.5 py-2.5 text-sm text-text-primary/90"
                          >
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#89AACC]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="rounded-2xl border border-stroke bg-bg/60 p-5">
                    <span className="text-[11px] uppercase tracking-[0.25em] text-[#89AACC]">
                      Contexto &amp; Desafio
                    </span>
                    <p className="mt-2 text-sm text-text-primary/85 leading-relaxed">
                      {activeWork.challenge}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-stroke bg-bg/60 p-5">
                    <span className="text-[11px] uppercase tracking-[0.25em] text-[#89AACC]">
                      Processo &amp; Solução
                    </span>
                    <ul className="mt-3 space-y-2.5">
                      {activeWork.process.map((step, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm text-text-primary/85 leading-relaxed"
                        >
                          <span className="mt-0.5 font-display text-base text-[#89AACC]">
                            0{i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {activeWork.gallery.length > 0 && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {activeWork.gallery.map((imgUrl, idx) => (
                        <div
                          key={imgUrl}
                          className="overflow-hidden rounded-2xl border border-stroke bg-bg aspect-[16/10]"
                        >
                          <img
                            src={imgUrl}
                            alt={`${activeWork.title} tela ${idx + 1}`}
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                  <Suspense
                    fallback={
                      <div className="rounded-2xl border border-stroke bg-bg/60 p-8 text-center text-xs text-muted">
                        Carregando visualização do projeto...
                      </div>
                    }
                  >
                    {activeWork.fullHomeImage && (
                      <ExpandableFullPage
                        src={activeWork.fullHomeImage}
                        alt={
                          activeWork.fullPageLabel ??
                          `Página inicial completa — ${activeWork.title}`
                        }
                        label={activeWork.fullPageLabel}
                        expandButtonLabel={activeWork.fullPageExpandLabel}
                        collapseButtonLabel={activeWork.fullPageCollapseLabel}
                        overlayButtonLabel={activeWork.fullPageOverlayLabel}
                        footerCollapseLabel={activeWork.fullPageFooterCollapseLabel}
                      />
                    )}
                    {activeWork.id === "sevenx" && <SevenXShowcase />}
                    {activeWork.id === "metropax-wallpapers" && (
                      <MetropaxWallpapersShowcase />
                    )}
                    {activeWork.id === "metropax-moleskine" && (
                      <MoleskineShowcase />
                    )}
                  </Suspense>
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stroke pt-5">
                    <div className="flex flex-wrap gap-2">
                      {activeWork.deliverables.map((d) => (
                        <span
                          key={d}
                          className="rounded-full border border-stroke bg-bg px-3 py-1 text-xs text-muted"
                        >
                          {d}
                        </span>
                      ))}
                    </div>

                    {activeWork.liveUrl && (
                      <a
                        href={activeWork.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group relative inline-flex rounded-full transition-transform duration-200 hover:scale-105"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        />
                        <span className="relative z-10 inline-flex items-center gap-1.5 rounded-full bg-text-primary px-5 py-2.5 text-xs font-medium text-bg transition-colors group-hover:bg-bg group-hover:text-text-primary">
                          <span>{activeWork.liveLabel ?? "Ver projeto"}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
