import { useEffect, useRef } from "react";
import gsap from "gsap";
import { HLS_VIDEO_URL } from "@/data/content";
import { HlsBackgroundVideo } from "./HlsBackgroundVideo";

const MARQUEE_PHRASE = "DESIGN QUE ESCALA E CONVERTE • ";
const MARQUEE_REPEATS = Array.from({ length: 10 }, (_, i) => i);

const SOCIAL_LINKS = [
  { label: "Behance", href: "https://www.behance.net/vinciuazeredo" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/viniazere/" },
];

export function ContactFooter() {
  const marqueeTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = marqueeTrackRef.current;
    if (!track) return;

    const ctx = gsap.context(() => {
      gsap.to(track, {
        xPercent: -50,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    }, track);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-stroke bg-bg pt-16 md:pt-20 pb-8 md:pb-12"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <HlsBackgroundVideo src={HLS_VIDEO_URL} flipped />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-bg to-transparent" />
      </div>
      <div className="relative z-10 mb-14 md:mb-20 overflow-hidden border-y border-white/10 py-5">
        <div
          ref={marqueeTrackRef}
          className="flex w-max whitespace-nowrap will-change-transform"
        >
          <div className="flex shrink-0 items-center">
            {MARQUEE_REPEATS.map((idx) => (
              <span
                key={`a-${idx}`}
                className="font-display italic text-4xl sm:text-5xl md:text-6xl tracking-tight text-text-primary/85 pr-6"
              >
                {MARQUEE_PHRASE}
              </span>
            ))}
          </div>
          <div className="flex shrink-0 items-center" aria-hidden="true">
            {MARQUEE_REPEATS.map((idx) => (
              <span
                key={`b-${idx}`}
                className="font-display italic text-4xl sm:text-5xl md:text-6xl tracking-tight text-text-primary/85 pr-6"
              >
                {MARQUEE_PHRASE}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-center px-6 text-center md:px-10 lg:px-16">
        <span className="text-xs uppercase tracking-[0.3em] text-muted">
          Vamos Conversar
        </span>
        <h2 className="mt-4 max-w-xl text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-text-primary">
          Tem um projeto em{" "}
          <span className="font-display italic font-normal">mente?</span>
        </h2>

        <a
          href="mailto:viniciusazemoreiraleite@gmail.com"
          className="group relative mt-8 inline-flex rounded-full transition-transform duration-300 hover:scale-105"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <span className="relative z-10 inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-surface/90 px-5 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-base text-text-primary backdrop-blur-md transition-colors duration-300 group-hover:border-transparent break-all sm:break-normal">
            <span>viniciusazemoreiraleite@gmail.com</span>
            <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </span>
        </a>
      </div>
      <div className="relative z-10 mx-auto mt-16 md:mt-24 flex max-w-[1200px] flex-col sm:flex-row items-center justify-between gap-6 border-t border-white/10 px-6 pt-8 md:px-10 lg:px-16">
        <div className="flex flex-wrap items-center justify-center gap-6">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="text-xs sm:text-sm text-muted transition-colors duration-200 hover:text-text-primary"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-text-primary/90">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          <span>Disponível para projetos</span>
        </div>
      </div>
    </footer>
  );
}
