# Vinícius Azeredo — Portfólio (UX/UI & Web Designer)

Portfólio pessoal de **Vinícius Azeredo**, UX/UI & Web Designer com mais de 5 anos de experiência em projetos reais escaláveis e de alta conversão.

**Site publicado:** [viniciusazeredo.vercel.app](https://viniciusazeredo.vercel.app/)

---

## Stack Tecnológica

- **Framework & Build:** React 19 + Vite 6 + TypeScript
- **Estilização:** Tailwind CSS (`tailwindcss-animate`)
- **Animações & Motion:** GSAP (`ScrollTrigger`) + Framer Motion
- **Mídia:** `hls.js` para streaming de vídeo de fundo em HLS
- **Roteamento:** React Router DOM
- **Ícones:** Lucide React
- **Deploy:** Vercel

---

## Estrutura & Funcionalidades

- **Loading Screen:** Contador animado (`000 → 100`), palavras rotativas e barra de progresso em gradiente.
- **Hero & Navegação Flutuante:** Navbar em pílula com monograma `VA`, vídeo de fundo em HLS, entrada coreografada com GSAP, especialidades rotativas e retrato circular com anel externo e *pulse* inicial.
- **Projetos em Destaque (Bento Grid 7/5/5/7):**
  - **Hipromed Produtos Médicos:** E-commerce B2C em WordPress, métricas reais de CRO/automação e visualizador recolhível/expansível da home completa.
  - **Henrietta's Cafe:** Presença digital responsiva em HTML, SCSS e Vibe Coding com link ao vivo.
  - **SevenX Gaming:** Separação interativa entre **Bullsbet (+36%)** e **Jogão (+68%)**, com **carrosséis panorâmicos contínuos** (`Bullspot`, `Nova Loja`, `Uma ficha por dia`), posts, banners e pop-ups.
  - **Zestly:** Landing page B2B em Framer para inteligência de dados no varejo sazonal.
- **Outros Cases (Behance):** Acesso direto aos projetos **Metropet** e **Planos Metropax**.
- **Experiências & Ferramentas:** Trajetória profissional, graduação, cursos, áreas de atuação, stack de ferramentas e download do currículo em PDF.
- **Laboratório Visual:** Galeria *parallax* em 2 colunas com centro fixado via GSAP `ScrollTrigger` e *Lightbox* adaptativo (exibe imagens horizontais e verticais sem cortes).
- **Métricas & Rodapé:** Vídeo HLS invertido, marquee infinito com GSAP, CTA direto por e-mail, links sociais e indicador de disponibilidade.

---

## SEO & Publicação

- `public/robots.txt` liberando buscadores e robôs de IA (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, etc.).
- `public/sitemap.xml` apontando para a URL canônica.
- `vercel.json` configurado com `trailingSlash: false`, redirects permanentes `301` (`/index.html` e `/home` → `/`) e cabeçalho `X-Robots-Tag: index, follow`.
- `index.html` com `meta description`, `canonical`, dados estruturados `JSON-LD`, Open Graph (`public/og-hero.png` em `1200×630`) e conteúdo semântico pré-renderizado dentro de `#root`.

---

## Estrutura de Pastas

```text
├── public/
│   ├── images/              # Imagens WebP dos cases, carrosséis e currículo PDF
│   ├── og-hero.png          # Imagem Open Graph (1200×630)
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/          # Seções, modais, carrossel contínuo e vídeo HLS
│   ├── data/content.ts      # Dados centralizados de perfil, cases, experiências e galeria
│   ├── pages/Index.tsx      # Página principal
│   ├── App.tsx
│   ├── index.css            # Tokens HSL, fontes e animações customizadas
│   └── main.tsx
├── index.html
├── tailwind.config.ts
├── vercel.json
└── vite.config.ts
```

---

## Como Rodar Localmente

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento (http://localhost:5173)
npm run dev

# Gerar build de produção (dist/)
npm run build

# Pré-visualizar build de produção
npm run preview
```

### Deploy na Vercel (CLI)

```bash
npx vercel login
npx vercel link
npx vercel --prod
```

---

## Contato

- **E-mail:** [viniciusazemoreiraleite@gmail.com](mailto:viniciusazemoreiraleite@gmail.com)
- **LinkedIn:** [linkedin.com/in/viniazere](https://www.linkedin.com/in/viniazere/)
- **Behance:** [behance.net/vinciuazeredo](https://www.behance.net/vinciuazeredo)
