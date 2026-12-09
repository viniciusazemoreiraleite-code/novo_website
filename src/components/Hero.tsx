import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { HLS_VIDEO_URL } from "@/data/content";
import { HlsBackgroundVideo } from "./HlsBackgroundVideo";

interface HeroProps {
  ready: boolean;
}

const ROLES = [
  "UX/UI Designer",
  "Product Designer",
  "Web Designer",
  "Designer Gráfico",
];

export function Hero({ ready }: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2000);
    return () => window.clearInterval(interval);
  }, []);
  useEffect(() => {
    if (!ready || !containerRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".name-reveal",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2, delay: 0.1 }
      ).fromTo(
        ".blur-in",
        { opacity: 0, filter: "blur(10px)", y: 20 },
        {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          duration: 1,
          stagger: 0.1,
        },
        0.3
      );
    }, containerRef);

    return () => ctx.revert();
  }, [ready]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-28 text-center"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <HlsBackgroundVideo src={HLS_VIDEO_URL} />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent" />
      </div>
      <div className="relative z-10 flex flex-col items-center">
        <p className="blur-in text-xs text-muted uppercase tracking-[0.3em] mb-8">
          PORTFÓLIO &apos;26
        </p>

        <h1 className="name-reveal text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-display font-bold leading-[0.95] tracking-tight text-text-primary mb-6">
          Vinícius Azeredo
        </h1>

        <p className="blur-in text-base md:text-xl text-muted mb-5">
          Trabalho como{" "}
          <span
            key={roleIndex}
            className="font-display font-semibold text-text-primary animate-role-fade-in inline-block text-xl md:text-2xl mx-1"
          >
            {ROLES[roleIndex]}
          </span>{" "}
          em produtos digitais reais.
        </p>

        <p className="blur-in text-sm md:text-base text-muted max-w-md mb-12 leading-relaxed">
          UX/UI, Product & Web Designer com mais de 5 anos de experiência em projetos reais
          escaláveis e de alta conversão.
        </p>
        <div className="blur-in inline-flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => scrollTo("work")}
            className="group relative rounded-full transition-transform duration-300 hover:scale-105"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <span className="relative z-10 block rounded-full bg-text-primary px-7 py-3.5 text-sm font-medium text-bg transition-colors duration-300 group-hover:bg-bg group-hover:text-text-primary">
              Ver Cases
            </span>
          </button>
          <button
            type="button"
            onClick={() => scrollTo("contact")}
            className="group relative rounded-full transition-transform duration-300 hover:scale-105"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <span className="relative z-10 block rounded-full border-2 border-stroke bg-bg px-7 py-3.5 text-sm font-medium text-text-primary transition-colors duration-300 group-hover:border-transparent">
              Fale comigo...
            </span>
          </button>
        </div>
        <div className="blur-in relative mt-9 flex items-center justify-center">
          {ready && (
            <span
              aria-hidden="true"
              className="animate-avatar-pulse-intro pointer-events-none absolute -inset-2 rounded-full border-2 border-[#89AACC]/90 shadow-[0_0_20px_rgba(137,170,204,0.65)]"
            />
          )}
          {ready && (
            <span
              aria-hidden="true"
              className="animate-avatar-pulse pointer-events-none absolute -inset-2.5 rounded-full border border-[#89AACC]/45"
            />
          )}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 rounded-full border border-white/25"
          />
          <div className="relative h-[76px] w-[76px] md:h-[90px] md:w-[90px] overflow-hidden rounded-full border border-white/15 bg-surface shadow-[0_8px_30px_rgba(0,0,0,0.55)]">
            <img
              src="/images/Vinícius_Azeredo_Img.webp"
              alt="Retrato de Vinícius Azeredo"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
      <div className="blur-in absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3">
        <span className="text-xs text-muted uppercase tracking-[0.2em]">
          SCROLL
        </span>
        <div className="relative h-10 w-px overflow-hidden bg-stroke">
          <div className="animate-scroll-down absolute inset-x-0 top-0 h-5 accent-gradient" />
        </div>
      </div>
    </section>
  );
}
