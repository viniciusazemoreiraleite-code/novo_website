import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ContactFooter } from "@/components/ContactFooter";
import { PROFILE, SELECTED_WORKS } from "@/data/content";

export function NotFound() {
  const featuredWorks = SELECTED_WORKS.filter((item) => item.featured);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `Página não encontrada (404) | ${PROFILE.name}`;
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-bg text-text-primary">
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <Navbar />

      <main
        id="main-content"
        className="mx-auto flex min-h-[65vh] max-w-[1200px] flex-col justify-center px-5 py-20 sm:px-8 lg:px-12"
      >
        <p className="text-sm font-semibold text-[#9BC0E6]">Erro 404</p>
        <h1 className="mt-3 max-w-2xl break-words font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.06] tracking-tight text-text-primary">
          Esta página não existe ou foi movida
        </h1>
        <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-muted">
          O endereço que você acessou não foi encontrado. Volte para a página
          inicial ou acesse diretamente um dos estudos de caso abaixo.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            to="/"
            className="ui-press inline-flex min-h-[44px] items-center gap-2 rounded-full bg-text-primary px-6 py-3 text-sm font-semibold text-bg hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC] focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Voltar para a Home</span>
          </Link>

          {featuredWorks.map((work) => (
            <Link
              key={work.slug}
              to={`/case/${work.slug}`}
              className="ui-press group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-stroke bg-surface px-5 py-3 text-sm font-medium text-text-primary hover:border-[#89AACC] hover:text-[#9BC0E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89AACC]"
            >
              <span>{work.title}</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-150 ease-out-ui group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </main>

      <ContactFooter />
    </div>
  );
}

export default NotFound;
