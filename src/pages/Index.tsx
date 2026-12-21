import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SelectedWorks } from "@/components/SelectedWorks";
import { About } from "@/components/About";
import { ExperienceAndTools } from "@/components/ExperienceAndTools";
import { ContactFooter } from "@/components/ContactFooter";

export function Index() {
  const { hash } = useLocation();

  useEffect(() => {
    const title = "Vinícius Azeredo | Product Designer · E-Commerce & CRO";
    const description =
      "Designer com 5+ anos, sendo 3 anos em UX/UI e Product Design para produtos digitais e e-commerces. Estudos de caso com métricas reais: Hipromed e Metropax.";
    const url = "https://viniciusazeredo.vercel.app/";
    const image = "https://viniciusazeredo.vercel.app/og-hero.webp";

    document.title = title;
    const setMeta = (selector: string, value: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.content = value;
    };
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = url;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', url);
    setMeta('meta[property="og:image"]', image);
    setMeta('meta[property="og:image:secure_url"]', image);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
    setMeta('meta[name="twitter:image"]', image);

    if (hash) {
      const target = document.getElementById(hash.replace("#", ""));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-bg text-text-primary">
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <Navbar />

      <main id="main-content" className="w-full overflow-x-clip">
        <Hero />
        <SelectedWorks />
        <About />
        <ExperienceAndTools />
      </main>

      <ContactFooter />
    </div>
  );
}

export default Index;
