import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface CarouselSpec {
  id: string;
  title: string;
  subtitle: string;
  slides: string[];
}

interface SeamlessCarouselProps {
  carousel: CarouselSpec;
}
export function SeamlessCarousel({ carousel }: SeamlessCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const dragRef = useRef({ isDown: false, startX: 0, scrollLeft: 0 });

  const total = carousel.slides.length;

  const getSlideWidth = () => {
    const track = trackRef.current;
    if (!track || !track.firstElementChild) return 320;
    return (track.firstElementChild as HTMLElement).offsetWidth;
  };

  const scrollToSlide = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(total - 1, idx));
    const slideW = getSlideWidth();
    track.scrollTo({
      left: clamped * slideW,
      behavior: "smooth",
    });
    setActiveIndex(clamped);
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const slideW = getSlideWidth();
    if (slideW > 0) {
      const idx = Math.round(track.scrollLeft / slideW);
      setActiveIndex(Math.max(0, Math.min(total - 1, idx)));
    }
  };

  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    dragRef.current = {
      isDown: true,
      startX: e.pageX - track.offsetLeft,
      scrollLeft: track.scrollLeft,
    };
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragRef.current.isDown || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - dragRef.current.startX) * 1.25;
    trackRef.current.scrollLeft = dragRef.current.scrollLeft - walk;
  };

  const endDrag = () => {
    dragRef.current.isDown = false;
  };

  return (
    <div className="rounded-2xl border border-stroke bg-bg/70 p-4 sm:p-5">
      <div className="mb-3.5 flex items-center justify-between gap-3">
        <div>
          <h5 className="font-body font-semibold text-xl sm:text-2xl text-text-primary">
            {carousel.title}
          </h5>
          <p className="text-xs text-muted">{carousel.subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono tabular-nums text-muted mr-1">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Slide anterior"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-stroke bg-surface text-text-primary transition hover:border-[#89AACC] disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex + 1)}
            disabled={activeIndex === total - 1}
            aria-label="Próximo slide"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-stroke bg-surface text-text-primary transition hover:border-[#89AACC] disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="relative overflow-hidden rounded-xl border border-stroke bg-black">
        <div
          ref={trackRef}
          onScroll={handleScroll}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={endDrag}
          onMouseLeave={endDrag}
          className="flex gap-0 overflow-x-auto snap-x snap-mandatory scroll-smooth cursor-grab active:cursor-grabbing select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {carousel.slides.map((src, i) => (
            <div
              key={src}
              className="w-[82%] sm:w-[62%] md:w-[54%] shrink-0 snap-start"
            >
              <img
                src={src}
                alt={`${carousel.title} — tela ${i + 1}`}
                loading="lazy"
                draggable={false}
                className="block h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {carousel.slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => scrollToSlide(i)}
              aria-label={`Ir para tela ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? "w-6 accent-gradient"
                  : "w-1.5 bg-stroke hover:bg-muted"
              }`}
            />
          ))}
        </div>
        <span className="text-[11px] text-muted">
          Arraste ou use as setas →
        </span>
      </div>
    </div>
  );
}
