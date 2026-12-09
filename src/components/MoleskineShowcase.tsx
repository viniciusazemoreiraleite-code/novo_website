import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { useFocusTrap } from "@/hooks/useFocusTrap";

interface MoleskineSlide {
  id: string;
  title: string;
  caption: string;
  src: string;
}

const MOLESKINE_SLIDES: MoleskineSlide[] = [
  {
    id: "mockup-1",
    title: "Capa institucional",
    caption: "Capa roxa com logotipo Metropax e estrela em verniz localizado",
    src: "/images/Moleskin-mockup-1.webp",
  },
  {
    id: "mockup-2",
    title: "Manifesto Valorize a vida",
    caption: "Guarda roxa 'Acolher com amor e por amor' e página de manifesto",
    src: "/images/Moleskin-mockup-2.webp",
  },
  {
    id: "mockup-3",
    title: "Miolo personalizado",
    caption: "Páginas em tom creme com a estrela da marca nos cantos superiores",
    src: "/images/Moleskin-mockup-3.webp",
  },
  {
    id: "mockup-4",
    title: "Estrutura & números da marca",
    caption: "Infográfico interno destacando serviços, capelas e trajetória desde 1975",
    src: "/images/Moleskin-mockup-4.webp",
  },
  {
    id: "mockup-5",
    title: "Contracapa & canais",
    caption: "Assinatura Metropax | Grupo Cortel, abrangência nacional e QR Code",
    src: "/images/Moleskin-mockup-5.webp",
  },
];

export function MoleskineShowcase() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);

  useFocusTrap(lightboxRef, lightboxIndex !== null);

  const activeSlide =
    lightboxIndex !== null ? MOLESKINE_SLIDES[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopImmediatePropagation();
        setLightboxIndex(null);
      }
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % MOLESKINE_SLIDES.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + MOLESKINE_SLIDES.length) % MOLESKINE_SLIDES.length
        );
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [lightboxIndex]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#89AACC]">
            Papelaria Institucional · 5 Vistas
          </span>
          <h4 className="mt-1 font-body font-semibold text-xl sm:text-2xl text-text-primary">
            Detalhes do Moleskine Metropax
          </h4>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-stroke bg-bg/70 px-3 py-1 text-[11px] text-muted">
          <BookOpen className="h-3.5 w-3.5 text-[#89AACC]" />
          <span>Clique em qualquer foto para ampliar</span>
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {MOLESKINE_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className={`group relative flex flex-col overflow-hidden rounded-2xl border border-stroke bg-bg/80 text-left transition-all duration-300 hover:border-[#89AACC]/60 ${
              idx === MOLESKINE_SLIDES.length - 1 ? "sm:col-span-2" : ""
            }`}
          >
            <div
              className={`relative w-full overflow-hidden bg-bg ${
                idx === MOLESKINE_SLIDES.length - 1
                  ? "aspect-[4/3] sm:aspect-[16/10]"
                  : "aspect-[4/5]"
              }`}
            >
              <img
                src={slide.src}
                alt={`${slide.title} — Moleskine Metropax`}
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <span className="pointer-events-none absolute top-3 right-3 z-10 inline-flex items-center gap-1 rounded-full border border-white/15 bg-bg/80 px-2.5 py-1 text-[10px] font-medium text-text-primary opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                <ZoomIn className="h-3 w-3 text-[#89AACC]" />
                <span>Ampliar</span>
              </span>
            </div>

            <div className="border-t border-stroke/80 bg-surface/40 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="font-display text-xs text-[#89AACC]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="truncate font-body font-semibold text-sm text-text-primary">
                  {slide.title}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-muted leading-snug">
                {slide.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {activeSlide && lightboxIndex !== null && (
          <motion.div
            ref={lightboxRef}
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxIndex(null);
            }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-bg/95 p-4 sm:p-8 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={activeSlide.title}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Fechar ampliação"
              className="fixed top-5 right-5 z-[80] flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-surface/90 text-text-primary backdrop-blur-md transition hover:bg-surface"
            >
              <X className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + MOLESKINE_SLIDES.length) %
                    MOLESKINE_SLIDES.length
                )
              }
              aria-label="Imagem anterior"
              className="fixed left-3 sm:left-6 z-[80] flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-surface/90 text-text-primary backdrop-blur-md transition hover:border-[#89AACC]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % MOLESKINE_SLIDES.length)
              }
              aria-label="Próxima imagem"
              className="fixed right-3 sm:right-6 z-[80] flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-surface/90 text-text-primary backdrop-blur-md transition hover:border-[#89AACC]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="flex max-w-4xl flex-col items-center gap-4">
              <img
                src={activeSlide.src}
                alt={`${activeSlide.title} — Moleskine Metropax`}
                className="max-h-[78vh] w-auto rounded-2xl border border-stroke shadow-2xl"
              />
              <div className="text-center">
                <p className="font-body font-semibold text-base sm:text-lg text-text-primary">
                  {String(lightboxIndex + 1).padStart(2, "0")} ·{" "}
                  {activeSlide.title}
                </p>
                <p className="text-xs text-muted">
                  {activeSlide.caption} ({lightboxIndex + 1} de{" "}
                  {MOLESKINE_SLIDES.length})
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
