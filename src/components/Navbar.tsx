import { useEffect, useState } from "react";

type NavKey = "Início" | "Cases" | "Experiência";

const NAV_ITEMS: { label: NavKey; targetId: string }[] = [
  { label: "Início", targetId: "home" },
  { label: "Cases", targetId: "work" },
  { label: "Experiência", targetId: "experiencia" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<NavKey>("Início");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 100);

      const workEl = document.getElementById("work");
      const expEl = document.getElementById("experiencia");
      const scrollMid = window.scrollY + window.innerHeight * 0.35;

      if (expEl && scrollMid >= expEl.offsetTop) {
        setActive("Experiência");
      } else if (workEl && scrollMid >= workEl.offsetTop) {
        setActive("Cases");
      } else {
        setActive("Início");
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string, key?: NavKey) => {
    if (key) setActive(key);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-3 sm:px-4 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto inline-flex max-w-full items-center rounded-full backdrop-blur-md border border-white/10 bg-surface px-1.5 sm:px-2 py-1.5 sm:py-2 transition-shadow duration-300 ${
          scrolled ? "shadow-md shadow-black/10" : ""
        }`}
      >
        <button
          type="button"
          onClick={() => scrollTo("home", "Início")}
          aria-label="Voltar ao topo"
          className="group relative flex h-9 w-9 items-center justify-center rounded-full p-[1.5px] transition-transform duration-300 hover:scale-110"
        >
          <span className="absolute inset-0 rounded-full accent-gradient transition-opacity duration-300 group-hover:opacity-0" />
          <span className="absolute inset-0 rounded-full accent-gradient-reverse opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="relative z-10 flex h-full w-full items-center justify-center rounded-full bg-bg font-display italic text-[13px] text-text-primary">
            VA
          </span>
        </button>
        <span
          aria-hidden="true"
          className="hidden sm:block w-px h-5 bg-stroke mx-1"
        />
        <div className="flex items-center gap-0.5 sm:gap-1 ml-1 sm:ml-0">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.label;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => scrollTo(item.targetId, item.label)}
                className={`text-[11px] sm:text-sm rounded-full px-2.5 sm:px-4 py-1.5 sm:py-2 whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? "text-text-primary bg-stroke/50"
                    : "text-muted hover:text-text-primary hover:bg-stroke/50"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <span
          aria-hidden="true"
          className="hidden sm:block w-px h-5 bg-stroke mx-1"
        />
        <button
          type="button"
          onClick={() => scrollTo("contact")}
          className="group relative ml-1 sm:ml-0 rounded-full text-xs sm:text-sm text-text-primary"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[2px] rounded-full accent-gradient-animated opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <span className="relative z-10 inline-flex items-center gap-1 rounded-full bg-surface px-2.5 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-sm whitespace-nowrap backdrop-blur-md">
            <span>Contato</span>
            <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </span>
        </button>
      </nav>
    </header>
  );
}
