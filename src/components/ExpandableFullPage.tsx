import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  label = "Home completa — E-commerce Hipromed",
  expandButtonLabel = "Expandir home completa",
  collapseButtonLabel = "Recolher home completa",
  overlayButtonLabel = "Clique para ver a home completa",
  footerCollapseLabel = "Recolher home",
}: ExpandableFullPageProps) {
  const [expanded, setExpanded] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const zoomDialogRef = useRef<HTMLDivElement>(null);

  useFocusTrap(zoomDialogRef, zoomed);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopImmediatePropagation();
        setZoomed(false);
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [zoomed]);

  return (
    <div className="rounded-2xl border border-stroke bg-bg/70 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#89AACC]">
            Visão completa da interface
          </span>
          <h4 className="mt-0.5 font-body font-semibold text-xl sm:text-2xl text-text-primary">
            {label}
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-4 py-2 text-xs font-medium text-text-primary transition hover:border-[#89AACC]"
        >
          <span>{expanded ? collapseButtonLabel : expandButtonLabel}</span>
          {expanded ? (
            <ChevronUp className="h-4 w-4 text-[#89AACC]" />
          ) : (
            <ChevronDown className="h-4 w-4 text-[#89AACC]" />
          )}
        </button>
      </div>
      <div className="relative mt-4 overflow-hidden rounded-xl border border-stroke bg-bg">
        <motion.div
          initial={false}
          animate={{ maxHeight: expanded ? 4800 : 260 }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          className="overflow-hidden"
        >
          <button
            type="button"
            onClick={() => {
              if (!expanded) setExpanded(true);
              else setZoomed(true);
            }}
            className="group relative block w-full text-left cursor-pointer"
            aria-label={
              expanded ? `Ampliar imagem: ${alt}` : `Expandir imagem: ${alt}`
            }
          >
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className="block w-full h-auto"
            />
            {expanded && (
              <span className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-bg/80 px-3 py-1.5 text-[11px] text-text-primary opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                <ZoomIn className="h-3.5 w-3.5 text-[#89AACC]" />
                <span>Clique para ampliar</span>
              </span>
            )}
          </button>
        </motion.div>
        {!expanded && (
          <div
            onClick={() => setExpanded(true)}
            className="absolute inset-x-0 bottom-0 flex h-32 cursor-pointer items-end justify-center bg-gradient-to-t from-bg via-bg/85 to-transparent pb-4"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-surface/90 px-4 py-2 text-xs font-medium text-text-primary backdrop-blur-md transition hover:border-[#89AACC]">
              <span>{overlayButtonLabel}</span>
              <ChevronDown className="h-3.5 w-3.5 text-[#89AACC]" />
            </span>
          </div>
        )}
      </div>

      {expanded && (
        <div className="mt-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setZoomed(true)}
            className="inline-flex items-center gap-1.5 text-xs text-[#89AACC] hover:underline"
          >
            <ZoomIn className="h-3.5 w-3.5" />
            <span>Abrir em tela cheia</span>
          </button>
          <button
            type="button"
            onClick={() => setExpanded(false)}
            className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-text-primary"
          >
            <span>{footerCollapseLabel}</span>
            <ChevronUp className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
      <AnimatePresence>
        {zoomed && (
          <motion.div
            ref={zoomDialogRef}
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setZoomed(false);
            }}
            className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-bg/95 p-4 sm:p-8 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={alt}
          >
            <button
              type="button"
              onClick={() => setZoomed(false)}
              aria-label="Fechar ampliação"
              className="fixed top-5 right-5 z-[70] flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-surface/90 text-text-primary backdrop-blur-md transition hover:bg-surface"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={src}
              alt={alt}
              className="w-full max-w-5xl rounded-2xl border border-stroke shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
