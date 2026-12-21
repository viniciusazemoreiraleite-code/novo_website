export type WorkArea = "product-design" | "web-complementar";

export interface WorkMetric {
  value: string;
  label: string;
  context?: string;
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
  measurementNote?: string;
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
  highlight?: boolean;
  caseSlug?: string;
}

export interface ToolGroup {
  category: string;
  context: string;
  items: string[];
}

export const PROFILE = {
  name: "Vinícius Azeredo",
  initials: "VA",
  role: "Product Designer, E-commerce e CRO",
  yearsExperience: "3 anos",
  totalDesignExperience: "5+ anos",
  city: "Belo Horizonte/MG",
  workMode: "Remoto no Brasil ou híbrido/presencial em BH",
  availability: "Disponível para vagas remotas no Brasil e híbridas ou presenciais em Belo Horizonte/MG",
  email: "viniciusazeredomleite@hotmail.com",
  linkedin: "https://www.linkedin.com/in/viniazere/",
  behance: "https://www.behance.net/vinciuazeredo",
  resumePdf: "/images/Curriculo_Vinicius_Azeredo_Product.pdf",
};

export const ABOUT_PARAGRAPHS = [
  "Sou designer há mais de 5 anos, formado em Design Gráfico pela UNA. Comecei em design gráfico e comunicação visual e, nos últimos 3 anos, direcionei minha atuação para UX/UI e Product Design, com foco em e-commerce e CRO.",
  "Na Metropax, criei do zero uma landing page de planos focada em conversão para tráfego pago, com +45% na geração de leads nas 4 semanas seguintes ao lançamento, em relação à base do período anterior, quando a LP ainda não existia. Na Hipromed, estruturei um e-commerce B2C a partir de uma operação dependente de WhatsApp, reduzindo o tempo de espera em 40% e as desistências em 15%.",
  "No dia a dia, combino repertório visual, pensamento de conversão e leitura de dados comportamentais: pesquisa competitiva, arquitetura da informação, prototipagem no Figma e análise de Clarity, Hotjar e Analytics. Também uso IA generativa no fluxo de design e atuo com front-end (HTML e CSS) quando a entrega pede.",
];

export const HERO_STATS = [
  {
    value: "3 anos",
    label: "Em produto digital, e-commerce e CRO (dentro de 5+ anos em design).",
  },
  {
    value: "-40% espera",
    label: "Tempo de espera no atendimento da Hipromed nos primeiros 30 a 45 dias.",
  },
  {
    value: "+45% leads",
    label: "Na Metropax nas 4 semanas pós-lançamento frente à base anterior (sem LP).",
  },
];

export const SELECTED_WORKS: WorkItem[] = [
  {
    id: "hipromed",
    slug: "hipromed",
    area: "product-design",
    featured: true,
    title: "Hipromed Produtos Médicos",
    headline: "Hipromed: do B2B fechado ao e-commerce B2C",
    category: "E-Commerce, Saúde e UX/UI",
    period: "Fev 2025 - Nov 2025",
    role: "Analista de E-Commerce (UX/UI)",
    stakeholders: "Comercial e Diretoria",
    client: "Hipromed Produtos Médicos",
    image: "/images/mockup hipromed.webp",
    imageAlt: "Mockup em notebook exibindo o e-commerce B2C da Hipromed Produtos Médicos",
    fullHomeImage: "/images/hipromed.com.br_ 1.webp",
    fullHomeAlt: "Visualização completa da página inicial do e-commerce Hipromed",
    fullPageLabel: "Home completa do e-commerce Hipromed",
    fullPageExpandLabel: "Expandir home completa",
    fullPageCollapseLabel: "Recolher home completa",
    fullPageOverlayLabel: "Expandir home completa",
    fullPageFooterCollapseLabel: "Recolher home",
    gallery: [
      {
        src: "/images/hipromedhomepage.webp",
        alt: "Recorte da página inicial da Hipromed com destaque para categorias e vitrine de produtos",
        title: "Home e vitrine",
        caption:
          "Após os mapas de calor do Clarity, a vitrine de produtos e os banners com filtros prontos subiram para o topo da página inicial.",
      },
      {
        src: "/images/hipromedloja.webp",
        alt: "Página de loja e catálogo filtrado da Hipromed com produtos médicos",
        title: "Catálogo e filtros",
        caption:
          "Catálogo organizado por categoria e busca filtrada para atender clínicas menores, estudantes e pessoas físicas.",
      },
    ],
    shortSummary:
      "A Hipromed dependia 100% de consultores via WhatsApp, com espera média de 1h a 3h. Estruturei o e-commerce B2C do zero, da pesquisa competitiva e prototipagem no Figma ao diagnóstico no Microsoft Clarity e automação de triagem.",
    lead:
      "Como estruturei o primeiro canal de e-commerce B2C de uma distribuidora médica, combinando benchmark, leitura de sessões no Microsoft Clarity e automação de atendimento para reduzir em 40% o tempo de espera.",
    measurementNote:
      "Medição: indicadores de atendimento (triagem, espera e desistências) acompanhados nos primeiros 30 a 45 dias após a ativação do chatbot; indicadores de navegação e busca medidos nos primeiros 30 dias via Microsoft Clarity, antes da minha saída da empresa. Não incluí link ao vivo porque o cliente alterou o layout depois.",
    sections: [
      {
        number: "01",
        title: "Problema e contexto de negócio",
        paragraphs: [
          "A Hipromed atendia quase exclusivamente o mercado B2B por meio de uma plataforma fechada de orçamentos, trabalhando com instituições como Unimed, Ciências Médicas e Felício Rocho.",
          "A diretoria decidiu abrir a operação para pequenas clínicas, estudantes e pessoas físicas (B2C). Para entrar nesse mercado sem travar o time B2B, o caminho escolhido foi construir um e-commerce próprio onde qualquer cliente pudesse buscar e comprar os produtos diretamente.",
        ],
      },
      {
        number: "02",
        title: "Pesquisa e benchmark",
        paragraphs: [
          "Antes de desenhar telas, conduzi um benchmark competitivo analisando concorrentes da área da saúde como Dormed e Magazine Médica, além de referências de e-commerce fora do setor.",
          "Mapeei padrões de organização de catálogo, sinais de confiança médica e recursos que realmente ajudavam na decisão de compra, cortando funções que só criavam atrito ou distração.",
        ],
      },
      {
        number: "03",
        title: "Baixa visibilidade digital",
        paragraphs: [
          "O primeiro gargalo vinha antes do próprio site: mesmo atendendo grandes hospitais, a Hipromed tinha pouca presença digital e apenas uma página institucional simples com baixo tráfego.",
          "Trabalhamos junto a uma agência de marketing para organizar o posicionamento nas redes sociais e mostrar a operação real da empresa. Em paralelo, atualizei o Google Meu Negócio e organizei a coleta de avaliações para gerar confiança antes da primeira compra online.",
        ],
      },
      {
        number: "04",
        title: "Arquitetura da informação, wireframe e protótipo",
        paragraphs: [
          "Com o posicionamento alinhado e o benchmark fechado, defini as prioridades de navegação e montei os wireframes do e-commerce, validando cada etapa semanalmente com a diretoria e o comercial.",
          "Depois da aprovação, desenvolvi o protótipo em alta fidelidade no Figma com uma paleta limpa ligada à área da saúde e tipografia legível para consulta rápida de especificações técnicas.",
        ],
        colorPalette: [
          {
            hex: "#FFFFFF",
            name: "Branco Puro",
            usage: "Base limpa para leitura técnica e destaque dos produtos",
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
        title: "Leitura de dados no Clarity e ajustes na vitrine",
        paragraphs: [
          "A pedido inicial da diretoria, o bloco 'Sobre a empresa' entrou na segunda dobra da Home. Nos mapas de calor do Microsoft Clarity, ficou evidente que os visitantes passavam direto por essa seção procurando os produtos.",
          "Com os dados em mãos, movemos o bloco institucional para perto do rodapé e subimos a vitrine para a segunda e terceira dobras. O tempo de permanência nessas faixas cresceu logo após a mudança.",
          "Nas gravações de sessão do Clarity, apareceu outro padrão: muitos usuários abriam o checkout e abandonavam antes de pagar. Eles só entravam ali para consultar frete e parcelamento. Levei o simulador de frete por CEP e as opções de parcelamento direto para a página do produto.",
          "Por fim, ao ver quais categorias concentravam mais busca, troquei parte dos banners genéricos por atalhos com filtros já aplicados, o que aumentou em cerca de 30% os cliques e buscas por esses itens nos primeiros 30 dias.",
        ],
      },
      {
        number: "06",
        title: "Gargalo no atendimento",
        paragraphs: [
          "Com o site no ar, o volume de mensagens para orçamento cresceu rápido. Como cada cotação dependia de um consultor responder manualmente no WhatsApp, a espera chegava a variar entre 1h e 3h, gerando desistências.",
          "Para resolver esse ponto, desenhei um fluxo de triagem inicial automatizada via chatbot. Ele passou a responder dúvidas recorrentes sobre produtos e encaminhar os pedidos de orçamento para o consultor disponível.",
        ],
      },
      {
        number: "07",
        title: "Resultados medidos",
        paragraphs: [
          "Nos primeiros 30 dias do layout ajustado com o Clarity e nos primeiros 30 a 45 dias do fluxo de triagem automatizada, as mudanças melhoraram a busca por produtos e aceleraram o atendimento comercial.",
        ],
      },
    ],
    metrics: [
      {
        value: "100%",
        label: "Triagem inicial automatizada",
        context: "Primeiros 30 a 45 dias, fluxo WhatsApp",
      },
      {
        value: "-40%",
        label: "Tempo de espera no atendimento",
        context: "Base: 1h a 3h manuais (30 a 45 dias)",
      },
      {
        value: "+30%",
        label: "Buscas por produtos filtrados",
        context: "Primeiros 30 dias, Microsoft Clarity",
      },
      {
        value: "-15%",
        label: "Desistências em orçamentos",
        context: "Primeiros 30 a 45 dias, funil comercial",
      },
    ],
    learnings: [
      {
        title: "Usuários se comportam diferente da expectativa interna",
        description:
          "Mesmo com validações frequentes com a diretoria, quem entra no site navega por outro caminho. Acompanhar mapas de calor e gravações mostrou rápido o que funcionava e o que precisava sair do caminho.",
      },
      {
        title: "Olhar a operação inteira revela gargalos fora da tela",
        description:
          "O e-commerce resolveu a vitrine digital, mas o aumento de pedidos expôs um gargalo no atendimento via WhatsApp que só ficou claro quando acompanhei o fluxo depois do clique.",
      },
      {
        title: "Documentar antes de prototipar evita retrabalho",
        description:
          "Registrar fluxos, regras e dependências antes de partir para alta fidelidade economiza tempo na implementação. Boa parte dos ajustes aparece ainda no wireframe.",
      },
    ],
    deliverables: [
      "Figma",
      "Benchmark",
      "Wireframe e Arquitetura",
      "UX/UI Design",
      "WordPress",
      "CRO e Catálogo",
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
    headline: "LP Planos Metropax: landing page de conversão para tráfego pago",
    category: "Landing Page, UX/UI e Conversão",
    period: "2024",
    role: "Analista de Design (Landing Pages e Conversão)",
    stakeholders: "Growth Marketing, Vendas e Inside Sales",
    client: "Metropax (Grupo Cortel)",
    image: "/images/mockup_lp_metropax.webp",
    imageAlt: "Mockup em tela desktop exibindo a landing page Planos Metropax",
    fullHomeImage: "/images/metropax-lp-completa.webp",
    fullHomeAlt: "Landing page completa de planos de assistência funerária da Metropax",
    fullPageLabel: "Landing Page completa dos Planos Metropax",
    fullPageExpandLabel: "Expandir landing page completa",
    fullPageCollapseLabel: "Recolher landing page completa",
    fullPageOverlayLabel: "Expandir landing page completa",
    fullPageFooterCollapseLabel: "Recolher landing page",
    gallery: [
      {
        src: "/images/metropax-prova-social.webp",
        alt: "Bloco de depoimentos reais avaliados com 5 estrelas na landing page Metropax",
        title: "Prova social e confiança",
        caption:
          "Depoimentos reais com nota 5 posicionados antes da tabela de planos para reduzir objeções em um serviço sensível.",
      },
      {
        src: "/images/metropax-escolha-seu-plano.webp",
        alt: "Comparativo visual dos planos Valorize Light, Flex, Único, Premium, Maximus e MetroPet",
        title: "Comparativo de 6 planos",
        caption:
          "Organização lado a lado dos planos Valorize Light, Flex, Único, Premium, Maximus e MetroPet para facilitar a comparação.",
      },
    ],
    shortSummary:
      "A Metropax ainda não tinha uma landing page dedicada para campanhas de Google e Meta Ads. Criei a LP de planos do zero com proposta de valor direta, prova social real, comparativo de 6 planos e formulário com pré-seleção.",
    lead:
      "Criação do zero da landing page de planos para campanhas pagas, pensada para aumentar a captação e entregar contexto pronto ao inside sales. Nas 4 semanas seguintes ao lançamento, a geração de leads cresceu +45% frente à base do período anterior, quando a LP ainda não existia.",
    measurementNote:
      "Medição: +45% na geração de leads apurados nas 4 semanas (cerca de 30 dias) seguintes ao lançamento da LP em Google e Meta Ads, comparados à base do período anterior, quando ainda não existia uma landing page dedicada. Limite de escopo: meu trabalho focou na estrutura de conversão e geração de leads; a taxa de fechamento no CRM era acompanhada apenas pelo time de inside sales.",
    sections: [
      {
        number: "01",
        title: "Problema no funil de tráfego pago",
        paragraphs: [
          "Os times de Growth Marketing e Inside Sales precisavam aumentar o volume de leads vindos de Google e Meta Ads sem desperdiçar o tempo dos consultores com contatos sem contexto.",
          "Até então, não existia uma landing page dedicada aos planos de assistência. Sem um destino focado em conversão e sem clareza sobre coberturas e opções, muitos contatos chegavam frios e sem saber qual plano atendia sua família.",
        ],
      },
      {
        number: "02",
        title: "Diagnóstico de objeções com vendas",
        paragraphs: [
          "Antes de desenhar a página do zero, conversei com Growth e Inside Sales para listar as dúvidas mais frequentes nos atendimentos: receio de contratar assistência familiar e funerária pela internet, dificuldade de comparar 6 planos diferentes e desconhecimento dos benefícios usados em vida.",
          "Esse levantamento guiou a ordem dos blocos: proposta de valor logo na abertura, provas reais de clientes, clube de benefícios no dia a dia (Saúde, Educação, Pet e Lazer) e comparação direta dos planos.",
        ],
      },
      {
        number: "03",
        title: "Decisões de UX, trade-offs e leitura mobile",
        paragraphs: [
          "Na primeira dobra, juntei uma chamada direta ('Evite imprevistos financeiros!') a um formulário curto que pede a seleção do plano de interesse. A escolha foi proposital: adicionar um campo extra cria um pequeno atrito frente a pedir só telefone, mas filtra curiosos e já informa ao consultor qual plano o visitante quer conhecer.",
          "Como a maior parte do tráfego de Meta e Google Ads vinha de celular, montei a leitura para rolar rápido na vertical: blocos curtos, depoimentos reais antes da tabela de planos para diminuir a resistência emocional e cards limpos com benefícios e CTA direto.",
        ],
      },
      {
        number: "04",
        title: "Resultados medidos e limite de escopo",
        paragraphs: [
          "Nas 4 semanas (cerca de 30 dias) seguintes ao lançamento da landing page, a geração de leads cresceu 45% em relação à base do período anterior, quando a LP ainda não existia. Na estreia já houve +27%, com picos diários até 70% acima do patamar anterior.",
          "Vale registrar um limite do projeto: não tive acesso posterior à taxa de fechamento comercial no CRM do inside sales. Minha entrega foi medida pelo ganho na captação de leads e pela clareza das informações que chegavam ao time comercial.",
        ],
      },
    ],
    metrics: [
      {
        value: "+45%",
        label: "Geração de leads vs. período anterior",
        context: "Métrica principal, 4 semanas pós-lançamento (antes sem LP)",
      },
      {
        value: "+70%",
        label: "Pico diário de captação",
        context: "Maior volume diário no período de 30 dias",
      },
      {
        value: "6 planos",
        label: "Comparativo com pré-seleção no form",
        context: "Contexto pronto entregue ao inside sales",
      },
    ],
    learnings: [
      {
        title: "Um campo extra bem escolhido ajuda vendas sem derrubar a conversão",
        description:
          "Reduzir o formulário ao mínimo nem sempre funciona melhor. Pedir o plano de interesse logo na entrada manteve a captação em alta (+45%) e evitou abordagens totalmente frias.",
      },
      {
        title: "Em serviços sensíveis, prova social vem antes da tabela",
        description:
          "Assistência familiar e funerária gera barreira emocional. Mostrar avaliações reais de 5 estrelas e benefícios utilizáveis em vida antes do comparativo de planos reduziu a hesitação na leitura.",
      },
      {
        title: "Acompanhar o CRM fecha o ciclo de conversão",
        description:
          "Os números de entrada confirmaram o ganho em volume de leads, mas ter acesso também à taxa de fechamento no CRM permite evoluir as próximas hipóteses olhando para receita.",
      },
    ],
    deliverables: [
      "Figma",
      "UX/UI Design",
      "Estrutura de Conversão",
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
    category: "Landing Page B2B, UX/UI e Framer",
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
          "Hierarquia direta para explicar a plataforma de dados de inventário e levar ao teste gratuito e demonstração.",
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
      "Estrutura de conversão e Design System em Framer para apresentar uma plataforma B2B de inteligência de dados no varejo sazonal.",
    lead:
      "Landing page B2B criada para traduzir uma solução técnica de dados de inventário, e-commerce e armazém em uma página clara voltada ao agendamento de demonstrações.",
    sections: [
      {
        number: "01",
        title: "Desafio",
        paragraphs: [
          "A Zestly reúne dados de inventário, e-commerce e armazém para varejistas em períodos sazonais de alta demanda. O objetivo foi transformar uma proposta técnica densa em uma página direta e voltada para testes gratuitos.",
        ],
      },
      {
        number: "02",
        title: "Processo e entregáveis",
        paragraphs: [
          "Pesquisei referências visuais (Be Farm Ecological, BFarm e With My Own Two Hands), montei o wireframe com foco em proposta de valor e CTAs, criei um Design System com paleta de outono e publiquei a página responsiva em Framer.",
        ],
        colorPalette: [
          { hex: "#E9B304", name: "Ouro Colheita", usage: "Acento visual e destaque", darkText: true },
          { hex: "#24C450", name: "Verde Dados", usage: "Indicadores positivos e ações" },
          { hex: "#EA580C", name: "Laranja Outono", usage: "CTAs e foco sazonal" },
        ],
        typography: [
          {
            family: "Albert Sans e Montserrat Alternates",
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
      { value: "B2B", label: "Página focada em agendamento de demos" },
      { value: "Framer", label: "Publicação responsiva de ponta a ponta" },
    ],
    deliverables: [
      "Benchmark e Wireframe",
      "Estrutura de Conversão",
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
    category: "Web Design, UX/UI e HTML/SCSS",
    period: "Projeto Web",
    role: "UX/UI Designer e Front-End",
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
          "Apresentação da marca com acesso rápido a horários, localização e cardápio.",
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
      "Site responsivo em HTML e SCSS com foco em cardápio fácil de ler, horários e acesso rápido a pedidos online.",
    lead:
      "Site responsivo desenvolvido para apresentar a cafeteria em South New Jersey, centralizar horários e cardápio e encurtar o caminho até os pedidos online e catering.",
    sections: [
      {
        number: "01",
        title: "Desafio",
        paragraphs: [
          "A página precisava mostrar a identidade da cafeteria e organizar conteúdos para intenções diferentes: conhecer a casa, consultar o cardápio, conferir horários e fazer pré-pedidos online.",
        ],
      },
      {
        number: "02",
        title: "Design e implementação",
        paragraphs: [
          "Ajustei a identidade visual para o digital com contraste legível, tipografia editorial combinada com sans-serif limpa e implementação front-end responsiva em HTML e SCSS com apoio de IA.",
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
      "HTML e SCSS",
      "Design Responsivo",
      "Front-End com apoio de IA",
    ],
    liveUrl: "https://henrietta-s.vercel.app/",
    liveLabel: "Abrir site publicado",
    nextSlug: "hipromed",
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    period: "Abr 2026 - Nov 2026",
    role: "Designer Gráfico",
    company: "SevenX Gaming",
    description:
      "Criação de peças para redes sociais e banners para o site, mantendo consistência visual da marca em ritmo alto de entrega. Também reportava erros e pontos de fricção do site, contribuindo para melhorias de experiência do usuário junto ao time.",
    highlight: false,
  },
  {
    period: "Fev 2025 - Nov 2025",
    role: "Analista de E-Commerce (UX/UI)",
    company: "Hipromed Produtos Médicos",
    description:
      "Estruturação do e-commerce B2C ponta a ponta: discovery, benchmark competitivo, arquitetura da informação, design system no Figma, diagnóstico no Microsoft Clarity e automação de triagem (-40% tempo de espera e -15% desistências nos primeiros 30 a 45 dias; +30% buscas filtradas em 30 dias).",
    highlight: true,
    caseSlug: "hipromed",
  },
  {
    period: "Nov 2022 - Nov 2024",
    role: "Analista de Design (Landing Pages e Conversão)",
    company: "Metropax (Grupo Cortel)",
    description:
      "UX/UI e CRO de aquisição para campanhas de Google e Meta Ads: criação do zero da LP de planos com levantamento de objeções junto a vendas, comparativo de 6 planos e pré-qualificação integrada ao inside sales (+45% na geração de leads nas 4 semanas pós-lançamento frente à base anterior, quando a LP ainda não existia).",
    highlight: true,
    caseSlug: "metropax",
  },
  {
    period: "Abr 2021 - Mar 2022",
    role: "Designer Gráfico",
    company: "Super Compra do Dia",
    description:
      "Base visual para varejo e canais digitais, com foco em clareza de oferta e consistência de marca.",
    highlight: false,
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
  { title: "UX e Design Thinking", year: "2021" },
  { title: "Design Emocional", year: "2021" },
];

export const TOOL_GROUPS: ToolGroup[] = [
  {
    category: "Produto e CRO",
    context: "Conversão, hipóteses e funil comercial",
    items: [
      "CRO",
      "Arquitetura da Informação",
      "Testes A/B",
      "Funil de Conversão",
      "RD Station",
    ],
  },
  {
    category: "Pesquisa e Dados",
    context: "Mapas de calor, gravações de sessão e benchmark",
    items: [
      "Microsoft Clarity",
      "Hotjar",
      "Google Analytics",
      "Benchmark Competitivo",
    ],
  },
  {
    category: "Design e Sistemas",
    context: "Do wireframe ao protótipo navegável e identidade visual",
    items: [
      "Figma",
      "Design System",
      "Prototipação",
      "Wireframe",
      "Adobe Photoshop",
      "Adobe Illustrator",
    ],
  },
  {
    category: "Front-end e Publicação",
    context: "Entrega direta em produção e alinhamento com dev",
    items: [
      "HTML5 e CSS3/SCSS",
      "WordPress e Elementor",
      "Framer",
    ],
  },
  {
    category: "IA no Fluxo de Trabalho",
    context: "Apoio em prototipação, front-end, pesquisa e geração visual",
    items: [
      "Claude",
      "Gemini/Antigravity",
      "ChatGPT",
      "Muse",
      "Magnific (Freepik)",
      "Integrações via MCP",
    ],
  },
];

export const TOOLS = TOOL_GROUPS.flatMap((group) => group.items);

export function getWorkBySlug(slug: string): WorkItem | undefined {
  return SELECTED_WORKS.find((item) => item.slug === slug);
}
