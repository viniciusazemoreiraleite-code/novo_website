import { type MouseEvent, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/content";

type NavKey = "Cases" | "Sobre" | "Experiência" | "Contato";

const NAV_ITEMS: { label: NavKey; targetId: string }[] = [
  { label: "Cases", targetId: "work" },
  { label: "Sobre", targetId: "sobre" },
  { label: "Experiência", targetId: "experiencia" },
  { label: "Contato", targetId: "contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const handleLogoClick = (e: MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);
    if (isHome) {
      e.preventDefault();
      if (location.hash) {
        navigate("/", { replace: true });
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSectionNav = (targetId: string) => {
    setMobileOpen(false);
    if (!isHome) {
      navigate(`/#${targetId}`);
      return;
    }
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full max-w-full overflow-x-clip border-b transition-colors duration-200 ${
        scrolled || mobileOpen
          ? "border-stroke bg-bg/95 backdrop-blur-md"
          : "border-transparent bg-bg/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 sm:h-20 max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-8 lg:px-12">
        <Link
          to="/"
          onClick={handleLogoClick}
          aria-label="Vinícius Azeredo, voltar para a página inicial"
          className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-full py-1 text-text-primary transition-colors duration-200 hover:text-[#9BC0E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC] focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
        >
          <span className="font-display text-base font-bold tracking-tight">
            {PROFILE.name}
          </span>
        </Link>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-2"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleSectionNav(item.targetId)}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted transition-colors duration-200 hover:bg-surface hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC] focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              {item.label}
            </button>
          ))}

          <a
            href={PROFILE.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="ui-press ml-1 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-stroke bg-surface px-4 py-2 text-sm font-medium text-text-primary hover:border-[#89AACC] hover:text-[#9BC0E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC] focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <span>Baixar CV</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-2 md:hidden">
          <a
            href={PROFILE.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1 whitespace-nowrap rounded-full border border-stroke bg-surface px-3.5 py-2 text-xs font-medium text-text-primary transition-colors hover:border-[#89AACC] hover:text-[#9BC0E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC]"
          >
            <span>CV</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stroke bg-surface text-text-primary transition-colors hover:border-[#89AACC] hover:text-[#9BC0E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Menu mobile"
          className="border-t border-stroke bg-bg px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleSectionNav(item.targetId)}
                className="w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-text-primary transition-colors hover:bg-surface hover:text-[#9BC0E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC]"
              >
                {item.label}
              </button>
            ))}
            <a
              href={PROFILE.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-stroke bg-surface px-4 py-3 text-sm font-medium text-text-primary transition-colors hover:border-[#89AACC] hover:text-[#9BC0E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC]"
            >
              <span>Baixar currículo (PDF)</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
