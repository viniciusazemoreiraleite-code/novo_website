import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { EXPLORATIONS, type ExplorationItem } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export function Explorations() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const [lightboxItem, setLightboxItem] = useState<ExplorationItem | null>(null);

  const leftItems = EXPLORATIONS.filter((item) => item.column === "left");
  const rightItems = EXPLORATIONS.filter((item) => item.column === "right");

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        pin: content,
        pinSpacing: false,
      });
      if (leftColRef.current) {
        gsap.fromTo(
          leftColRef.current,
          { yPercent: 12 },
          {
            yPercent: -14,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (rightColRef.current) {
        gsap.fromTo(
          rightColRef.current,
          { yPercent: 24 },
          {
            yPercent: -22,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxItem]);

  return (
    <section
      id="explorations"
      ref={sectionRef}
      className="relative min-h-[300vh] w-full overflow-x-clip bg-bg"
    >
      <div
        ref={contentRef}
        className="relative z-10 flex h-screen flex-col items-center justify-center px-6 text-center pointer-events-none"
      >
        <div className="pointer-events-auto flex flex-col items-center">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-stroke" />
            <span className="h-px w-8 bg-stroke" />
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-text-primary">
            Laboratório{" "}
            <span className="font-display italic font-normal">visual</span>
          </h2>

          <p className="mt-4 max-w-sm text-sm md:text-base text-muted">
            Recortes de interfaces, sistemas de design e estudos visuais dos
            projetos.
          </p>

          <a
            href="https://www.behance.net/vinciuazeredo"
            target="_blank"
            rel="noreferrer"
            className="group relative mt-8 inline-flex rounded-full transition-transform duration-300 hover:scale-105"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <span className="relative z-10 inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-6 py-3 text-sm text-text-primary transition-colors duration-300 group-hover:border-transparent">
              <span>Explorar no Behance</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 z-20 mx-auto max-w-[1400px] overflow-x-clip px-4 sm:px-8 md:px-12 py-32">
        <div className="grid h-full grid-cols-2 gap-4 sm:gap-10 md:gap-40">
          <div
            ref={leftColRef}
            className="flex flex-col justify-around items-start gap-24"
          >
            {leftItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                style={{ transform: `rotate(${item.rotation}deg)` }}
                className="pointer-events-auto group relative aspect-square w-full max-w-[320px] overflow-hidden rounded-2xl border border-stroke bg-surface shadow-2xl shadow-black/60 transition-transform duration-500 hover:scale-105 hover:rotate-0"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end p-4 text-left">
                  <span className="font-display italic text-lg text-text-primary">
                    {item.title}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-muted">
                    {item.subtitle}
                  </span>
                </div>
              </button>
            ))}
          </div>
          <div
            ref={rightColRef}
            className="flex flex-col justify-around items-end gap-24 pt-28"
          >
            {rightItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                style={{ transform: `rotate(${item.rotation}deg)` }}
                className="pointer-events-auto group relative aspect-square w-full max-w-[320px] overflow-hidden rounded-2xl border border-stroke bg-surface shadow-2xl shadow-black/60 transition-transform duration-500 hover:scale-105 hover:rotate-0"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end p-4 text-left">
                  <span className="font-display italic text-lg text-text-primary">
                    {item.title}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-muted">
                    {item.subtitle}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxItem(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-bg/90 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative flex max-h-[92vh] w-fit max-w-[92vw] flex-col overflow-hidden rounded-3xl border border-stroke bg-surface"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Fechar visualização"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-bg/80 text-text-primary backdrop-blur-md transition hover:bg-bg"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="flex items-center justify-center bg-bg/90 p-2 sm:p-4">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="max-h-[78vh] max-w-[88vw] w-auto h-auto object-contain rounded-2xl"
                />
              </div>
              <div className="flex items-center justify-between gap-6 border-t border-stroke px-6 py-4">
                <span className="font-display italic text-2xl text-text-primary">
                  {lightboxItem.title}
                </span>
                <span className="text-xs uppercase tracking-[0.2em] text-muted">
                  {lightboxItem.subtitle}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
