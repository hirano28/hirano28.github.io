export type Locale = 'pt' | 'en';

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  client?: string;
  bullets: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  name: string;
  description: string;
  tags: string[];
  /** Botões no rodapé do card (demo, código...). Sem links, o card não tem rodapé. */
  links?: ProjectLink[];
  /** Selo verde ao lado do nome (ex.: "Usado neste site"). */
  badge?: string;
  /** Selo neutro ao lado do nome (ex.: "Código privado", "Case profissional"). */
  note?: string;
}

export type ServiceIcon = 'web' | 'game' | 'app' | 'audit';

export interface ServiceItem {
  icon: ServiceIcon;
  title: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  title: string;
  detail: string;
}

export interface Translation {
  meta: { langName: string };
  nav: {
    about: string;
    services: string;
    experience: string;
    skills: string;
    projects: string;
    contact: string;
  };
  actions: {
    toggleTheme: string;
    toggleLang: string;
    downloadCv: string;
    viewGithub: string;
    contactMe: string;
    sendEmail: string;
    whatsapp: string;
    requestQuote: string;
  };
  /** Currículo em PDF baixado pelo botão do header, no idioma da página. */
  cv: { file: string; downloadName: string };
  hero: {
    greeting: string;
    name: string;
    role: string;
    tagline: string;
    location: string;
    available: string;
    stats: { value: string; label: string }[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    highlights: string[];
  };
  services: {
    eyebrow: string;
    title: string;
    lead: string;
    items: ServiceItem[];
    ctaText: string;
    /** Mensagem que já vem escrita quando o visitante abre o WhatsApp. */
    whatsappMessage: string;
  };
  experience: {
    eyebrow: string;
    title: string;
    lead: string;
    clientLabel: string;
    items: ExperienceItem[];
  };
  skills: {
    eyebrow: string;
    title: string;
    lead: string;
    groups: SkillGroup[];
    languagesTitle: string;
    languages: { name: string; level: string }[];
    educationTitle: string;
    education: EducationItem[];
  };
  projects: {
    eyebrow: string;
    title: string;
    lead: string;
    items: ProjectItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    locationValue: string;
  };
  footer: {
    builtWith: string;
    rights: string;
  };
}

const SKILL_FRONT = [
  'Angular (v13–v22, signals, standalone)',
  'TypeScript',
  'RxJS',
  'HTML · CSS · JavaScript',
  'Micro Front-Ends (MFE)',
  'Design Systems',
  'Storybook',
  'Angular Material',
  'SCSS',
  'SEO · Core Web Vitals',
];

const SKILL_BACK = [
  'Java (Spring Boot)',
  'Node.js (Express, NestJS)',
  'Python (FastAPI)',
  'REST APIs',
  'Microservices',
  'BFF',
  'Spring Security · JWT',
  'OAuth 2.0 · Webhooks',
  'API Gateways',
];

const SKILL_AI_PT = [
  'LLMs (Gemini, Claude)',
  'Agentes com LLM',
  'RAG',
  'pgvector',
  'Validação contra alucinação',
  'Claude Code',
  'Redes neurais no navegador (ONNX)',
];

const SKILL_AI_EN = [
  'LLMs (Gemini, Claude)',
  'LLM agents',
  'RAG',
  'pgvector',
  'Hallucination guards',
  'Claude Code',
  'In-browser neural nets (ONNX)',
];

const SKILL_GAMES_PT = [
  'Lua · Luau',
  'Roblox Studio',
  'Phaser',
  'Economia e progressão (idle)',
  'Lógica no servidor (anti-trapaça)',
  'IA de jogo (Stockfish, Maia)',
];

const SKILL_GAMES_EN = [
  'Lua · Luau',
  'Roblox Studio',
  'Phaser',
  'Economy & progression (idle)',
  'Server-authoritative logic',
  'Game AI (Stockfish, Maia)',
];

const SKILL_QA = ['Jest', 'Vitest', 'Jasmine', 'Karma', 'Cypress', 'JUnit', 'Mockito'];

const SKILL_DEVOPS = [
  'Docker',
  'Kubernetes',
  'AWS',
  'Azure',
  'Google Cloud Run',
  'Vercel',
  'GitHub Actions',
  'Jenkins',
  'GitLab CI',
  'SonarQube',
  'Ansible',
];

const SKILL_DB = ['PostgreSQL', 'Supabase', 'MongoDB', 'Oracle', 'SQL Server', 'MariaDB'];

const LINKS = {
  donasDoPedaco: 'https://donas-do-pedaco.vercel.app',
  rumoAoTronoPlay: 'https://hirano28.github.io/rumo-ao-trono/',
  rumoAoTronoCode: 'https://github.com/hirano28/rumo-ao-trono',
  coreDesignSystem: 'https://github.com/hirano28/core-design-system',
  revendaApp: 'https://github.com/hirano28/revenda-bras-app',
  revendaApi: 'https://github.com/hirano28/revenda-bras-api',
};

export const TRANSLATIONS: Record<Locale, Translation> = {
  pt: {
    meta: { langName: 'Português' },
    nav: {
      about: 'Sobre',
      services: 'Serviços',
      experience: 'Experiência',
      skills: 'Habilidades',
      projects: 'Projetos',
      contact: 'Contato',
    },
    actions: {
      toggleTheme: 'Alternar tema',
      toggleLang: 'Mudar para inglês',
      downloadCv: 'Baixar CV',
      viewGithub: 'Ver GitHub',
      contactMe: 'Entrar em contato',
      sendEmail: 'Enviar e-mail',
      whatsapp: 'Chamar no WhatsApp',
      requestQuote: 'Pedir orçamento',
    },
    cv: { file: 'cv/edson-hirano-cv-pt.pdf', downloadName: 'edson-hirano-curriculo.pdf' },
    hero: {
      greeting: 'Olá, eu sou',
      name: 'Edson Hirano',
      role: 'Desenvolvedor Full-Stack Principal',
      tagline:
        'Desenvolvo aplicações web para bancos e empresas de segurança digital, do front-end em Angular às APIs em Java, Node.js e Python. Como freelancer, crio sites para negócios de todos os tamanhos e jogos para Roblox em Lua. Nos projetos pessoais, construo produtos com IA aplicada.',
      location: 'Avaré · SP',
      available: 'Aberto a vagas remotas e freelas',
      stats: [
        { value: '7+', label: 'anos em TI (6 como dev)' },
        { value: '13→22', label: 'versões de Angular' },
        { value: 'LLM · RAG', label: 'IA aplicada em produtos' },
      ],
    },
    about: {
      eyebrow: 'Sobre mim',
      title: 'Software que se sustenta em produção',
      paragraphs: [
        'Sou desenvolvedor full-stack, com mais de 7 anos em TI e 6 como desenvolvedor. Trabalho principalmente com Angular no front-end e com Java (Spring Boot), Node.js e Python no back-end, em sistemas de bancos e de empresas de segurança digital.',
        'Já conduzi migrações de Angular legado, criei design systems, implantei testes automatizados e pipelines de CI/CD e oriento equipes em boas práticas de teste. Uso agentes de IA como o Claude Code no dia a dia e, nos projetos pessoais, construo produtos com LLMs, RAG e automação de ponta a ponta.',
        'Também atendo como freelancer: sites, landing pages e cardápios digitais feitos sob medida para pequenos, médios e grandes negócios, auditorias de código e jogos para Roblox em Lua (Luau). Meu primeiro cliente de sites, um foodtruck de Avaré, recebe os pedidos pelo WhatsApp com o cardápio digital que eu fiz.',
      ],
      highlights: [
        'Migração de Angular legado para versões atuais',
        'Testes automatizados com Jest, Jasmine e Cypress',
        'CI/CD, Docker e deploy em nuvem',
        'IA aplicada: agentes, RAG e validação de saída de LLM',
        'Sites e cardápios digitais sob medida para negócios',
        'Jogos para Roblox em Lua (Luau)',
      ],
    },
    services: {
      eyebrow: 'Freelance',
      title: 'Como posso ajudar o seu negócio',
      lead: 'Cada projeto é feito sob medida, sem modelo pronto. Atendo do pequeno comércio à grande empresa, em Avaré e em qualquer lugar, de forma remota.',
      items: [
        {
          icon: 'web',
          title: 'Sites para negócios',
          description:
            'Sites institucionais, landing pages e cardápios digitais para pequenos, médios e grandes negócios: rápidos no celular, fáceis de achar no Google e com contato em um toque.',
          items: [
            'Site institucional e landing page',
            'Cardápio digital com pedido pelo WhatsApp',
            'Otimização de velocidade e SEO técnico',
            'Hospedagem, domínio e manutenção mensal',
          ],
        },
        {
          icon: 'game',
          title: 'Jogos para Roblox',
          description:
            'Jogos e sistemas em Lua (Luau) para o Roblox, com a regra do jogo no servidor para evitar trapaça e monetização dentro das políticas da plataforma.',
          items: [
            'Simuladores, tycoons e jogos idle',
            'Economia, coleção e progressão',
            'Salvamento de dados dos jogadores',
            'Game passes e produtos de desenvolvedor',
          ],
        },
        {
          icon: 'app',
          title: 'Sistemas e APIs sob medida',
          description:
            'Aplicações completas, do front-end em Angular às APIs em Java, Node.js ou Python, com integrações e automações com IA quando fizer sentido.',
          items: [
            'Painéis administrativos e sistemas internos',
            'APIs REST e integrações entre sistemas',
            'Apps e integrações para e-commerce',
            'Automação e IA aplicada (LLM e RAG)',
          ],
        },
        {
          icon: 'audit',
          title: 'Auditoria de código',
          description:
            'Revisão de uma aplicação existente, com relatório claro do que está bom, do que é risco e do que fazer primeiro.',
          items: [
            'Segurança e proteção de dados',
            'Performance e escalabilidade',
            'Arquitetura, testes e CI/CD',
            'Plano de melhorias priorizado',
          ],
        },
      ],
      ctaText: 'Me conte o que você precisa. Respondo com uma proposta e um prazo.',
      whatsappMessage: 'Olá, Edson! Vi seu portfólio e quero um orçamento.',
    },
    experience: {
      eyebrow: 'Trajetória',
      title: 'Experiência profissional',
      lead: 'Mais de 7 anos em TI, a maior parte em sistemas de bancos e grandes empresas.',
      clientLabel: 'Cliente',
      items: [
        {
          company: 'Capgemini',
          role: 'Especialista em Desenvolvimento de Software (Full-Stack)',
          period: 'Mai 2026 — Atual',
          bullets: [
            'Liderança técnica na migração de sistemas corporativos legados para versões atuais de Angular e Java.',
            'Arquiteturas com Microsserviços, Micro Front-Ends e BFF, com camadas de API seguras.',
            'Desenvolvimento e integração de APIs e middlewares de segurança para dados sensíveis.',
          ],
        },
        {
          company: 'Freelancer',
          role: 'Desenvolvedor de sites, sistemas e jogos',
          period: 'Out 2026 — Atual',
          bullets: [
            'Sites e cardápios digitais sob medida para negócios locais. O primeiro cliente, um foodtruck de Avaré, recebe os pedidos pelo WhatsApp e assina o serviço mensalmente.',
            'Auditoria de segurança, escalabilidade e arquitetura da aplicação de um cliente, com documentação e plano de melhorias.',
            'App para a Loja de Aplicativos da Nuvemshop que controla meios de pagamento e parcelas no checkout (em desenvolvimento).',
          ],
        },
        {
          company: 'CWI Software',
          role: 'Desenvolvedor Full-Stack Sênior',
          period: 'Ago 2025 — Abr 2026',
          client: 'Banco Votorantim',
          bullets: [
            'Criação de um Design System corporativo para unificar a UI/UX dos produtos digitais do banco.',
            'Evolução de versões de aplicações Angular complexas e integração de ponta a ponta.',
            'Integração de front-ends Angular com camadas de BFF para melhorar performance e consumo de dados.',
          ],
        },
        {
          company: 'Nexmuv Tecnologia',
          role: 'Desenvolvedor Front-End Principal / Sênior',
          period: 'Jan 2023 — Ago 2025',
          client: 'Valid',
          bullets: [
            'Desenvolvedor Front-End principal de um sistema central, com impacto financeiro e operacional direto.',
            'Coordenei e executei a migração de uma aplicação enterprise do Angular 13 para o 16.',
            'Aumentei a cobertura de testes com Jasmine, Karma e Cypress e estruturei CI/CD no Jenkins com análise no SonarQube.',
          ],
        },
        {
          company: 'SCOND',
          role: 'Engenheiro de Software Sênior',
          period: 'Ago 2022 — Jan 2023',
          bullets: [
            'Front-ends com Micro Front-Ends e SPA em Angular e Angular Material, seguindo SOLID e Clean Code.',
            'APIs e microsserviços em Java com Spring Boot.',
            'Testes unitários no front-end e no back-end com Karma, Jasmine, JUnit e Mockito, sobre PostgreSQL.',
          ],
        },
        {
          company: 'Santander',
          role: 'Desenvolvedor de Software Pleno',
          period: 'Dez 2021 — Jul 2022',
          bullets: [
            'Aplicações web para o setor financeiro com Angular, Bootstrap e componentes próprios.',
            'APIs corporativas em Node.js (Express).',
            'Motores parametrizáveis para automação de fluxos internos, com Oracle, SQL Server, PostgreSQL e MongoDB.',
          ],
        },
        {
          company: 'Santander Tecnologia',
          role: 'Desenvolvedor de Software Júnior',
          period: 'Dez 2020 — Dez 2021',
          bullets: [
            'Módulos e integrações com Micro Front-Ends e SPAs, em times ágeis.',
            'Lógica de back-end com Java (Spring Boot) e Node.js.',
            'Testes unitários e automação com esteiras no Jenkins.',
          ],
        },
        {
          company: 'HS Prevent Ltda',
          role: 'Analista de Suporte Júnior & Trainee',
          period: 'Fev 2019 — Nov 2020',
          bullets: [
            'Suporte N1 a N3 em infraestrutura física e em nuvem (servidores Linux e Windows).',
            'Automação de processos internos de TI e integrações via API REST.',
            'Primeiros passos com testes, versionamento de código e inventário de TI.',
          ],
        },
      ],
    },
    skills: {
      eyebrow: 'Stack',
      title: 'Habilidades técnicas',
      lead: 'Ferramentas e tecnologias que uso do front-end ao deploy.',
      groups: [
        { title: 'Front-End & Web', items: SKILL_FRONT },
        { title: 'Back-End, APIs & Dados', items: [...SKILL_BACK, ...SKILL_DB] },
        { title: 'IA aplicada', items: SKILL_AI_PT },
        { title: 'Jogos', items: SKILL_GAMES_PT },
        { title: 'Qualidade & Testes', items: SKILL_QA },
        { title: 'DevOps & Cloud', items: SKILL_DEVOPS },
      ],
      languagesTitle: 'Idiomas',
      languages: [
        { name: 'Português', level: 'Nativo' },
        { name: 'Inglês', level: 'Fluente' },
        { name: 'Espanhol', level: 'Básico' },
      ],
      educationTitle: 'Educação & Certificações',
      education: [
        {
          title: 'Especialização em andamento',
          detail: 'Desenvolvimento de Software focado em Front-End Avançado (Angular)',
        },
        {
          title: 'Cursos complementares',
          detail:
            'Agile-Scrum · Cultura DevOps · Docker & Docker Compose · Ansible · Lógica Avançada',
        },
      ],
    },
    projects: {
      eyebrow: 'Projetos',
      title: 'Projetos em destaque',
      lead: 'Trabalhos para clientes, produtos que construí de ponta a ponta e alguns cases profissionais. Os repositórios privados eu mostro em entrevista.',
      items: [
        {
          name: 'As Donas do Pedaço — cardápio digital',
          description:
            'Cardápio digital de um foodtruck de Avaré. O cliente monta o pedido no celular, escolhe entrega ou retirada e a forma de pagamento, e o pedido chega pronto no WhatsApp da loja, com itens, endereço e total, sem comissão de aplicativo. Vem com um QR code com a marca da loja para o balcão.',
          tags: ['HTML · CSS · JS', 'Mobile first', 'WhatsApp', 'QR code', 'Vercel'],
          badge: 'No ar',
          note: 'Cliente',
          links: [{ label: 'Ver cardápio', url: LINKS.donasDoPedaco }],
        },
        {
          name: 'Hexágono — treino de xadrez com IA',
          description:
            'Coleta as partidas do jogador no Lichess e no Chess.com, acha os erros com o Stockfish e usa o Gemini para diagnosticar a causa de cada um. Um RAG sobre livros de xadrez cita a teoria certa, e o app prescreve e aplica o treino com repetição espaçada. Lances e páginas citados pelo LLM passam por validação contra alucinação.',
          tags: [
            'Python',
            'FastAPI',
            'Gemini',
            'RAG · pgvector',
            'Stockfish',
            'Angular',
            'Supabase',
            'Cloud Run',
          ],
          note: 'Código privado',
        },
        {
          name: 'Rumo ao Trono',
          description:
            'Jogo narrativo de xadrez no navegador: você vive a carreira de um enxadrista em Riga nos anos 1950, até a final do campeonato soviético. Os adversários erram como gente do nível deles graças à rede neural Maia rodando no navegador, e os testes barram qualquer fato histórico sem fonte.',
          tags: [
            'TypeScript',
            'Phaser',
            'Maia · ONNX',
            'Stockfish (WASM)',
            'Vitest',
            'GitHub Pages',
          ],
          links: [
            { label: 'Jogar', url: LINKS.rumoAoTronoPlay },
            { label: 'Código', url: LINKS.rumoAoTronoCode },
          ],
        },
        {
          name: 'Parcela Certa — app para Nuvemshop',
          description:
            'App para a Loja de Aplicativos da Nuvemshop: o lojista define quais meios de pagamento e quantas parcelas aparecem no checkout, conforme o produto, a categoria ou o valor do carrinho. Instalação por OAuth, webhooks de LGPD com assinatura HMAC e script de checkout com o NubeSDK.',
          tags: ['TypeScript', 'NubeSDK', 'OAuth 2.0', 'Webhooks · HMAC', 'Vercel'],
          note: 'Em desenvolvimento',
        },
        {
          name: 'Core Design System',
          description:
            'Biblioteca Angular 22 com 17 componentes acessíveis, tokens de tema, modo escuro e documentação no Storybook, publicada no GitHub Packages. Este portfólio é construído com ela.',
          tags: ['Angular 22', 'Storybook', 'Design Tokens', 'A11y', 'Vitest'],
          badge: 'Usado neste site',
          links: [{ label: 'Código', url: LINKS.coreDesignSystem }],
        },
        {
          name: 'Revenda Brás',
          description:
            'Loja online para revenda de produtos do Brás no interior de SP: vitrine para o cliente e painel administrativo com login, cadastro de produtos e upload de fotos. Front-end em Angular e API em Spring Boot com autenticação JWT.',
          tags: [
            'Angular 21',
            'Java 25',
            'Spring Boot 4',
            'Spring Security · JWT',
            'MongoDB',
            'Cloudinary',
          ],
          links: [
            { label: 'Front-end', url: LINKS.revendaApp },
            { label: 'API', url: LINKS.revendaApi },
          ],
        },
        {
          name: 'netlab',
          description:
            'Laboratório de segurança da minha própria rede: o Pi-hole em Docker registra o DNS, scripts Python inventariam os dispositivos e procuram anomalias (beaconing, domínios gerados por algoritmo, destinos raros), e um runner self-hosted do GitHub Actions roda as varreduras e abre uma issue quando encontra algo.',
          tags: ['Python', 'Docker', 'Pi-hole', 'GitHub Actions', 'Segurança de rede'],
          note: 'Código privado',
        },
        {
          name: 'Idle RPG',
          description:
            'RPG idle para navegador e Android, pensado como produto: loop de progressão com renda passiva, upgrades e progresso offline, PWA com service worker, app Android via Capacitor e servidor NestJS no mesmo monorepo.',
          tags: ['Angular 21', 'Signals', 'Tailwind', 'PWA', 'Capacitor', 'NestJS'],
          note: 'Código privado',
        },
        {
          name: 'Cases profissionais — Votorantim e Valid',
          description:
            'No Banco Votorantim, criação de um Design System corporativo para unificar a UI/UX dos produtos digitais, integrado a camadas de BFF. Na Valid, migração de uma aplicação enterprise do Angular 13 para o 16, com testes automatizados e CI/CD no Jenkins com SonarQube.',
          tags: ['Angular 13→16', 'Design System', 'BFF', 'Cypress', 'Jenkins', 'SonarQube'],
          note: 'Case profissional',
        },
      ],
    },
    contact: {
      eyebrow: 'Contato',
      title: 'Vamos conversar',
      lead: 'Aberto a vagas remotas e a projetos como freelancer: sites, sistemas, auditorias e jogos para Roblox. Fale comigo pelo canal que preferir.',
      emailLabel: 'E-mail',
      phoneLabel: 'Telefone / WhatsApp',
      locationLabel: 'Localização',
      locationValue: 'Avaré · SP (atendo remoto)',
    },
    footer: {
      builtWith: 'Construído com Angular e meu próprio Core Design System.',
      rights: 'Todos os direitos reservados.',
    },
  },

  en: {
    meta: { langName: 'English' },
    nav: {
      about: 'About',
      services: 'Services',
      experience: 'Experience',
      skills: 'Skills',
      projects: 'Projects',
      contact: 'Contact',
    },
    actions: {
      toggleTheme: 'Toggle theme',
      toggleLang: 'Switch to Portuguese',
      downloadCv: 'Download CV',
      viewGithub: 'View GitHub',
      contactMe: 'Get in touch',
      sendEmail: 'Send email',
      whatsapp: 'Message on WhatsApp',
      requestQuote: 'Request a quote',
    },
    cv: { file: 'cv/edson-hirano-cv.pdf', downloadName: 'edson-hirano-cv.pdf' },
    hero: {
      greeting: "Hi, I'm",
      name: 'Edson Hirano',
      role: 'Lead Full-Stack Engineer',
      tagline:
        'I build web applications for banks and digital security companies, from Angular front-ends to APIs in Java, Node.js and Python. As a freelancer, I build websites for businesses of every size and Roblox games in Lua. On my own projects, I build products with applied AI.',
      location: 'Avaré · SP, Brazil',
      available: 'Open to remote roles & freelance',
      stats: [
        { value: '7+', label: 'years in IT (6 as a developer)' },
        { value: '13→22', label: 'Angular versions' },
        { value: 'LLM · RAG', label: 'applied AI in products' },
      ],
    },
    about: {
      eyebrow: 'About me',
      title: 'Software that holds up in production',
      paragraphs: [
        "I'm a full-stack developer with 7+ years in IT, 6 of them as a developer. I work mostly with Angular on the front-end and Java (Spring Boot), Node.js and Python on the back-end, on systems for banks and digital security companies.",
        "I've led legacy Angular migrations, built design systems, set up automated testing and CI/CD pipelines, and I coach teams on testing practices. I use AI agents such as Claude Code every day, and on my own projects I build products with LLMs, RAG and end-to-end automation.",
        'I also work as a freelancer: custom websites, landing pages and digital menus for small, medium and large businesses, code audits, and Roblox games in Lua (Luau). My first website client, a food truck in Avaré, takes orders through WhatsApp with the digital menu I built.',
      ],
      highlights: [
        'Legacy Angular migrations to current versions',
        'Automated testing with Jest, Jasmine and Cypress',
        'CI/CD, Docker and cloud deployment',
        'Applied AI: agents, RAG and LLM output validation',
        'Custom websites and digital menus for businesses',
        'Roblox games in Lua (Luau)',
      ],
    },
    services: {
      eyebrow: 'Freelance',
      title: 'How I can help your business',
      lead: 'Every project is built to fit, with no off-the-shelf template. I work with everyone from small shops to large companies, remotely, wherever you are.',
      items: [
        {
          icon: 'web',
          title: 'Websites for businesses',
          description:
            'Company websites, landing pages and digital menus for small, medium and large businesses: fast on mobile, easy to find on Google, with contact one tap away.',
          items: [
            'Company website and landing page',
            'Digital menu with WhatsApp ordering',
            'Speed optimization and technical SEO',
            'Hosting, domain and monthly maintenance',
          ],
        },
        {
          icon: 'game',
          title: 'Roblox games',
          description:
            'Games and systems in Lua (Luau) for Roblox, with game rules enforced on the server to prevent cheating and monetization that follows the platform policies.',
          items: [
            'Simulators, tycoons and idle games',
            'Economy, collection and progression',
            'Player data saving',
            'Game passes and developer products',
          ],
        },
        {
          icon: 'app',
          title: 'Custom systems & APIs',
          description:
            'Complete applications, from Angular front-ends to APIs in Java, Node.js or Python, with AI integrations and automation where they make sense.',
          items: [
            'Admin panels and internal tools',
            'REST APIs and system integrations',
            'E-commerce apps and integrations',
            'Automation and applied AI (LLM and RAG)',
          ],
        },
        {
          icon: 'audit',
          title: 'Code audits',
          description:
            "A review of an existing application, with a clear report on what works, what's a risk and what to fix first.",
          items: [
            'Security and data protection',
            'Performance and scalability',
            'Architecture, testing and CI/CD',
            'Prioritized improvement plan',
          ],
        },
      ],
      ctaText: "Tell me what you need. I'll reply with a proposal and a timeline.",
      whatsappMessage: "Hi Edson! I saw your portfolio and I'd like a quote.",
    },
    experience: {
      eyebrow: 'Journey',
      title: 'Professional experience',
      lead: '7+ years in IT, mostly on systems for banks and large companies.',
      clientLabel: 'Client',
      items: [
        {
          company: 'Capgemini',
          role: 'Software Development Specialist (Full-Stack)',
          period: 'May 2026 — Present',
          bullets: [
            'Technical lead on migrating legacy enterprise systems to current Angular and Java versions.',
            'Microservices, Micro Front-End and BFF architectures with secure API layers.',
            'Built and integrated APIs and security middlewares for sensitive data.',
          ],
        },
        {
          company: 'Freelancer',
          role: 'Websites, systems and games developer',
          period: 'Oct 2026 — Present',
          bullets: [
            'Custom websites and digital menus for local businesses. The first client, a food truck in Avaré, takes orders through WhatsApp and pays a monthly subscription.',
            "Security, scalability and architecture audit of a client's application, with documentation and an improvement plan.",
            'An app for the Nuvemshop App Store that controls payment methods and installments at checkout (in development).',
          ],
        },
        {
          company: 'CWI Software',
          role: 'Senior Full-Stack Developer',
          period: 'Aug 2025 — Apr 2026',
          client: 'Banco Votorantim',
          bullets: [
            "Built a corporate Design System to unify UI/UX across the bank's digital products.",
            'Upgraded complex Angular applications and their end-to-end integrations.',
            'Integrated Angular front-ends with BFF layers to improve performance and data access.',
          ],
        },
        {
          company: 'Nexmuv Tecnologia',
          role: 'Lead / Senior Front-End Developer',
          period: 'Jan 2023 — Aug 2025',
          client: 'Valid',
          bullets: [
            'Lead front-end developer of a core system with direct financial and operational impact.',
            'Planned and carried out the migration of an enterprise application from Angular 13 to 16.',
            'Raised test coverage with Jasmine, Karma and Cypress, and set up CI/CD on Jenkins with SonarQube analysis.',
          ],
        },
        {
          company: 'SCOND',
          role: 'Senior Software Engineer',
          period: 'Aug 2022 — Jan 2023',
          bullets: [
            'Micro Front-End and SPA front-ends with Angular and Angular Material, following SOLID and Clean Code.',
            'APIs and microservices in Java with Spring Boot.',
            'Front-end and back-end unit tests with Karma, Jasmine, JUnit and Mockito, on PostgreSQL.',
          ],
        },
        {
          company: 'Santander',
          role: 'Mid-level Software Developer',
          period: 'Dec 2021 — Jul 2022',
          bullets: [
            'Web applications for the financial sector with Angular, Bootstrap and custom components.',
            'Corporate APIs on Node.js (Express).',
            'Configurable engines for internal workflow automation, on Oracle, SQL Server, PostgreSQL and MongoDB.',
          ],
        },
        {
          company: 'Santander Tecnologia',
          role: 'Junior Software Developer',
          period: 'Dec 2020 — Dec 2021',
          bullets: [
            'Modules and integrations with Micro Front-Ends and SPAs, in agile teams.',
            'Back-end logic with Java (Spring Boot) and Node.js.',
            'Unit tests and automation with Jenkins pipelines.',
          ],
        },
        {
          company: 'HS Prevent Ltda',
          role: 'Junior Support Analyst & Trainee',
          period: 'Feb 2019 — Nov 2020',
          bullets: [
            'L1–L3 support for on-premises and cloud infrastructure (Linux and Windows servers).',
            'Automated internal IT processes and REST API integrations.',
            'Early work on testing, version control and IT asset inventory.',
          ],
        },
      ],
    },
    skills: {
      eyebrow: 'Stack',
      title: 'Technical skills',
      lead: 'Tools and technologies I use from front-end to deploy.',
      groups: [
        { title: 'Front-End & Web', items: SKILL_FRONT },
        { title: 'Back-End, APIs & Data', items: [...SKILL_BACK, ...SKILL_DB] },
        { title: 'Applied AI', items: SKILL_AI_EN },
        { title: 'Game Development', items: SKILL_GAMES_EN },
        { title: 'Quality & Testing', items: SKILL_QA },
        { title: 'DevOps & Cloud', items: SKILL_DEVOPS },
      ],
      languagesTitle: 'Languages',
      languages: [
        { name: 'Portuguese', level: 'Native' },
        { name: 'English', level: 'Fluent' },
        { name: 'Spanish', level: 'Basic' },
      ],
      educationTitle: 'Education & Certifications',
      education: [
        {
          title: 'Specialization in progress',
          detail: 'Software Development focused on Advanced Front-End (Angular)',
        },
        {
          title: 'Complementary courses',
          detail:
            'Agile-Scrum · DevOps Culture · Docker & Docker Compose · Ansible · Advanced Logic',
        },
      ],
    },
    projects: {
      eyebrow: 'Projects',
      title: 'Featured projects',
      lead: "Client work, products I built end to end, and a few professional cases. I'm happy to walk through the private repositories in an interview.",
      items: [
        {
          name: 'As Donas do Pedaço — digital menu',
          description:
            "A digital menu for a food truck in Avaré, Brazil. Customers build their order on their phone, choose delivery or pickup and how to pay, and the order lands in the shop's WhatsApp ready to go, with items, address and total, and no delivery-app commission. It comes with a branded QR code for the counter.",
          tags: ['HTML · CSS · JS', 'Mobile first', 'WhatsApp', 'QR code', 'Vercel'],
          badge: 'Live',
          note: 'Client',
          links: [{ label: 'See the menu', url: LINKS.donasDoPedaco }],
        },
        {
          name: 'Hexágono — AI chess coach',
          description:
            "Collects a player's games from Lichess and Chess.com, finds the mistakes with Stockfish and uses Gemini to diagnose the cause of each one. A RAG layer over chess books cites the relevant theory, and the app prescribes and runs the training with spaced repetition. Every move and page the LLM cites is checked against the source to block hallucinations.",
          tags: [
            'Python',
            'FastAPI',
            'Gemini',
            'RAG · pgvector',
            'Stockfish',
            'Angular',
            'Supabase',
            'Cloud Run',
          ],
          note: 'Private code',
        },
        {
          name: 'Rumo ao Trono',
          description:
            "A narrative chess game in the browser: you live a chess player's career in 1950s Riga, all the way to the Soviet championship final. Opponents make human mistakes for their level thanks to the Maia neural network running in the browser, and tests block any historical fact without a source.",
          tags: [
            'TypeScript',
            'Phaser',
            'Maia · ONNX',
            'Stockfish (WASM)',
            'Vitest',
            'GitHub Pages',
          ],
          links: [
            { label: 'Play', url: LINKS.rumoAoTronoPlay },
            { label: 'Code', url: LINKS.rumoAoTronoCode },
          ],
        },
        {
          name: 'Parcela Certa — Nuvemshop app',
          description:
            'An app for the Nuvemshop App Store (a leading e-commerce platform in Brazil): merchants choose which payment methods and how many installments show up at checkout, based on product, category or cart value. OAuth install flow, LGPD webhooks signed with HMAC and a checkout script built on NubeSDK.',
          tags: ['TypeScript', 'NubeSDK', 'OAuth 2.0', 'Webhooks · HMAC', 'Vercel'],
          note: 'In development',
        },
        {
          name: 'Core Design System',
          description:
            'An Angular 22 library with 17 accessible components, theme tokens, dark mode and Storybook docs, published on GitHub Packages. This portfolio is built with it.',
          tags: ['Angular 22', 'Storybook', 'Design Tokens', 'A11y', 'Vitest'],
          badge: 'Powering this site',
          links: [{ label: 'Code', url: LINKS.coreDesignSystem }],
        },
        {
          name: 'Revenda Brás',
          description:
            "An online store for reselling products from São Paulo's Brás district: a storefront for customers and an admin panel with login, product management and photo uploads. Angular front-end and a Spring Boot API with JWT authentication.",
          tags: [
            'Angular 21',
            'Java 25',
            'Spring Boot 4',
            'Spring Security · JWT',
            'MongoDB',
            'Cloudinary',
          ],
          links: [
            { label: 'Front-end', url: LINKS.revendaApp },
            { label: 'API', url: LINKS.revendaApi },
          ],
        },
        {
          name: 'netlab',
          description:
            'A security lab for my own home network: Pi-hole in Docker logs DNS, Python scripts inventory devices and hunt for anomalies (beaconing, algorithm-generated domains, rare destinations), and a self-hosted GitHub Actions runner runs the scans and opens an issue when it finds something.',
          tags: ['Python', 'Docker', 'Pi-hole', 'GitHub Actions', 'Network security'],
          note: 'Private code',
        },
        {
          name: 'Idle RPG',
          description:
            'An idle RPG for the browser and Android, designed as a product: a progression loop with passive income, upgrades and offline progress, a PWA with a service worker, an Android app via Capacitor and a NestJS server in the same monorepo.',
          tags: ['Angular 21', 'Signals', 'Tailwind', 'PWA', 'Capacitor', 'NestJS'],
          note: 'Private code',
        },
        {
          name: 'Professional cases — Votorantim & Valid',
          description:
            "At Banco Votorantim, built a corporate Design System to unify UI/UX across the bank's digital products, integrated with BFF layers. At Valid, migrated an enterprise application from Angular 13 to 16, with automated testing and CI/CD on Jenkins with SonarQube.",
          tags: ['Angular 13→16', 'Design System', 'BFF', 'Cypress', 'Jenkins', 'SonarQube'],
          note: 'Professional case',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: "Let's talk",
      lead: 'Open to remote roles and freelance projects: websites, systems, code audits and Roblox games. Reach out through whichever channel you prefer.',
      emailLabel: 'Email',
      phoneLabel: 'Phone / WhatsApp',
      locationLabel: 'Location',
      locationValue: 'Avaré · SP, Brazil (Remote)',
    },
    footer: {
      builtWith: 'Built with Angular and my own Core Design System.',
      rights: 'All rights reserved.',
    },
  },
};

export const CONTACT = {
  email: 'edson.hirano28@gmail.com',
  phone: '+55 (11) 97626-8626',
  phoneHref: '+5511976268626',
  whatsappNumber: '5511976268626',
  github: 'https://github.com/hirano28',
  linkedin: 'https://www.linkedin.com/in/edson-hirano-653578167',
};

/** Link do WhatsApp com a mensagem já escrita no idioma da página. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
