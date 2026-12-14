import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp, ZoomIn, X } from "lucide-react";
import { useFocusTrap } from "@/hooks/useFocusTrap";

interface ExpandableFullPageProps {
  src: string;
  alt: string;
  label?: string;
  expandButtonLabel?: string;
  collapseButtonLabel?: string;
  overlayButtonLabel?: string;
  footerCollapseLabel?: string;
}

export function ExpandableFullPage({
  src,
  alt,
  label = "Home completa do e-commerce Hipromed",
  expandButtonLabel = "Expandir home completa",
  collapseButtonLabel = "Recolher home completa",
  overlayButtonLabel = "Clique para expandir a home completa",
  footerCollapseLabel = "Recolher home",
}: ExpandableFullPageProps) {
  const [expanded, setExpanded] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const zoomDialogRef = useRef<HTMLDivElement>(null);

  useFocusTrap(zoomDialogRef, zoomed);

  useEffect(() => {
    if (!zoomed) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopImmediatePropagation();
        setZoomed(false);
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey, true);
    };
  }, [zoomed]);

  return (
    <div className="rounded-2xl border border-stroke bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9BC0E6]">
            Visão completa da interface
          </p>
          <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-text-primary">
            {label}
          </h3>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-stroke bg-bg px-4 py-2.5 text-xs sm:text-sm font-medium text-text-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-[#89AACC] hover:text-[#9BC0E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC] focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          <span>{expanded ? collapseButtonLabel : expandButtonLabel}</span>
          {expanded ? (
            <ChevronUp className="h-4 w-4 text-[#9BC0E6]" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4 text-[#9BC0E6]" aria-hidden="true" />
          )}
        </button>
      </div>

      <div className="relative mt-5 overflow-hidden rounded-xl border border-stroke bg-bg">
        <div
          style={{ maxHeight: expanded ? "5200px" : "300px" }}
          className="overflow-hidden transition-[max-height] duration-700 ease-out"
        >
          {expanded ? (
            <button
              type="button"
              onClick={() => setZoomed(true)}
              className="group relative block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#89AACC]"
              aria-label={`Ampliar imagem: ${alt}`}
            >
              <img
                src={src}
                alt={alt}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
              <span className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-bg/90 px-3 py-1.5 text-xs font-medium text-text-primary opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                <ZoomIn className="h-3.5 w-3.5 text-[#9BC0E6]" aria-hidden="true" />
                <span>Clique para ampliar</span>
              </span>
            </button>
          ) : (
            <img
              src={src}
              alt={alt}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
          )}
        </div>

        {!expanded && (
          <div className="absolute inset-x-0 bottom-0 flex h-36 items-end justify-center bg-gradient-to-t from-bg via-bg/90 to-transparent px-4 pb-5">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              aria-expanded={false}
              className="inline-flex min-h-[44px] max-w-full items-center justify-center gap-2 rounded-full border border-[#3A5572] bg-surface px-5 py-2.5 text-center text-xs sm:text-sm font-semibold text-text-primary shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:border-[#89AACC] hover:text-[#9BC0E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC] focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              <span>{overlayButtonLabel}</span>
              <ChevronDown className="h-4 w-4 shrink-0 text-[#9BC0E6]" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {expanded && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setZoomed(true)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 py-2 text-xs sm:text-sm font-medium text-[#9BC0E6] transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC]"
          >
            <ZoomIn className="h-4 w-4" aria-hidden="true" />
            <span>Abrir em tela cheia</span>
          </button>
          <button
            type="button"
            onClick={() => setExpanded(false)}
            aria-expanded={true}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 py-2 text-xs sm:text-sm font-medium text-muted transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC]"
          >
            <span>{footerCollapseLabel}</span>
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {zoomed && (
        <div
          ref={zoomDialogRef}
          tabIndex={-1}
          onClick={(e) => {
            if (e.target === e.currentTarget) setZoomed(false);
          }}
          className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-bg/95 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={alt}
        >
          <button
            type="button"
            onClick={() => setZoomed(false)}
            aria-label="Fechar visualização em tela cheia"
            className="fixed top-5 right-5 z-[70] flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-surface text-text-primary transition hover:border-[#89AACC] hover:text-[#9BC0E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <img
            src={src}
            alt={alt}
            className="w-full max-w-5xl rounded-2xl border border-stroke shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
