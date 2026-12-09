import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { SeamlessCarousel, type CarouselSpec } from "./SeamlessCarousel";
import { useFocusTrap } from "@/hooks/useFocusTrap";

type SevenXBrand = "bullsbet" | "jogao";

const SEVEN_BASE = "/images/assets/Artes portfólio Seven";

const BULLSBET_CAROUSELS: CarouselSpec[] = [
  {
    id: "bullspot",
    title: "Bullspot",
    subtitle: "Carrossel contínuo · 8 telas · Mecânica e narrativa promocional",
    slides: [
      `${SEVEN_BASE}/Bullspot - Finalizado/1. Capa.webp`,
      `${SEVEN_BASE}/Bullspot - Finalizado/2. Minor bullspot.webp`,
      `${SEVEN_BASE}/Bullspot - Finalizado/3. Cresceu estourou.webp`,
      `${SEVEN_BASE}/Bullspot - Finalizado/4. Seu passe para o pote.webp`,
      `${SEVEN_BASE}/Bullspot - Finalizado/5. A casa banca.webp`,
      `${SEVEN_BASE}/Bullspot - Finalizado/6. Caiu no saldo.webp`,
      `${SEVEN_BASE}/Bullspot - Finalizado/7. Estourou recomecou.webp`,
      `${SEVEN_BASE}/Bullspot - Finalizado/8. Final.webp`,
    ],
  },
  {
    id: "nova-loja",
    title: "Nova Loja",
    subtitle: "Carrossel contínuo · 6 telas · Lançamento e guia de uso",
    slides: [
      `${SEVEN_BASE}/Nova Loja - Finalizado/1. Capa.webp`,
      `${SEVEN_BASE}/Nova Loja - Finalizado/2. Aprendiz.webp`,
      `${SEVEN_BASE}/Nova Loja - Finalizado/3. Visualizar e comprar.webp`,
      `${SEVEN_BASE}/Nova Loja - Finalizado/4. Aviso.webp`,
      `${SEVEN_BASE}/Nova Loja - Finalizado/5. Valores.webp`,
      `${SEVEN_BASE}/Nova Loja - Finalizado/6. Final.webp`,
    ],
  },
  {
    id: "uma-ficha-por-dia",
    title: "Uma ficha por dia",
    subtitle: "Carrossel contínuo · 6 telas · Campanha de engajamento diário",
    slides: [
      `${SEVEN_BASE}/Uma ficha por dia - Finalizado/1. Capa.webp`,
      `${SEVEN_BASE}/Uma ficha por dia - Finalizado/2. Primeiro passo.webp`,
      `${SEVEN_BASE}/Uma ficha por dia - Finalizado/3. Qual minigame.webp`,
      `${SEVEN_BASE}/Uma ficha por dia - Finalizado/4. Relógio conta.webp`,
      `${SEVEN_BASE}/Uma ficha por dia - Finalizado/5. Missões.webp`,
      `${SEVEN_BASE}/Uma ficha por dia - Finalizado/6. Final.webp`,
    ],
  },
];

const BULLSBET_POSTS = [
  {
    title: "Jogo responsável",
    src: `${SEVEN_BASE}/Calma (Jogo responsável).webp`,
  },
  {
    title: "Atendimento 24h",
    src: `${SEVEN_BASE}/Precisou A gente esta aqui_2.webp`,
  },
  {
    title: "Segurança & Dados",
    src: `${SEVEN_BASE}/Sua seguranca vem primeiro.webp`,
  },
  {
    title: "Plataforma regulamentada",
    src: `${SEVEN_BASE}/apostar em uma plataforma regulamentada_2.webp`,
  },
  {
    title: "Super Odd · Brasil x Austrália",
    src: `${SEVEN_BASE}/Super Odd - Brasil x Austrália.webp`,
  },
];

const BULLSBET_BANNERS = [
  { title: "Banner Bullspot", src: `${SEVEN_BASE}/Banner - Bullspot.webp` },
  {
    title: "Estamos de volta",
    src: `${SEVEN_BASE}/Banner - estamos de volta_2.webp`,
  },
  { title: "Prêmio RA 2026", src: `${SEVEN_BASE}/Banner RA 2026.webp` },
];

const BULLSBET_POPUPS = [
  {
    title: "100 Voos no JetX",
    src: `${SEVEN_BASE}/INBOX 100 VOOS NO JETX.webp`,
  },
  {
    title: "50 Rodadas no Mines",
    src: `${SEVEN_BASE}/POPUP 50 RODADAS NO MINES.webp`,
  },
  {
    title: "60 Giros Macaco Sortudo",
    src: `${SEVEN_BASE}/POPUP 60 GIROS MACACO SORTUDO.webp`,
  },
  {
    title: "100 Giros Fortune Tiger",
    src: `${SEVEN_BASE}/POPUP 100 GIROS FORTUNE TIGER.webp`,
  },
  {
    title: "Depósito de 30 · Gates",
    src: `${SEVEN_BASE}/POPUP DEPÓSITO DE 30 GATES.webp`,
  },
];

const JOGAO_POSTS = [
  {
    title: "Confira antes de clicar",
    src: `${SEVEN_BASE}/confira antes de clicar.webp`,
  },
  {
    title: "Fazer pausa faz parte do jogo",
    src: `${SEVEN_BASE}/fazer pausa faz parte do jogo.webp`,
  },
  {
    title: "Substituto dourado",
    src: `${SEVEN_BASE}/Substituto dourado - Jogão.webp`,
  },
  { title: "Voltamos!", src: `${SEVEN_BASE}/voltamos!.webp` },
];

const JOGAO_BANNERS = [
  { title: "A Jogão tá on", src: `${SEVEN_BASE}/A jogão tá on.webp` },
  {
    title: "Prêmio RA 2026 · Jogão",
    src: `${SEVEN_BASE}/Banner RA 2026 Jogão.webp`,
  },
];

export function SevenXShowcase() {
  const [brand, setBrand] = useState<SevenXBrand>("bullsbet");
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(
    null
  );
  const lightboxRef = useRef<HTMLDivElement>(null);

  useFocusTrap(lightboxRef, lightbox !== null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopImmediatePropagation();
        setLightbox(null);
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [lightbox]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-stroke bg-bg/70 p-4">
        <div>
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#89AACC]">
            Separação por marca
          </span>
          <p className="mt-0.5 text-xs text-muted">
            Alterne entre as entregas visuais de Bullsbet e Jogão
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Selecionar marca SevenX Gaming"
          className="flex w-full sm:w-auto sm:inline-flex rounded-full border border-stroke bg-surface p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={brand === "bullsbet"}
            onClick={() => setBrand("bullsbet")}
            className={`flex-1 sm:flex-none text-center rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium transition ${
              brand === "bullsbet"
                ? "accent-gradient text-bg shadow"
                : "text-muted hover:text-text-primary"
            }`}
          >
            Bullsbet (+36%)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={brand === "jogao"}
            onClick={() => setBrand("jogao")}
            className={`flex-1 sm:flex-none text-center rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium transition ${
              brand === "jogao"
                ? "accent-gradient text-bg shadow"
                : "text-muted hover:text-text-primary"
            }`}
          >
            Jogão (+59%)
          </button>
        </div>
      </div>
      <AnimatePresence mode="wait">
        {brand === "bullsbet" ? (
          <motion.div
            key="bullsbet"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="overflow-hidden rounded-2xl border border-stroke bg-bg">
              <img
                src={`${SEVEN_BASE}/Bulls thumb banner.webp`}
                alt="Banner da marca Bullsbet — SevenX Gaming"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="space-y-4">
              <span className="block text-[11px] uppercase tracking-[0.25em] text-[#89AACC]">
                Carrosséis Contínuos · Instagram
              </span>
              {BULLSBET_CAROUSELS.map((carousel) => (
                <SeamlessCarousel key={carousel.id} carousel={carousel} />
              ))}
            </div>
            <div>
              <span className="mb-3 block text-[11px] uppercase tracking-[0.25em] text-[#89AACC]">
                Posts de Feed · Bullsbet
              </span>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {BULLSBET_POSTS.map((post) => (
                  <button
                    key={post.src}
                    type="button"
                    onClick={() => setLightbox(post)}
                    className="group overflow-hidden rounded-xl border border-stroke bg-bg text-left transition hover:border-[#89AACC]"
                  >
                    <div className="aspect-[4/5] overflow-hidden">
                      <img
                        src={post.src}
                        alt={post.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="px-3 py-2 text-xs text-muted group-hover:text-text-primary">
                      {post.title}
                    </div>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="mb-3 block text-[11px] uppercase tracking-[0.25em] text-[#89AACC]">
                Banners do Site · Bullsbet
              </span>
              <div className="grid grid-cols-1 gap-3">
                {BULLSBET_BANNERS.map((banner) => (
                  <button
                    key={banner.src}
                    type="button"
                    onClick={() => setLightbox(banner)}
                    className="group overflow-hidden rounded-xl border border-stroke bg-bg text-left transition hover:border-[#89AACC]"
                  >
                    <img
                      src={banner.src}
                      alt={banner.title}
                      loading="lazy"
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="mb-3 block text-[11px] uppercase tracking-[0.25em] text-[#89AACC]">
                Pop-ups na Plataforma · Bullsbet
              </span>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {BULLSBET_POPUPS.map((popup) => (
                  <button
                    key={popup.src}
                    type="button"
                    onClick={() => setLightbox(popup)}
                    className="group overflow-hidden rounded-xl border border-stroke bg-bg text-left transition hover:border-[#89AACC]"
                  >
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={popup.src}
                        alt={popup.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="px-3 py-2 text-xs text-muted group-hover:text-text-primary">
                      {popup.title}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="jogao"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="overflow-hidden rounded-2xl border border-stroke bg-bg">
              <img
                src={`${SEVEN_BASE}/jogao thumb banner.webp`}
                alt="Banner da marca Jogão — SevenX Gaming"
                className="w-full h-auto object-cover"
              />
            </div>
            <div>
              <span className="mb-3 block text-[11px] uppercase tracking-[0.25em] text-[#89AACC]">
                Posts de Feed · Jogão
              </span>
              <div className="grid grid-cols-2 gap-3">
                {JOGAO_POSTS.map((post) => (
                  <button
                    key={post.src}
                    type="button"
                    onClick={() => setLightbox(post)}
                    className="group overflow-hidden rounded-xl border border-stroke bg-bg text-left transition hover:border-[#89AACC]"
                  >
                    <div className="aspect-[4/5] overflow-hidden">
                      <img
                        src={post.src}
                        alt={post.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="px-3 py-2 text-xs text-muted group-hover:text-text-primary">
                      {post.title}
                    </div>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="mb-3 block text-[11px] uppercase tracking-[0.25em] text-[#89AACC]">
                Banners do Site · Jogão
              </span>
              <div className="grid grid-cols-1 gap-3">
                {JOGAO_BANNERS.map((banner) => (
                  <button
                    key={banner.src}
                    type="button"
                    onClick={() => setLightbox(banner)}
                    className="group overflow-hidden rounded-xl border border-stroke bg-bg text-left transition hover:border-[#89AACC]"
                  >
                    <img
                      src={banner.src}
                      alt={banner.title}
                      loading="lazy"
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {lightbox && (
          <motion.div
            ref={lightboxRef}
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightbox(null);
            }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-bg/92 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.title}
          >
            <div className="relative max-w-4xl w-full overflow-hidden rounded-2xl border border-stroke bg-surface">
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Fechar visualização"
                className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-bg/80 text-text-primary backdrop-blur-md hover:bg-bg"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="max-h-[82vh] w-full object-contain bg-bg"
              />
              <div className="px-5 py-3 text-sm text-text-primary border-t border-stroke">
                {lightbox.title}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
