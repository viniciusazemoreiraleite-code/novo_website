# Vinícius Azeredo: Portfólio (Product Designer, E-Commerce e CRO)

Portfólio pessoal de Vinícius Azeredo. Designer com 5+ anos, sendo 3 anos em UX/UI e Product Design para produtos digitais e e-commerces.

**Site publicado:** [viniciusazeredo.vercel.app](https://viniciusazeredo.vercel.app/)

## Stack Tecnológica

- **Framework e Build:** React 19 + Vite 6 + TypeScript
- **Estilização:** Tailwind CSS (`tailwindcss-animate`)
- **Roteamento e SSR/Prerender:** React Router DOM 7 (`BrowserRouter` no cliente, `StaticRouter` + `renderToString` no build)
- **Ícones:** Lucide React
- **Deploy:** Vercel (arquivos estáticos prerenderizados com `cleanUrls: true`)

## Estrutura do Site

- **Home (`/`):**
  - **Hero:** retrato, posicionamento, disponibilidade (remoto no Brasil e híbrido/presencial em BH), CTAs principais e 3 indicadores de impacto (`3 anos`, `-40% espera`, `+45% leads`).
  - **Estudos de caso:** Hipromed Produtos Médicos e LP Planos Metropax, seguidos pelos projetos complementares Zestly e Henrietta's Cafe.
  - **Sobre mim:** narrativa da transição de Design Gráfico para UX/UI e Product Design.
  - **Experiência e ferramentas:** histórico profissional em ordem cronológica reversa (com destaque e link direto para os cases de Produto e CRO), formação acadêmica, cursos e ferramentas agrupadas por disciplina (Produto e CRO, Pesquisa e Dados, Design e Sistemas, Front-end e Publicação, IA no Fluxo de Trabalho).
  - **Rodapé e contato:** e-mail direto, LinkedIn, Behance e currículo em PDF.
- **Estudos de caso (`/case/:slug`):** páginas individuais prerenderizadas para `hipromed`, `metropax`, `zestly` e `henriettas` com métricas contextualizadas (período, base e escopo), processo por etapas, paleta de cores copiável, tipografia, galeria, visualizador expansível de página completa, aprendizados e CTA de contato.
- **Página 404 (`/404` e `dist/404.html`):** página dedicada para rotas inexistentes com retorno para a Home e atalhos para os estudos de caso principais.

## SEO, GEO e Performance

- **Prerender estático (texto no HTML via SSR):** `scripts/prerender.mjs` gera HTML completo dentro de `#root` para `/`, `/case/hipromed`, `/case/metropax`, `/case/zestly`, `/case/henriettas` e `/404`, garantindo leitura integral por Googlebot e crawlers de IA sem depender de JavaScript.
- **Metadados e Open Graph por rota:** `title`, `meta description`, `canonical`, `og:*` e `twitter:*` exclusivos para Home e para cada estudo de caso.
- **Dados estruturados (Schema JSON-LD):** `Person`, `ProfilePage`, `WebSite` e `ItemList` na Home; `Person`, `Article` e `BreadcrumbList` em cada estudo de caso.
- **Indexação e GEO:** `public/robots.txt` liberando buscadores e agentes de IA (`GPTBot`, `ChatGPT-User`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`), `public/sitemap.xml` com todas as 5 URLs canônicas, `public/llms.txt` em texto puro (`Content-Type: text/plain; charset=utf-8`), e zero diretivas `noindex`.
- **Canonical e Redirects 301:** configurados em `vercel.json` (`trailingSlash: false`, `cleanUrls: true`, redirects `301` de `/index.html`, `/home` e `/portfolio` para `/`).
- **Mídia e acessibilidade:** todas as imagens exibidas em `.webp` com atributo `alt` descritivo, HTML semântico (`header`, `nav`, `main`, `section`, `article`, `figure`, `figcaption`, `footer`), foco visível para teclado, `prefers-reduced-motion` respeitado e layout protegido contra scroll horizontal no mobile.

## Estrutura de Pastas

```text
├── public/
│   ├── images/              # Imagens WebP dos projetos e currículo em PDF
│   ├── llms.txt             # Resumo estruturado para IAs (GEO)
│   ├── og-hero.webp         # Imagem Open Graph (1200x630)
│   ├── robots.txt
│   └── sitemap.xml
├── scripts/
│   └── prerender.mjs        # Geração de HTML estático, metas e JSON-LD por rota
├── src/
│   ├── components/          # Navbar, Hero, SelectedWorks, About, ExperienceAndTools, ExpandableFullPage, ContactFooter
│   ├── data/content.ts      # Conteúdo centralizado de perfil, cases, experiências e ferramentas
│   ├── hooks/useFocusTrap.ts
│   ├── pages/               # Index.tsx, CaseStudy.tsx, NotFound.tsx
│   ├── App.tsx
│   ├── entry-server.tsx     # Entrada SSR para prerender
│   ├── index.css            # Tokens CSS, curvas de transição e acessibilidade
│   └── main.tsx             # Hidratação (hydrateRoot) e renderização cliente
├── index.html
├── tailwind.config.ts
├── vercel.json
└── vite.config.ts
```

## Como Rodar Localmente

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Contato

- **E-mail:** [viniciusazeredomleite@hotmail.com](mailto:viniciusazeredomleite@hotmail.com)
- **LinkedIn:** [linkedin.com/in/viniazere](https://www.linkedin.com/in/viniazere/)
- **Behance:** [behance.net/vinciuazeredo](https://www.behance.net/vinciuazeredo)
