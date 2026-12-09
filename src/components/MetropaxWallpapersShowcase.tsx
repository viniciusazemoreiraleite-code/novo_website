import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Monitor, X, ZoomIn } from "lucide-react";
import { useFocusTrap } from "@/hooks/useFocusTrap";

type MockupVariant =
  | "imac-silver"
  | "macbook-dark"
  | "studio-display"
  | "ultrabook-silver"
  | "office-tilt"
  | "aio-graphite"
  | "cinema-arch"
  | "laptop-graphite"
  | "workstation-pro";

interface WallpaperItem {
  id: string;
  title: string;
  campaign: string;
  src: string;
  glowColor: string;
  mockupLabel: string;
  variant: MockupVariant;
}

const WALLPAPERS: WallpaperItem[] = [
  {
    id: "janeiro-branco",
    title: "Janeiro Branco",
    campaign: "Saúde Mental · Ação Interna",
    src: "/images/b92525165414039.64072fcf1a0ca.webp",
    glowColor: "rgba(226, 232, 240, 0.22)",
    mockupLabel: "All-in-One Silver",
    variant: "imac-silver",
  },
  {
    id: "carnaval",
    title: "Carnaval",
    campaign: "Data Comemorativa · Endomarketing",
    src: "/images/4ae98f165414039.64072fcf17de1.webp",
    glowColor: "rgba(168, 85, 247, 0.30)",
    mockupLabel: "Notebook Pro Dark",
    variant: "macbook-dark",
  },
  {
    id: "a-vida-e-seu-presente",
    title: "A vida é seu presente",
    campaign: "Campanha Institucional · Metropax",
    src: "/images/08523b165414039.64072fcf18fb6.webp",
    glowColor: "rgba(147, 51, 234, 0.30)",
    mockupLabel: "Studio Display Corporativo",
    variant: "studio-display",
  },
  {
    id: "dia-das-maes",
    title: "Dia das Mães",
    campaign: "Homenagem · Ação Interna",
    src: "/images/ba2ee6165414039.64d642d8e2907.webp",
    glowColor: "rgba(244, 114, 182, 0.28)",
    mockupLabel: "Ultrabook Prata",
    variant: "ultrabook-silver",
  },
  {
    id: "arraia-da-vida",
    title: "Arraiá da Vida",
    campaign: "Campanha Junina · Endomarketing",
    src: "/images/8c68ae165414039.64d642d8e19a4.webp",
    glowColor: "rgba(192, 132, 252, 0.28)",
    mockupLabel: "Monitor Wide Escritório",
    variant: "office-tilt",
  },
  {
    id: "agosto-lilas",
    title: "Agosto Lilás",
    campaign: "Conscientização · Ação Interna",
    src: "/images/77d44a165414039.654baefdec0b4.webp",
    glowColor: "rgba(167, 139, 250, 0.30)",
    mockupLabel: "All-in-One Executivo",
    variant: "aio-graphite",
  },
  {
    id: "setembro-amarelo",
    title: "Setembro Amarelo",
    campaign: "Prevenção & Cuidado · Ação Interna",
    src: "/images/d92541165414039.654baefdee448.webp",
    glowColor: "rgba(250, 204, 21, 0.28)",
    mockupLabel: "Cinema Display Curvo",
    variant: "cinema-arch",
  },
  {
    id: "outubro-rosa",
    title: "Outubro Rosa",
    campaign: "Saúde & Prevenção · Ação Interna",
    src: "/images/262812165414039.654baefded88e.webp",
    glowColor: "rgba(244, 114, 182, 0.30)",
    mockupLabel: "Laptop Executivo Graphite",
    variant: "laptop-graphite",
  },
  {
    id: "novembro-azul",
    title: "Novembro Azul",
    campaign: "Saúde & Prevenção · Ação Interna",
    src: "/images/3398c2165414039.654baefdeccb7.webp",
    glowColor: "rgba(56, 189, 248, 0.28)",
    mockupLabel: "Workstation Display Pro",
    variant: "workstation-pro",
  },
];

function DesktopTaskbar({ style }: { style: "windows" | "dock" | "minimal" }) {
  if (style === "dock") {
    return (
      <div className="pointer-events-none absolute inset-x-0 bottom-1.5 flex justify-center">
        <div className="flex items-center gap-1 rounded-full border border-white/25 bg-black/40 px-2 py-0.5 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
          <span className="h-1.5 w-1.5 rounded-full bg-sky-400/90" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/90" />
          <span className="h-1.5 w-1.5 rounded-full bg-amber-300/90" />
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400/90" />
        </div>
      </div>
    );
  }

  if (style === "windows") {
    return (
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-3.5 items-center justify-between bg-black/55 px-2 backdrop-blur-md">
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-[1px] bg-sky-400/90" />
          <span className="h-1 w-4 rounded-full bg-white/30" />
        </div>
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-[1px] bg-white/60" />
          <span className="h-1.5 w-1.5 rounded-[1px] bg-white/45" />
          <span className="h-1.5 w-1.5 rounded-[1px] bg-white/45" />
        </div>
        <div className="flex items-center gap-1">
          <span className="h-1 w-2.5 rounded-full bg-white/50" />
        </div>
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 flex h-2.5 items-center justify-between bg-black/35 px-2 backdrop-blur-sm">
      <div className="flex items-center gap-1">
        <span className="h-1 w-1 rounded-full bg-white/75" />
        <span className="h-0.5 w-3 rounded-full bg-white/45" />
      </div>
      <div className="flex items-center gap-1">
        <span className="h-0.5 w-2 rounded-full bg-white/55" />
        <span className="h-0.5 w-3 rounded-full bg-white/55" />
      </div>
    </div>
  );
}

function ComputerMockup({ item }: { item: WallpaperItem }) {
  const screenImg = (
    <img
      src={item.src}
      alt={`Papel de parede ${item.title} — Metropax`}
      loading="lazy"
      className="block h-full w-full object-cover"
    />
  );

  const glassSheen = (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.11]"
    />
  );

  switch (item.variant) {
    case "imac-silver":
      return (
        <div className="mx-auto w-full max-w-[360px] pt-1">
          <div className="overflow-hidden rounded-xl border border-zinc-400/40 bg-[#111216] shadow-2xl">
            <div className="relative p-2 pb-1.5">
              <div className="mx-auto mb-1 h-1 w-1 rounded-full bg-zinc-600" />
              <div className="relative aspect-[16/9] overflow-hidden rounded-[4px] bg-black">
                {screenImg}
                {glassSheen}
                <DesktopTaskbar style="dock" />
              </div>
            </div>
            <div className="flex h-6 items-center justify-center bg-gradient-to-b from-zinc-200 to-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-500/60" />
            </div>
          </div>
          <div className="mx-auto h-7 w-14 bg-gradient-to-b from-zinc-400 via-zinc-300 to-zinc-400 [clip-path:polygon(14%_0%,86%_0%,100%_100%,0%_100%)]" />
          <div className="mx-auto h-1.5 w-28 rounded-full bg-gradient-to-r from-zinc-500 via-zinc-200 to-zinc-500 shadow-lg" />
        </div>
      );

    case "macbook-dark":
      return (
        <div className="mx-auto w-full max-w-[380px] pt-2">
          <div className="mx-auto w-[88%] overflow-hidden rounded-t-xl border-[2px] border-zinc-600/70 bg-[#0b0c10] p-2 pb-2.5 shadow-2xl">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[3px] bg-black">
              <div className="pointer-events-none absolute top-0 left-1/2 z-10 h-2 w-12 -translate-x-1/2 rounded-b-md bg-[#0b0c10]" />
              {screenImg}
              {glassSheen}
              <DesktopTaskbar style="dock" />
            </div>
          </div>
          <div className="relative mx-auto h-3.5 w-full rounded-b-xl rounded-t-[2px] bg-gradient-to-b from-zinc-600 via-zinc-700 to-zinc-800 shadow-xl">
            <div className="mx-auto h-1 w-14 rounded-b-full bg-zinc-900/70" />
          </div>
        </div>
      );

    case "studio-display":
      return (
        <div className="mx-auto w-full max-w-[360px] pt-1">
          <div className="overflow-hidden rounded-lg border-[2px] border-zinc-700 bg-[#090a0d] p-1.5 shadow-2xl ring-1 ring-white/10">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[2px] bg-black">
              {screenImg}
              {glassSheen}
              <DesktopTaskbar style="windows" />
            </div>
          </div>
          <div className="mx-auto h-8 w-8 bg-gradient-to-b from-zinc-500 via-zinc-400 to-zinc-600 shadow-inner" />
          <div className="mx-auto h-1.5 w-24 rounded-sm bg-gradient-to-r from-zinc-600 via-zinc-300 to-zinc-600 shadow-md" />
        </div>
      );

    case "ultrabook-silver":
      return (
        <div className="mx-auto w-full max-w-[380px] pt-2">
          <div className="mx-auto w-[86%] rounded-t-xl border border-zinc-300/60 bg-gradient-to-b from-zinc-200 to-zinc-300 p-1.5 shadow-2xl">
            <div className="rounded-[5px] bg-[#14151a] p-1">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[2px] bg-black">
                {screenImg}
                {glassSheen}
                <DesktopTaskbar style="minimal" />
              </div>
            </div>
          </div>
          <div className="mx-auto h-2 w-[96%] bg-gradient-to-b from-zinc-300 to-zinc-400 [clip-path:polygon(4%_0%,96%_0%,100%_100%,0%_100%)]" />
          <div className="mx-auto flex h-2 w-full items-center justify-center rounded-b-lg bg-gradient-to-r from-zinc-400 via-zinc-200 to-zinc-400 shadow-lg">
            <span className="h-0.5 w-10 rounded-full bg-zinc-500/70" />
          </div>
        </div>
      );

    case "office-tilt":
      return (
        <div className="mx-auto w-full max-w-[365px] pt-1 [perspective:1000px]">
          <div className="transition-transform duration-500 [transform:rotateY(-7deg)_rotateX(2deg)] group-hover:[transform:rotateY(0deg)_rotateX(0deg)]">
            <div className="overflow-hidden rounded-lg border border-zinc-600/70 bg-[#121318] p-2 pb-2.5 shadow-2xl">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[3px] bg-black">
                {screenImg}
                {glassSheen}
                <DesktopTaskbar style="windows" />
              </div>
              <div className="mt-1.5 flex items-center justify-between px-1">
                <span className="h-0.5 w-6 rounded-full bg-zinc-700" />
                <span className="h-1 w-1 rounded-full bg-emerald-400/80" />
              </div>
            </div>
            <div className="mx-auto h-6 w-5 bg-gradient-to-b from-zinc-700 to-zinc-800" />
            <div className="mx-auto h-2 w-28 rounded-full bg-gradient-to-r from-zinc-800 via-zinc-600 to-zinc-800 shadow-lg" />
          </div>
        </div>
      );

    case "aio-graphite":
      return (
        <div className="mx-auto w-full max-w-[360px] pt-1">
          <div className="overflow-hidden rounded-2xl border border-zinc-700/80 bg-[#14161c] shadow-2xl">
            <div className="p-1.5 pb-1">
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-black">
                {screenImg}
                {glassSheen}
                <DesktopTaskbar style="windows" />
              </div>
            </div>
            <div className="flex h-4 items-center justify-center bg-gradient-to-r from-zinc-800 via-zinc-700 to-zinc-800">
              <span className="h-1 w-8 rounded-full bg-zinc-500/60" />
            </div>
          </div>
          <div className="mx-auto flex w-28 justify-between px-3">
            <div className="h-6 w-2 -skew-x-[18deg] bg-gradient-to-b from-zinc-600 to-zinc-800" />
            <div className="h-6 w-2 skew-x-[18deg] bg-gradient-to-b from-zinc-600 to-zinc-800" />
          </div>
          <div className="mx-auto h-1 w-32 rounded-full bg-zinc-700/80" />
        </div>
      );

    case "cinema-arch":
      return (
        <div className="mx-auto w-full max-w-[370px] pt-1">
          <div className="overflow-hidden rounded-xl border-[2px] border-amber-200/15 bg-[#0c0d11] p-1.5 shadow-2xl">
            <div className="relative aspect-[16/9] overflow-hidden rounded-md bg-black">
              {screenImg}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/15 via-transparent to-black/15"
              />
              {glassSheen}
              <DesktopTaskbar style="dock" />
            </div>
          </div>
          <div className="mx-auto h-5 w-3 bg-gradient-to-b from-zinc-600 to-zinc-800" />
          <div className="mx-auto h-2.5 w-32 rounded-t-full border-t-2 border-zinc-400/70 bg-gradient-to-b from-zinc-700/60 to-transparent" />
        </div>
      );

    case "laptop-graphite":
      return (
        <div className="mx-auto w-full max-w-[380px] pt-2 [perspective:1000px]">
          <div className="transition-transform duration-500 [transform:rotateY(6deg)_rotateX(2deg)] group-hover:[transform:rotateY(0deg)_rotateX(0deg)]">
            <div className="mx-auto w-[86%] rounded-t-xl border border-zinc-600/80 bg-[#17181f] p-1.5 shadow-2xl">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[4px] bg-black">
                {screenImg}
                {glassSheen}
                <DesktopTaskbar style="minimal" />
              </div>
            </div>
            <div className="mx-auto h-3 w-full rounded-b-xl bg-gradient-to-b from-zinc-700 via-zinc-800 to-zinc-900 shadow-xl">
              <div className="mx-auto h-1 w-12 rounded-b-md bg-zinc-600/70" />
            </div>
          </div>
        </div>
      );

    case "workstation-pro":
      return (
        <div className="mx-auto w-full max-w-[365px] pt-1">
          <div className="overflow-hidden rounded-md border-[2px] border-sky-200/20 bg-[#0b0d12] p-1.5 shadow-2xl">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[2px] bg-black">
              {screenImg}
              {glassSheen}
              <DesktopTaskbar style="windows" />
            </div>
          </div>
          <div className="mx-auto h-9 w-6 rounded-b-sm border-x border-zinc-600/50 bg-gradient-to-b from-zinc-700 via-zinc-800 to-zinc-700" />
          <div className="mx-auto h-1.5 w-32 rounded-sm bg-gradient-to-r from-zinc-700 via-zinc-400 to-zinc-700 shadow-lg" />
        </div>
      );
  }
}

export function MetropaxWallpapersShowcase() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showMockupInModal, setShowMockupInModal] = useState(false);
  const lightboxRef = useRef<HTMLDivElement>(null);

  useFocusTrap(lightboxRef, lightboxIndex !== null);

  const activeItem =
    lightboxIndex !== null ? WALLPAPERS[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopImmediatePropagation();
        setLightboxIndex(null);
      }
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % WALLPAPERS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + WALLPAPERS.length) % WALLPAPERS.length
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
            Série de Papéis de Parede · 9 Campanhas
          </span>
          <h4 className="mt-1 font-body font-semibold text-xl sm:text-2xl text-text-primary">
            Aplicação em telas corporativas
          </h4>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-stroke bg-bg/70 px-3 py-1 text-[11px] text-muted">
          <Monitor className="h-3.5 w-3.5 text-[#89AACC]" />
          <span>Clique em qualquer tela para ampliar</span>
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {WALLPAPERS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setShowMockupInModal(false);
              setLightboxIndex(idx);
            }}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-stroke bg-bg/80 text-left transition-all duration-300 hover:border-[#89AACC]/60 hover:bg-bg"
          >
            <div className="relative flex flex-1 items-center justify-center overflow-hidden px-5 py-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-65 transition-opacity duration-500 group-hover:opacity-95"
                style={{
                  background: `radial-gradient(circle at 50% 45%, ${item.glowColor}, transparent 72%)`,
                }}
              />
              <div className="relative z-10 w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                <ComputerMockup item={item} />
              </div>
              <span className="pointer-events-none absolute top-3 right-3 z-20 inline-flex items-center gap-1 rounded-full border border-white/15 bg-bg/80 px-2.5 py-1 text-[10px] font-medium text-text-primary opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                <ZoomIn className="h-3 w-3 text-[#89AACC]" />
                <span>Ampliar</span>
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-stroke/80 bg-surface/40 px-4 py-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-display text-xs text-[#89AACC]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate font-body font-semibold text-sm text-text-primary">
                    {item.title}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-[11px] text-muted">
                  {item.campaign}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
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
            aria-label={activeItem.title}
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
                  (lightboxIndex - 1 + WALLPAPERS.length) % WALLPAPERS.length
                )
              }
              aria-label="Papel de parede anterior"
              className="fixed left-3 sm:left-6 z-[80] flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-surface/90 text-text-primary backdrop-blur-md transition hover:border-[#89AACC]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % WALLPAPERS.length)
              }
              aria-label="Próximo papel de parede"
              className="fixed right-3 sm:right-6 z-[80] flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-surface/90 text-text-primary backdrop-blur-md transition hover:border-[#89AACC]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="flex w-full max-w-4xl flex-col items-center gap-4">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowMockupInModal(false)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    !showMockupInModal
                      ? "bg-text-primary text-bg"
                      : "border border-stroke bg-surface/80 text-muted hover:text-text-primary"
                  }`}
                >
                  Arte original (16:9)
                </button>
                <button
                  type="button"
                  onClick={() => setShowMockupInModal(true)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    showMockupInModal
                      ? "bg-text-primary text-bg"
                      : "border border-stroke bg-surface/80 text-muted hover:text-text-primary"
                  }`}
                >
                  Ver no mockup
                </button>
              </div>

              {showMockupInModal ? (
                <div
                  className="flex w-full max-w-2xl items-center justify-center rounded-2xl border border-stroke bg-surface/60 p-8 sm:p-12"
                  style={{
                    background: `radial-gradient(circle at 50% 45%, ${activeItem.glowColor}, rgba(10,10,12,0.92) 72%)`,
                  }}
                >
                  <div className="w-full max-w-[520px] scale-110">
                    <ComputerMockup item={activeItem} />
                  </div>
                </div>
              ) : (
                <img
                  src={activeItem.src}
                  alt={`Papel de parede ${activeItem.title} — Metropax`}
                  className="max-h-[72vh] w-auto rounded-2xl border border-stroke shadow-2xl"
                />
              )}

              <div className="text-center">
                <p className="font-body font-semibold text-base sm:text-lg text-text-primary">
                  {String(lightboxIndex + 1).padStart(2, "0")} ·{" "}
                  {activeItem.title}
                </p>
                <p className="text-xs text-muted">
                  {activeItem.campaign} ({lightboxIndex + 1} de{" "}
                  {WALLPAPERS.length})
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
