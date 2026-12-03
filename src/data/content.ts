export interface WorkMetric {
  value: string;
  label: string;
}

export interface WorkItem {
  id: string;
  title: string;
  category: string;
  period: string;
  role: string;
  client: string;
  highlightBadge: string;
  image: string;
  fullHomeImage?: string;
  gallery: string[];
  colSpan: string;
  shortSummary: string;
  summary: string;
  challenge: string;
  process: string[];
  metrics: WorkMetric[];
  deliverables: string[];
  liveUrl?: string;
  liveLabel?: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  image: string;
  readTime: string;
  date: string;
  excerpt: string;
  href: string;
  external?: boolean;
}

export interface ExplorationItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  rotation: number;
  column: "left" | "right";
}

export const HLS_VIDEO_URL =
  "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

export const PROFILE = {
  name: "Vinícius Azeredo",
  initials: "VA",
  city: "Belo Horizonte",
  email: "viniciusazeredomleite@hotmail.com",
  whatsapp:
    "https://wa.me/5531982142508?text=Ol%C3%A1%2C%20vim%20pelo%20do%20seu%20site%2C%20podemos%20conversar%3F",
  linkedin: "https://www.linkedin.com/in/viniazere/",
  behance: "https://www.behance.net/vinciuazeredo",
  instagram: "https://www.instagram.com/viniciusmlft/",
  resumePdf: "/images/Vinicius_Azeredo_Designer.pdf",
};

export const SELECTED_WORKS: WorkItem[] = [
  {
    id: "hipromed",
    title: "Hipromed Produtos Médicos",
    category: "E-Commerce · Saúde · UX/UI",
    period: "Fev 2025 — Nov 2025",
    role: "Analista de E-Commerce com foco em UX/UI",
    client: "Hipromed Produtos Médicos",
    highlightBadge: "100% triagem automatizada · -40% espera",
    image: "/images/Hipromed-100.jpg.webp",
    fullHomeImage: "/images/hipromed.com.br_ 1.webp",
    gallery: [
      "/images/hipromedhomepage.webp",
      "/images/hipromedloja.webp",
    ],
    colSpan: "md:col-span-7",
    shortSummary:
      "Uma nova experiência de compra digital para produtos médicos.",
    summary:
      "Da operação B2B restrita a consultores para uma experiência digital B2C: posicionamento, e-commerce em WordPress, otimização baseada em dados e automação de atendimento.",
    challenge:
      "A Hipromed dependia exclusivamente de consultores em uma plataforma fechada de orçamentos B2B (Unimed, Felício Rocho, Ciências Médicas) e possuía apenas uma página institucional básica. Era preciso abrir uma vitrine B2C confiável para clínicas menores, estudantes e consumidores finais sem perder a operação B2B — e resolver gargalos de 1 a 3 horas no atendimento via WhatsApp.",
    process: [
      "Benchmark competitivo (Dormed e Magazine Médica) para definir arquitetura de catálogo e posicionamento de confiança.",
      "Prototipagem no Figma com validação semanal junto ao comercial e diretoria, seguida de implementação ponta a ponta em WordPress.",
      "CRO na Home e catálogo: reposicionamento de prova social para priorizar vitrine de produtos, simulação de frete por CEP, parcelamento e reorganização de filtros + mini banners.",
      "Diagnóstico com mapas de calor e gravações no Microsoft Clarity que levou à proposta e implementação de chatbot de triagem inicial.",
    ],
    metrics: [
      { value: "100%", label: "Triagem inicial automatizada" },
      { value: "-40%", label: "Tempo de espera no atendimento" },
      { value: "+30%", label: "Buscas por produtos filtrados" },
      { value: "-15%", label: "Desistências em orçamentos" },
    ],
    deliverables: [
      "Figma",
      "UX/UI Design",
      "WordPress",
      "CRO & Catálogo",
      "Microsoft Clarity",
      "Design System",
      "Automação com chatbot",
      "HTML/CSS",
    ],
  },
  {
    id: "henriettas",
    title: "Henrietta's Cafe",
    category: "Web Design · UX/UI",
    period: "Projeto Web",
    role: "UX/UI Designer",
    client: "Henrietta's Cafe (South New Jersey)",
    highlightBadge: "Site institucional · HTML & SCSS",
    image: "/images/Henrietta's Mockup Desktop_Mobile.webp",
    gallery: [
      "/images/henrietta-s.vercel.app_.webp",
      "/images/henrietta-s.vercel.app_order.webp",
    ],
    colSpan: "md:col-span-5",
    shortSummary: "Presença digital acolhedora para uma cafeteria local.",
    summary:
      "Uma presença digital acolhedora para apresentar a cafeteria, destacar seus produtos e aproximar clientes das opções de pedidos online.",
    challenge:
      "A página precisava expressar a personalidade acolhedora da cafeteria e, ao mesmo tempo, organizar conteúdos úteis para diferentes intenções: conhecer a marca, explorar o cardápio (confeitaria, cafés e opções leves), verificar localização/horários e incentivar pedidos online e catering corporativo.",
    process: [
      "Entendimento do contexto local da cafeteria e definição dos três pilares: apresentar a marca, centralizar informações e incentivar pedidos online.",
      "Refinamento visual da identidade para o digital com paleta acolhedora (#2FA0AD, #15576A, #F4F8F9) e tipografia Playfair Display + Montserrat.",
      "UI Design focado em clareza, equilíbrio, contraste e acesso rápido ao cardápio, pré-pedidos e horários.",
      "Implementação front-end responsiva em HTML e SCSS com apoio de ferramentas de IA (Vibe Coding).",
    ],
    metrics: [
      { value: "01", label: "Presença digital dedicada" },
      { value: "02", label: "Identidade refinada para web" },
      { value: "03", label: "Cardápio & horários integrados" },
      { value: "04", label: "CTAs diretos para pedidos online" },
    ],
    deliverables: [
      "UX/UI Design",
      "Refinamento de Identidade",
      "HTML & SCSS",
      "Vibe Coding",
      "Design Responsivo",
    ],
    liveUrl: "https://henrietta-s.vercel.app/",
    liveLabel: "Ver projeto",
  },
  {
    id: "sevenx",
    title: "SevenX Gaming",
    category: "Redes Sociais · Direção de Arte · iGaming",
    period: "Abr 2026 — Nov 2026",
    role: "Designer Gráfico",
    client: "SevenX Gaming (Bullsbet & Jogão)",
    highlightBadge: "+36% Bullsbet · +68% Jogão",
    image: "/images/sevenxthumb.webp",
    gallery: [],
    colSpan: "md:col-span-5",
    shortSummary: "Comunicação digital para Bullsbet e Jogão.",
    summary:
      "Comunicação visual para duas marcas de entretenimento — Bullsbet e Jogão — em redes sociais (Instagram e Telegram) e nos canais digitais dentro das plataformas.",
    challenge:
      "Atuar simultaneamente na consistência visual de duas marcas distintas da holding (Bullsbet e Jogão), adaptando campanhas promocionais, mecânicas de jogo, jogo responsável e avisos institucionais para Instagram, Telegram e interfaces web.",
    process: [
      "Social diário (Instagram e Telegram) equilibrando campanhas, segurança, jogo responsável e relacionamento com a comunidade.",
      "Conceito e desdobramento de carrosséis de 6 a 8 telas (Bullspot, Nova loja, Uma ficha por dia) e peças de alto impacto.",
      "Presença dentro das plataformas com banners promocionais (Prêmio RA 2026, Estamos de volta) e pop-ups (JetX, Mines, Macaco Sortudo).",
      "Acompanhamento de métricas e proposição contínua de melhorias visuais com o time.",
    ],
    metrics: [
      { value: "+36%", label: "Instagram Bullsbet (154k → 210k+ de seguidores)" },
      { value: "+68%", label: "Instagram Jogão (50k → 84k de seguidores)" },
    ],
    deliverables: [
      "Direção de Arte",
      "Instagram & Telegram",
      "Carrosséis (6–8 telas)",
      "Banners Web",
      "Pop-ups Promocionais",
      "Adobe Photoshop & Illustrator",
      "Inteligência Artificial (IA) para criação de artes",
      
    ],
  },
  {
    id: "zestly",
    title: "Zestly",
    category: "Landing Page · UX/UI · Varejo B2B",
    period: "Projeto Web",
    role: "UX/UI Designer",
    client: "Zestly — Inteligência para o varejo",
    highlightBadge: "Landing page B2B · Framer",
    image: "/images/Zestly-100.jpg.webp",
    gallery: [
      "/images/capa-zestly.webp",
      "/images/Autumn peak.webp",
    ],
    colSpan: "md:col-span-7",
    shortSummary: "Página de apresentação dos serviços da Zestly.",
    summary:
      "Transformando dados do varejo em decisões inteligentes — uma landing page B2B para apresentar uma solução de inteligência de dados e gerar oportunidades comerciais.",
    challenge:
      "A Zestly reúne dados de inventário, e-commerce e armazém para varejistas em períodos sazonais de alta demanda. O desafio era traduzir uma proposta técnica complexa em uma página clara, escaneável e orientada ao agendamento de demonstrações e testes gratuitos.",
    process: [
      "Pesquisa de referências visuais (Be Farm Ecological, BFarm, With My Own Two Hands) para estrutura narrativa e equilíbrio entre tecnologia e sazonalidade.",
      "Wireframe e arquitetura de informação priorizando proposta de valor, demonstração visual da plataforma e pontos estratégicos de CTA.",
      "Design System com paleta de outono/colheita (#E9B304, #24C450, #EA580C, #000000) e tipografia Albert Sans, Roboto e Montserrat Alternates.",
      "Interface final em alta fidelidade com seção de planejamento sazonal (Autumn clarity), depoimentos e formulário de teste gratuito.",
    ],
    metrics: [
      { value: "01", label: "Proposta de valor mais clara" },
      { value: "02", label: "Identidade visual consistente" },
      { value: "03", label: "Estrutura orientada à conversão" },
      { value: "04", label: "Experiência visual do produto" },
    ],
    deliverables: [
      "Benchmark & Wireframe",
      "Arquitetura de Conversão",
      "Design System",
      "UI Alta Fidelidade",
      "Publicação em Framer",
    ],
    liveUrl: "https://zestlylp.framer.website/",
    liveLabel: "Ver projeto",
  },
];

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: "metropet",
    title: "Metropet — Landing Page & Apresentação de Serviços",
    image: "/images/capa-landing-page-metropet.webp",
    readTime: "Landing page · UX/UI",
    date: "Behance",
    excerpt:
      "Landing page para apresentação dos serviços da marca, publicada no Behance.",
    href: "https://www.behance.net/gallery/206770361/Landing-Page-Metropet",
    external: true,
  },
  {
    id: "metropax",
    title: "Planos Metropax — Apresentação Digital de Planos",
    image: "/images/Metropax-100.jpg.webp",
    readTime: "Landing page · UX/UI",
    date: "Behance",
    excerpt:
      "Apresentação digital dos planos e serviços da Metropax com foco em Growth Marketing e geração de leads.",
    href: "https://www.behance.net/gallery/206768361/Landing-Page-Planos-Metropax",
    external: true,
  },
];

export const EXPLORATIONS: ExplorationItem[] = [
  {
    id: "exp-1",
    title: "Metropax · Wallpaper",
    subtitle: "Wallpaper - Mote de 2024",
    image: "/images/08523b165414039.64072fcf18fb6.webp",
    rotation: -4,
    column: "left",
  },
  {
    id: "exp-2",
    title: "Metropax · Wallaper",
    subtitle: "Wallpaper - Dia das mães 2024",
    image: "/images/ba2ee6165414039.64d642d8e2907.webp",
    rotation: 3,
    column: "right",
  },
  {
    id: "exp-3",
    title: "Mockup Hipromed · E-Commerce",
    subtitle: "Mockup de e-commerce para apresentação do projeto Hipromed",
    image: "/images/mockup hipromed.webp",
    rotation: 4,
    column: "left",
  },
  {
    id: "exp-4",
    title: "Bullsbet · Super Odd Brasil x Austrália",
    subtitle: "Super Odd - Brasil x Austrália",
    image: "/images/assets/Artes portfólio Seven/Super Odd - Brasil x Austrália.webp",
    rotation: -3,
    column: "right",
  },
  {
    id: "exp-5",
    title: "Jogão · Redes Sociais",
    subtitle: "Redes Sociais - Fazer pausa faz parte do jogo",
    image: "/images/assets/Artes portfólio Seven/fazer pausa faz parte do jogo.webp",
    rotation: -5,
    column: "left",
  },
  {
    id: "exp-6",
    title: "Planos Metropax",
    subtitle: "Growth & Conversão",
    image: "/images/Metropax-100.jpg.webp",
    rotation: 4,
    column: "right",
  },
];

export const STATS = [
  { value: "5+", label: "Anos em Design Digital" },
  { value: "4", label: "Cases Publicados" },
  { value: "10+", label: "Projetos executados" },
];

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  description: string;
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    period: "Abr 2026 — Nov 2026",
    role: "Designer Gráfico",
    company: "SevenX Gaming",
    description:
      "Criação de peças para Instagram, Telegram e site, incluindo posts, stories, reels, banners e pop-ups. Também cuidava da consistência da identidade visual, proposição de melhorias de design e análise de dados e métricas da área.",
  },
  {
    period: "Fev 2025 — Nov 2025",
    role: "Analista de E-Commerce com foco em UX/UI",
    company: "Hipromed Produtos Médicos",
    description:
      "Criação e implementação do e-commerce da Hipromed de ponta a ponta, da prototipagem no Figma ao deploy, incluindo catálogo, pagamentos, logística e otimização da jornada de compra.",
  },
  {
    period: "Nov 2022 — Nov 2024",
    role: "Designer Gráfico",
    company: "Metropax",
    description:
      "Desenvolvimento e otimização de landing pages com foco em conversão, apoiando iniciativas de Growth Marketing e geração de leads.",
  },
  {
    period: "Abr 2021 — Mar 2022",
    role: "Designer Gráfico",
    company: "Super Compra do Dia",
    description:
      "Criação de peças para campanhas digitais e marketplaces, além de projetos de websites com foco em experiência e interface.",
  },
];

export const EDUCATION = {
  degree: "Design Gráfico",
  institution: "Centro Universitário UNA",
  year: "2021",
};

export const COURSES = [
  { title: "UX/UI: da pesquisa à acessibilidade", year: "2026" },
  { title: "WordPress como CMS", year: "2025" },
  { title: "Front-End (HTML e CSS)", year: "2025" },
  { title: "UI Design", year: "2022" },
  { title: "UX & Design Thinking", year: "2021" },
];

export const PRACTICE_AREAS = [
  "UI/UX Design",
  "Product Design",
  "Design Gráfico",
  "Web Design",
  "Front-End",
];

export const TOOLS = [
  "Figma",
  "MCP",
  "HTML/CSS",
  "Google Analytics",
  "Microsoft Clarity",
  "Adobe Photoshop",
  "Adobe Illustrator",
  "Adobe Premiere",
  "Canva",
  "Affinity",
  "Vibe Coding",
  "Inteligência artificial",
];
