export type WorkArea = "product-design" | "design-grafico";

export interface WorkMetric {
  value: string;
  label: string;
}

export interface WorkItem {
  id: string;
  area: WorkArea;
  title: string;
  category: string;
  period: string;
  role: string;
  client: string;
  highlightBadge: string;
  image: string;
  imagePosition?: string;
  modalImage?: string;
  fullHomeImage?: string;
  fullPageLabel?: string;
  fullPageExpandLabel?: string;
  fullPageCollapseLabel?: string;
  fullPageOverlayLabel?: string;
  fullPageFooterCollapseLabel?: string;
  gallery: string[];
  colSpan: string;
  shortSummary: string;
  summary: string;
  challenge: string;
  process: string[];
  metrics: WorkMetric[];
  deliveryFocus?: string[];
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
  linkedin: "https://www.linkedin.com/in/viniazere/",
  behance: "https://www.behance.net/vinciuazeredo",
  resumePdf: "/images/Curriculo_Vinicius_Azeredo_Product.pdf",
};

export const SELECTED_WORKS: WorkItem[] = [
  {
    id: "hipromed",
    area: "product-design",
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
    area: "product-design",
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
    metrics: [],
    deliveryFocus: [
      "Presença digital dedicada",
      "Identidade refinada para web",
      "Cardápio & horários integrados",
      "CTAs diretos para pedidos online",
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
    id: "zestly",
    area: "product-design",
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
    colSpan: "md:col-span-5",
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
    metrics: [],
    deliveryFocus: [
      "Proposta de valor mais clara",
      "Identidade visual consistente",
      "Estrutura orientada à conversão",
      "Experiência visual do produto",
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
  {
    id: "metropax",
    area: "product-design",
    title: "LP Planos Metropax",
    category: "Landing Page · UX/UI · Conversão",
    period: "2024",
    role: "UX/UI Designer",
    client: "Metropax",
    highlightBadge: "+45% geração de leads · +70% pico diário",
    image: "/images/Metropax-100.jpg.webp",
    fullHomeImage: "/images/metropax-lp-completa.png",
    fullPageLabel: "Landing Page completa — Planos Metropax",
    fullPageExpandLabel: "Mostrar a landing page completa",
    fullPageCollapseLabel: "Recolher landing page completa",
    fullPageOverlayLabel: "Mostrar a landing page completa",
    fullPageFooterCollapseLabel: "Recolher landing page",
    gallery: [
      "/images/metropax-prova-social.png",
      "/images/metropax-escolha-seu-plano.png",
    ],
    colSpan: "md:col-span-7",
    shortSummary:
      "Landing page de conversão para captar leads quentes via tráfego pago.",
    summary:
      "Landing page criada para campanhas de tráfego pago (Google e Meta Ads) dos planos de assistência funerária da Metropax — combinando prova social, benefícios exclusivos, comparativo de planos e formulário simplificado integrado ao funil de vendas e inside sales.",
    challenge:
      "Os setores de vendas e inside sales precisavam aumentar o volume de oportunidades vindas de mídia paga e, principalmente, receber leads mais quentes. A captação anterior não supria a demanda e trazia muitos contatos frios, exigindo longo aquecimento e acompanhamento comercial antes de despertar interesse real pelos planos.",
    process: [
      "Arquitetura de conversão orientada à intenção para tráfego pago (Google e Meta Ads): primeira dobra com proposta de valor direta ('Evite imprevistos financeiros!') e formulário simples solicitando dados básicos e o plano de interesse.",
      "Construção de confiança com prova social (depoimentos reais avaliados com 5 estrelas), apresentação institucional da Metropax e esclarecimento objetivo dos motivos para contratar um plano funerário.",
      "Valorização da oferta com clube de benefícios exclusivos (Educação, Pet, Lazer e Saúde) seguida da seção 'Escolha o seu plano' com comparativo claro das opções (Valorize Light, Flex, Único, Premium, Maximus e MetroPet).",
      "Integração direta ao funil comercial: ao enviar o formulário já indicando o plano desejado, o lead entrava qualificado para o time de vendas e inside sales — impulsionando a média diária de leads pagos em +27% logo na estreia (+45% vs. média histórica) e atingindo pico diário +70% acima do patamar anterior.",
    ],
    metrics: [
      { value: "+45%", label: "Crescimento na geração de leads vs. média histórica" },
      { value: "+27%", label: "Aumento imediato na média diária de leads pagos" },
      { value: "+70%", label: "Pico diário de captação acima da média anterior" },
    ],
    deliverables: [
      "Figma",
      "UX/UI Design",
      "Landing Page",
      "Arquitetura de Conversão",
      "Growth Marketing",
      "Inside Sales & Funil",
    ],
    liveUrl:
      "https://www.behance.net/gallery/206768361/Landing-Page-Planos-Metropax",
    liveLabel: "Ver no Behance",
  },
  {
    id: "sevenx",
    area: "design-grafico",
    title: "SevenX Gaming",
    category: "Redes Sociais · Direção de Arte · iGaming",
    period: "Abr 2026 — Nov 2026",
    role: "Designer Gráfico",
    client: "SevenX Gaming (Bullsbet & Jogão)",
    highlightBadge: "+36% Bullsbet · +59% Jogão",
    image: "/images/sevenxthumb.webp",
    gallery: [],
    colSpan: "md:col-span-7",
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
      { value: "+59%", label: "Instagram Jogão (54k → 84k de seguidores)" },
      {
        value: "~60%",
        label: "Aumento de engajamento em peças estáticas, animadas e reels",
      },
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
    id: "metropax-wallpapers",
    area: "design-grafico",
    title: "Papéis de parede - Metropax",
    category: "Design Gráfico · Endomarketing · Campanhas Internas",
    period: "2023 — 2024",
    role: "Designer Gráfico",
    client: "Metropax (Grupo Cortel)",
    highlightBadge: "9 papéis de parede · Ações & Campanhas Internas",
    image: "/images/Thumb1-Metropax.webp",
    modalImage: "/images/b4753a165414039.64072fcf1b336.webp",
    gallery: [],
    colSpan: "md:col-span-5",
    shortSummary:
      "Série de papéis de parede corporativos criados para ações e campanhas internas da Metropax.",
    summary:
      "Criação de papéis de parede (wallpapers) para os computadores dos colaboradores da Metropax, acompanhando o calendário de ações internas, campanhas de conscientização e datas comemorativas da empresa.",
    challenge:
      "Transformar a tela de trabalho dos colaboradores em um ponto de contato visual constante para ações de endomarketing e campanhas internas — mantendo clareza tipográfica, respiro para ícones da área de trabalho e consistência com a identidade da Metropax e do Grupo Cortel.",
    process: [
      "Planejamento visual alinhado ao calendário anual de ações internas: campanhas de saúde e conscientização (Janeiro Branco, Agosto Lilás, Setembro Amarelo, Outubro Rosa e Novembro Azul), datas comemorativas (Carnaval, Dia das Mães e Arraiá da Vida) e mote institucional ('A vida é seu presente').",
      "Direção de arte dedicada ao formato widescreen (16:9) de desktop, priorizando leitura imediata, contraste equilibrado e áreas livres para não poluir os ícones do computador.",
      "Adaptação cromática e simbólica de cada campanha (laços, ilustrações temáticas e tipografia expressiva) sem perder a assinatura visual da Metropax.",
      "Entrega padronizada em alta resolução para distribuição nos computadores corporativos ao longo de cada ciclo de campanha interna.",
    ],
    metrics: [],
    deliveryFocus: [
      "Papéis de parede para ações internas",
      "Campanhas de conscientização anual",
      "Consistência visual Metropax | Cortel",
      "Composição otimizada para telas 16:9",
    ],
    deliverables: [
      "Papéis de Parede (Wallpapers)",
      "Endomarketing",
      "Campanhas Internas",
      "Direção de Arte",
      "Adobe Photoshop & Illustrator",
    ],
  },
  {
    id: "metropax-moleskine",
    area: "design-grafico",
    title: "Moleskine — Papelaria Metropax",
    category: "Design Gráfico · Papelaria · Branding",
    period: "2023 — 2024",
    role: "Designer Gráfico",
    client: "Metropax (Grupo Cortel)",
    highlightBadge: "Papelaria institucional · Mídia Kit & Parceiros",
    image: "/images/Moleskin-mockup-1.webp",
    gallery: [],
    colSpan: "md:col-span-12",
    shortSummary:
      "Moleskine institucional criado para elevar a percepção de valor da Metropax em mídia kits para parceiros e fornecedores.",
    summary:
      "Projeto de papelaria institucional da Metropax desenvolvido como peça estratégica de branding para compor mídia kits enviados a fornecedores, parceiros e contatos comerciais — reforçando sofisticação, acolhimento e presença de marca no dia a dia.",
    challenge:
      "Criar um brinde institucional que fugisse do promocional genérico e transmitisse o cuidado, a tradição desde 1975 e o posicionamento do Grupo Cortel. O caderno precisava equilibrar funcionalidade real para anotações com pontos estratégicos de narrativa da marca, manifesto e canais de contato.",
    process: [
      "Direção de arte da capa institucional no roxo assinatura da Metropax, combinando o logotipo 'Valorize a vida' com a estrela da marca em acabamento de verniz localizado.",
      "Diagramação editorial interna com guarda roxa ('Acolher com amor e por amor') e página de abertura trazendo o manifesto institucional 'Valorize a vida'.",
      "Desenvolvimento do miolo em papel creme com marcação minimalista da estrela nos cantos superiores, preservando leveza visual e amplo espaço útil para anotações.",
      "Criação de infográfico institucional na contracapa interna destacando estrutura e números da Metropax (11 capelas, atendimento 24h, acolhimento PET e famílias atendidas) e fechamento na contracapa com assinatura Metropax | Grupo Cortel e QR Code direto para planos.",
    ],
    metrics: [],
    deliveryFocus: [
      "Percepção de valor para mídia kits",
      "Papelaria institucional autoral",
      "Narrativa de marca e manifesto",
      "Acabamento gráfico e fechamento para impressão",
    ],
    deliverables: [
      "Papelaria Institucional",
      "Design Editorial & Diagramação",
      "Mídia Kit & Brindes Corporativos",
      "Direção de Arte",
      "Fechamento para Impressão",
    ],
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
    title: "Metropax · Wallpaper",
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
  { value: "7", label: "Cases Publicados" },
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
  "Inteligência Artificial",
];
