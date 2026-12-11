export type WorkArea = "product-design" | "web-complementar";

export interface WorkMetric {
  value: string;
  label: string;
}

export interface CaseSection {
  number: string;
  title: string;
  paragraphs: string[];
  colorPalette?: { hex: string; name: string; usage: string; darkText?: boolean }[];
  typography?: { family: string; role: string; sample: string }[];
}

export interface CaseLearning {
  title: string;
  description: string;
}

export interface CaseImageItem {
  src: string;
  alt: string;
  title: string;
  caption: string;
  width?: number;
  height?: number;
}

export interface WorkItem {
  id: string;
  slug: string;
  area: WorkArea;
  featured: boolean;
  title: string;
  headline: string;
  category: string;
  period: string;
  role: string;
  stakeholders: string;
  client: string;
  image: string;
  imageAlt: string;
  fullHomeImage?: string;
  fullHomeAlt?: string;
  fullPageLabel?: string;
  fullPageExpandLabel?: string;
  fullPageCollapseLabel?: string;
  fullPageOverlayLabel?: string;
  fullPageFooterCollapseLabel?: string;
  gallery: CaseImageItem[];
  shortSummary: string;
  lead: string;
  sections: CaseSection[];
  learnings?: CaseLearning[];
  metrics: WorkMetric[];
  deliverables: string[];
  liveUrl?: string;
  liveLabel?: string;
  nextSlug?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  description: string;
}

export const PROFILE = {
  name: "Vinícius Azeredo",
  initials: "VA",
  role: "Product Designer",
  yearsExperience: "3+ anos",
  city: "Belo Horizonte, Brasil",
  availability: "Disponível para novos projetos",
  email: "viniciusazeredomleite@hotmail.com",
  linkedin: "https://www.linkedin.com/in/viniazere/",
  behance: "https://www.behance.net/vinciuazeredo",
  resumePdf: "/images/Curriculo_Vinicius_Azeredo_Product.pdf",
};

export const HERO_STATS = [
  {
    value: "3+ anos",
    label: "Em Product Design, UX/UI e projetos de e-commerce B2B e B2C.",
  },
  {
    value: "-40% espera",
    label: "Triagem 100% automatizada e +30% buscas filtradas na Hipromed.",
  },
  {
    value: "+45% leads",
    label: "Captação qualificada via tráfego pago (+70% no pico diário) na Metropax.",
  },
];

export const SELECTED_WORKS: WorkItem[] = [
  {
    id: "hipromed",
    slug: "hipromed",
    area: "product-design",
    featured: true,
    title: "Hipromed Produtos Médicos",
    headline: "Hipromed: do B2B fechado ao e-commerce B2C escalável",
    category: "E-Commerce · Saúde · UX/UI",
    period: "Fev 2025 - Nov 2025",
    role: "Analista de E-Commerce (foco em UX/UI)",
    stakeholders: "Comercial e Diretoria",
    client: "Hipromed Produtos Médicos",
    image: "/images/mockup hipromed.webp",
    imageAlt: "Mockup do e-commerce da Hipromed Produtos Médicos exibido em notebook",
    fullHomeImage: "/images/hipromed.com.br_ 1.webp",
    fullHomeAlt: "Visualização completa da página inicial do e-commerce Hipromed",
    fullPageLabel: "Home completa do e-commerce Hipromed",
    fullPageExpandLabel: "Expandir home completa",
    fullPageCollapseLabel: "Recolher home completa",
    fullPageOverlayLabel: "Clique para expandir a home completa",
    fullPageFooterCollapseLabel: "Recolher home",
    gallery: [
      {
        src: "/images/hipromedhomepage.webp",
        alt: "Recorte da página inicial da Hipromed com destaque para categorias e vitrine de produtos",
        title: "Home e vitrine",
        caption:
          "Após os mapas de calor do Clarity, a vitrine de produtos e os banners com filtros pré-definidos ganharam prioridade na página inicial.",
      },
      {
        src: "/images/hipromedloja.webp",
        alt: "Página de loja e catálogo filtrado da Hipromed com produtos médicos",
        title: "Catálogo e filtros",
        caption:
          "Estrutura de catálogo organizada por categoria e busca filtrada para atender clínicas menores, estudantes e clientes finais.",
      },
    ],
    shortSummary:
      "A Hipromed dependia 100% de consultores via WhatsApp (tempo médio de resposta de 1h a 3h). Estruturei o novo e-commerce de ponta a ponta, da pesquisa competitiva e prototipagem no Figma ao diagnóstico com Microsoft Clarity e automação de triagem.",
    lead:
      "Como estruturei o primeiro canal de e-commerce B2C de uma distribuidora médica do zero, combinando benchmark, testes de usabilidade no Microsoft Clarity e automação de atendimento para reduzir em 40% o tempo de espera.",
    sections: [
      {
        number: "01",
        title: "Problema e contexto de negócio",
        paragraphs: [
          "A Hipromed atendia quase exclusivamente o mercado B2B por meio de uma plataforma fechada de orçamentos, trabalhando com grandes instituições como Unimed, Ciências Médicas e Felício Rocho.",
          "A diretoria decidiu expandir a operação para pequenas clínicas, estudantes e pessoas físicas (B2C). Para viabilizar essa entrada sem travar a operação B2B, o caminho escolhido foi construir um e-commerce próprio onde qualquer cliente pudesse encontrar e comprar os produtos diretamente.",
        ],
      },
      {
        number: "02",
        title: "Pesquisa e diagnóstico com dados",
        paragraphs: [
          "Antes de desenhar telas, conduzi um benchmark competitivo analisando concorrentes da área da saúde como Dormed e Magazine Médica, além de referências de e-commerce fora do setor.",
          "O foco foi mapear padrões de taxonomia de catálogo, sinais de confiança médica e funcionalidades que realmente ajudavam na decisão de compra, evitando recursos que geravam atrito ou distração.",
        ],
      },
      {
        number: "03",
        title: "Falta de visibilidade digital",
        paragraphs: [
          "O primeiro gargalo identificado era anterior ao próprio site: apesar de atender grandes hospitais, a Hipromed tinha baixa presença digital e apenas uma página institucional simples com poucas visitas.",
          "Atuamos em conjunto com uma agência de marketing para estruturar o posicionamento nas redes sociais e mostrar a operação real da empresa. Em paralelo, atualizei o Google Meu Negócio e organizei a coleta de provas sociais para construir credibilidade antes da primeira compra online.",
        ],
      },
      {
        number: "04",
        title: "Arquitetura da informação, wireframe e prototipação",
        paragraphs: [
          "Com o posicionamento alinhado e o benchmark concluído, defini as prioridades de navegação e criei os wireframes do e-commerce, validando cada etapa semanalmente com a diretoria e o time comercial.",
          "Com a arquitetura aprovada, desenvolvi o protótipo em alta fidelidade no Figma usando uma paleta limpa ligada à saúde e uma combinação tipográfica legível para leitura rápida de especificações técnicas.",
        ],
        colorPalette: [
          {
            hex: "#FFFFFF",
            name: "Branco Puro",
            usage: "Base limpa para leitura técnica e destaque de produtos",
            darkText: true,
          },
          {
            hex: "#2CA4B4",
            name: "Azul Clínico",
            usage: "Cor principal da marca, CTAs e elementos de confiança",
          },
          {
            hex: "#878786",
            name: "Cinza Neutro",
            usage: "Textos de apoio, rótulos secundários e divisórias",
          },
        ],
        typography: [
          {
            family: "Poppins",
            role: "Títulos e destaques",
            sample: "Produtos médicos com entrega ágil e garantia",
          },
          {
            family: "Montserrat",
            role: "Corpo de texto e leitura",
            sample: "Especificações técnicas, descrições e orientações de compra.",
          },
        ],
      },
      {
        number: "05",
        title: "Jornada do usuário, testes de usabilidade e vitrine",
        paragraphs: [
          "A pedido inicial da diretoria, o bloco 'Sobre a empresa' entrou logo na segunda dobra da Home. Ao acompanhar mapas de calor no Microsoft Clarity, ficou claro que os visitantes rolavam direto por essa seção sem parar, buscando os produtos.",
          "Com esses dados em mãos, movemos o bloco institucional para próximo ao rodapé e subimos a vitrine para a segunda e terceira dobras. O tempo de permanência nessas faixas cresceu imediatamente.",
          "Nas gravações de sessão do Clarity, notei outro padrão: muitos usuários entravam no checkout e abandonavam antes de pagar. Eles só abriam o checkout para descobrir o valor do frete e as opções de parcelamento. Levei o simulador de frete por CEP e o parcelamento direto para a página do produto.",
          "Por fim, ao observar quais categorias concentravam mais busca, substituí parte dos blocos genéricos por banners já apontando para filtros pré-determinados, o que elevou em cerca de 30% os cliques e a procura por esses itens.",
        ],
      },
      {
        number: "06",
        title: "Gargalo no atendimento",
        paragraphs: [
          "Com o site no ar, o volume de mensagens para orçamento cresceu rápido. Como cada cotação dependia de um consultor abrir o WhatsApp manualmente, o tempo de espera chegava a variar entre 1h e 3h, causando perda de clientes.",
          "Para resolver esse gargalo, propus e desenhei um fluxo de triagem inicial automatizada via chatbot. Ele passou a responder dúvidas recorrentes sobre produtos e encaminhar automaticamente os pedidos de orçamento para o consultor disponível.",
        ],
      },
      {
        number: "07",
        title: "Resultados medidos",
        paragraphs: [
          "As melhorias na vitrine, na página de produto e na triagem de atendimento destravaram tanto a descoberta de itens quanto a velocidade comercial da operação.",
        ],
      },
    ],
    metrics: [
      { value: "100%", label: "Triagem inicial automatizada" },
      { value: "-40%", label: "Tempo de espera no atendimento" },
      { value: "+30%", label: "Buscas por produtos filtrados" },
      { value: "-15%", label: "Desistências em orçamentos e atendimento" },
    ],
    learnings: [
      {
        title: "O mercado reage diferente do que os stakeholders imaginam",
        description:
          "Mesmo com microaprovações frequentes alinhadas ao que a diretoria considera melhor para o momento da empresa, os usuários navegam e decidem de outra forma. Acompanhar dados reais de uso mostrou rapidamente o que funcionava e o que precisava mudar.",
      },
      {
        title: "Olhar o projeto como um todo evita gargalos escondidos",
        description:
          "Focar apenas nas telas pode esconder problemas em outros setores da operação. Construir o e-commerce resolveu a vitrine digital, mas o aumento de pedidos expôs um gargalo no atendimento que só ficou visível quando analisei o fluxo completo.",
      },
      {
        title: "Documentar antes de prototipar protege a escala",
        description:
          "Em um projeto pensado para crescer, documentar fluxos, regras e dependências antes de abrir o protótipo evita retrabalho pesado na implementação. Boa parte desses problemas pode ser resolvida ainda na etapa de wireframe.",
      },
    ],
    deliverables: [
      "Figma",
      "Benchmark",
      "Wireframe & Arquitetura",
      "UX/UI Design",
      "WordPress",
      "CRO & Catálogo",
      "Microsoft Clarity",
      "Chatbot de Triagem",
    ],
    nextSlug: "metropax",
  },
  {
    id: "metropax",
    slug: "metropax",
    area: "product-design",
    featured: true,
    title: "LP Planos Metropax",
    headline: "LP Planos Metropax: arquitetura de conversão para tráfego pago",
    category: "Landing Page · UX/UI · Conversão",
    period: "2024",
    role: "Analista de Design (Landing Pages & Conversão)",
    stakeholders: "Growth Marketing, Vendas e Inside Sales",
    client: "Metropax (Grupo Cortel)",
    image: "/images/mockup_lp_metropax.webp",
    imageAlt: "Mockup em notebook exibindo a primeira dobra da landing page Planos Metropax",
    fullHomeImage: "/images/metropax-lp-completa.webp",
    fullHomeAlt: "Landing page completa de planos de assistência funerária da Metropax",
    fullPageLabel: "Landing Page completa dos Planos Metropax",
    fullPageExpandLabel: "Expandir landing page completa",
    fullPageCollapseLabel: "Recolher landing page completa",
    fullPageOverlayLabel: "Clique para expandir a landing page completa",
    fullPageFooterCollapseLabel: "Recolher landing page",
    gallery: [
      {
        src: "/images/metropax-prova-social.webp",
        alt: "Bloco de depoimentos reais avaliados com 5 estrelas na landing page Metropax",
        title: "Prova social e confiança",
        caption:
          "Depoimentos reais avaliados com 5 estrelas posicionados antes da tabela de planos para reduzir objeções em um serviço sensível.",
      },
      {
        src: "/images/metropax-escolha-seu-plano.webp",
        alt: "Comparativo visual dos planos Valorize Light, Flex, Único, Premium, Maximus e MetroPet",
        title: "Comparativo de 6 planos",
        caption:
          "Organização lado a lado dos planos Valorize Light, Flex, Único, Premium, Maximus e MetroPet com foco em escaneabilidade.",
      },
    ],
    shortSummary:
      "Leads de Google e Meta Ads chegavam frios ao time comercial. Redesenhei a landing page com proposta de valor direta, prova social real, comparativo claro de 6 planos e pré-qualificação integrada ao inside sales.",
    lead:
      "Redesign completo da landing page de campanhas pagas para qualificar leads antes da entrada no time de inside sales, elevando a geração de leads em 45% acima da média histórica.",
    sections: [
      {
        number: "01",
        title: "Problema no funil de inside sales",
        paragraphs: [
          "Os times de vendas e inside sales precisavam aumentar o volume de oportunidades vindas de Google e Meta Ads e receber contatos mais qualificados.",
          "A página anterior trazia muitos leads frios e curiosos, o que exigia longo aquecimento comercial antes mesmo de o cliente entender qual plano fazia sentido para sua família.",
        ],
      },
      {
        number: "02",
        title: "Arquitetura de conversão e decisões",
        paragraphs: [
          "Na primeira dobra, priorizei uma proposta de valor direta ('Evite imprevistos financeiros!') acompanhada de um formulário objetivo que já pede o plano de interesse.",
          "Em vez de usar um formulário genérico pedindo apenas telefone, a pré-seleção do plano filtrou contatos sem intenção real e entregou contexto pronto para o consultor de inside sales.",
          "Ao longo da página, estruturei prova social com depoimentos reais, apresentação do clube de benefícios (Educação, Pet, Lazer e Saúde) e um comparativo visual direto dos seis planos disponíveis.",
        ],
      },
      {
        number: "03",
        title: "Resultados medidos em produção",
        paragraphs: [
          "Logo na estreia das novas campanhas com a página integrada ao funil comercial, a média diária de leads pagos subiu 27%, alcançando crescimento de 45% frente à média histórica e pico diário 70% superior ao patamar anterior.",
        ],
      },
    ],
    metrics: [
      { value: "+45%", label: "Geração de leads vs. média histórica" },
      { value: "+27%", label: "Aumento imediato na média diária de leads pagos" },
      { value: "+70%", label: "Pico diário de captação acima do patamar anterior" },
    ],
    deliverables: [
      "Figma",
      "UX/UI Design",
      "Arquitetura de Conversão",
      "Growth Marketing",
      "Integração Inside Sales",
    ],
    liveUrl: "https://www.behance.net/gallery/206768361/Landing-Page-Planos-Metropax",
    liveLabel: "Ver apresentação no Behance",
    nextSlug: "zestly",
  },
  {
    id: "zestly",
    slug: "zestly",
    area: "web-complementar",
    featured: false,
    title: "Zestly",
    headline: "Zestly: landing page B2B para inteligência de dados no varejo",
    category: "Landing Page B2B · UX/UI · Framer",
    period: "Projeto Web",
    role: "UX/UI Designer",
    stakeholders: "Projeto autoral de produto B2B",
    client: "Zestly",
    image: "/images/capa-zestly.webp",
    imageAlt: "Capa da landing page B2B da Zestly publicada em Framer",
    gallery: [
      {
        src: "/images/capa-zestly.webp",
        alt: "Primeira dobra da landing page da Zestly com proposta de valor e CTA",
        title: "Proposta de valor e primeira dobra",
        caption:
          "Hierarquia direta para explicar a plataforma de dados de inventário e direcionar para teste gratuito e demonstração.",
      },
      {
        src: "/images/Autumn peak.webp",
        alt: "Seção Autumn clarity da landing page da Zestly para planejamento sazonal",
        title: "Planejamento sazonal (Autumn clarity)",
        caption:
          "Demonstração visual da plataforma conectando dados de estoque, e-commerce e armazém em períodos de pico.",
      },
    ],
    shortSummary:
      "Arquitetura de conversão e Design System em Framer para apresentar uma plataforma B2B de inteligência de dados no varejo sazonal.",
    lead:
      "Landing page B2B criada para traduzir uma solução técnica de dados de inventário, e-commerce e armazém em uma narrativa escaneável orientada ao agendamento de demonstrações.",
    sections: [
      {
        number: "01",
        title: "Desafio",
        paragraphs: [
          "A Zestly reúne dados de inventário, e-commerce e armazém para varejistas em períodos sazonais de alta demanda. O objetivo foi transformar uma proposta técnica densa em uma página clara, escaneável e voltada para testes gratuitos.",
        ],
      },
      {
        number: "02",
        title: "Processo e entregáveis",
        paragraphs: [
          "Fiz pesquisa de referências visuais (Be Farm Ecological, BFarm e With My Own Two Hands), wireframe focado em proposta de valor e CTAs estratégicos, Design System próprio com paleta de outono e publicação responsiva em Framer.",
        ],
        colorPalette: [
          { hex: "#E9B304", name: "Ouro Colheita", usage: "Acento visual e destaque", darkText: true },
          { hex: "#24C450", name: "Verde Dados", usage: "Indicadores positivos e ações" },
          { hex: "#EA580C", name: "Laranja Outono", usage: "CTAs e foco sazonal" },
        ],
        typography: [
          {
            family: "Albert Sans & Montserrat Alternates",
            role: "Títulos e interface",
            sample: "Transformando dados do varejo em decisões claras",
          },
          {
            family: "Roboto",
            role: "Corpo de texto e dados",
            sample: "Planejamento sazonal integrado de estoque e vendas.",
          },
        ],
      },
    ],
    metrics: [
      { value: "B2B", label: "Arquitetura focada em agendamento de demos" },
      { value: "Framer", label: "Publicação responsiva de ponta a ponta" },
    ],
    deliverables: [
      "Benchmark & Wireframe",
      "Arquitetura de Conversão",
      "Design System",
      "UI Alta Fidelidade",
      "Framer",
    ],
    liveUrl: "https://zestlylp.framer.website/",
    liveLabel: "Abrir site publicado",
    nextSlug: "henriettas",
  },
  {
    id: "henriettas",
    slug: "henriettas",
    area: "web-complementar",
    featured: false,
    title: "Henrietta's Cafe",
    headline: "Henrietta's Cafe: presença digital local e pedidos online",
    category: "Web Design · UX/UI · HTML & SCSS",
    period: "Projeto Web",
    role: "UX/UI Designer & Front-End",
    stakeholders: "Projeto web para cafeteria local (South New Jersey)",
    client: "Henrietta's Cafe",
    image: "/images/Henrietta's Mockup Desktop_Mobile.webp",
    imageAlt: "Mockup desktop e mobile do site Henrietta's Cafe",
    gallery: [
      {
        src: "/images/henrietta-s.vercel.app_.webp",
        alt: "Página inicial do site Henrietta's Cafe com apresentação da marca e cardápio",
        title: "Página inicial e identidade",
        caption:
          "Apresentação acolhedora da marca com acesso rápido a horários, localização e cardápio.",
      },
      {
        src: "/images/henrietta-s.vercel.app_order.webp",
        alt: "Página de pedidos online e catering da cafeteria Henrietta's Cafe",
        title: "Fluxo de pedidos online",
        caption:
          "Estrutura direta para pré-pedidos e encomendas de catering corporativo.",
      },
    ],
    shortSummary:
      "Presença digital responsiva em HTML e SCSS com foco em cardápio escaneável, horários e acesso rápido a pedidos online.",
    lead:
      "Site responsivo desenvolvido para apresentar a cafeteria em South New Jersey, centralizar horários e cardápio e encurtar o caminho até os pedidos online e catering.",
    sections: [
      {
        number: "01",
        title: "Desafio",
        paragraphs: [
          "A página precisava transmitir a personalidade acolhedora da cafeteria enquanto organizava conteúdos para intenções diferentes: conhecer a marca, consultar o cardápio, conferir horários e realizar pré-pedidos online.",
        ],
      },
      {
        number: "02",
        title: "Design e implementação",
        paragraphs: [
          "Refinei a identidade visual para o digital com contraste legível, tipografia editorial combinada com sans-serif limpa e implementação front-end responsiva em HTML e SCSS com apoio de Vibe Coding.",
        ],
        colorPalette: [
          { hex: "#2FA0AD", name: "Turquesa Casa", usage: "Cor principal da marca" },
          { hex: "#15576A", name: "Azul Petróleo", usage: "Títulos e contraste alto" },
          { hex: "#F4F8F9", name: "Gelo Suave", usage: "Superfícies claras", darkText: true },
        ],
        typography: [
          {
            family: "Playfair Display",
            role: "Títulos editoriais",
            sample: "Fresh Baked Goods & Coffee in Cape May",
          },
          {
            family: "Montserrat",
            role: "Cardápio e navegação",
            sample: "Horários, localização e pedidos online.",
          },
        ],
      },
    ],
    metrics: [
      { value: "HTML/SCSS", label: "Implementação responsiva leve" },
      { value: "3 pilares", label: "Marca, cardápio e pedidos online" },
    ],
    deliverables: [
      "UX/UI Design",
      "Refinamento de Identidade",
      "HTML & SCSS",
      "Design Responsivo",
      "Vibe Coding",
    ],
    liveUrl: "https://henrietta-s.vercel.app/",
    liveLabel: "Abrir site publicado",
    nextSlug: "hipromed",
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    period: "Fev 2025 - Nov 2025",
    role: "Analista de E-Commerce (foco em UX/UI)",
    company: "Hipromed Produtos Médicos",
    description:
      "Estruturação do e-commerce B2C ponta a ponta: benchmark competitivo, prototipagem no Figma, CRO com Microsoft Clarity e automação de triagem (-40% tempo de espera e +30% buscas filtradas).",
  },
  {
    period: "Nov 2022 - Nov 2024",
    role: "Analista de Design (Landing Pages & Conversão)",
    company: "Metropax (Grupo Cortel)",
    description:
      "Criação e otimização de landing pages voltadas a tráfego pago (Google e Meta Ads) integradas ao funil de inside sales (+45% geração de leads qualificados e +70% pico diário).",
  },
  {
    period: "Abr 2026 - Nov 2026",
    role: "Designer Gráfico",
    company: "SevenX Gaming",
    description:
      "Consistência visual, banners web e pop-ups promocionais dentro das plataformas Bullsbet e Jogão, além de acompanhamento contínuo de métricas de engajamento (+36% e +59% em canais digitais).",
  },
  {
    period: "Abr 2021 - Mar 2022",
    role: "Designer Gráfico",
    company: "Super Compra do Dia",
    description:
      "Projetos de interfaces web com foco em experiência do usuário, clareza de oferta e consistência visual para canais digitais e operações de e-commerce.",
  },
];

export const EDUCATION = {
  degree: "Design Gráfico",
  institution: "Centro Universitário UNA",
  year: "Dez 2021",
};

export const COURSES = [
  { title: "UX/UI: da pesquisa à acessibilidade", year: "2026" },
  { title: "WordPress como CMS", year: "2025" },
  { title: "Front-End (HTML e CSS)", year: "2025" },
  { title: "UI Design", year: "2022" },
  { title: "UX & Design Thinking", year: "2021" },
  { title: "Design Emocional", year: "2021" },
];

export const TOOLS = [
  "Figma",
  "Design System",
  "Prototipação",
  "Wireframe",
  "Arquitetura da Informação",
  "CRO",
  "Testes A/B",
  "HTML5",
  "CSS3",
  "RD Station",
  "WordPress",
  "Elementor",
  "Google Analytics",
  "Microsoft Clarity",
  "Hotjar",
  "Claude",
  "Gemini · Antigravity",
  "ChatGPT",
  "Vibe Coding",
  "MCP",
  "Adobe Photoshop",
  "Adobe Illustrator",
  "Adobe Premiere",
];

export function getWorkBySlug(slug: string): WorkItem | undefined {
  return SELECTED_WORKS.find((item) => item.slug === slug);
}
