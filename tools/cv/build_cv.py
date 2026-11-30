"""Gera o currículo em PDF (PT e EN) a partir de HTML, com o Chromium do Playwright.

Uso: python3 tools/cv/build_cv.py public/cv
Gera edson-hirano-cv.pdf (inglês) e edson-hirano-cv-pt.pdf (português).
"""
import html, sys, os
from playwright.sync_api import sync_playwright

OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)

CONTACT = [
    ("+55 11 97626-8626", "tel:+5511976268626"),
    ("edson.hirano28@gmail.com", "mailto:edson.hirano28@gmail.com"),
    ("linkedin.com/in/edson-hirano-653578167", "https://www.linkedin.com/in/edson-hirano-653578167"),
    ("github.com/hirano28", "https://github.com/hirano28"),
    ("hirano28.github.io", "https://hirano28.github.io"),
]

CV = {
    "en": {
        "lang": "en",
        "title": "Lead Full-Stack Engineer",
        "subtitle": "Angular · Java · Node.js · Python · Applied AI",
        "location": "Avaré, SP, Brazil · Remote",
        "h_summary": "Summary",
        "summary": (
            "Full-stack developer with 7+ years in IT, 6 of them as a developer, mostly on systems for banks "
            "and digital security companies. I work with Angular on the front-end and Java (Spring Boot), Node.js "
            "and Python on the back-end. I have led legacy Angular migrations, built design systems, set up "
            "automated testing and CI/CD, and I coach teams on testing practices. I use AI agents such as Claude "
            "Code every day and build products with LLMs and RAG. As a freelancer, I build custom websites for "
            "businesses, run code audits and develop Roblox games in Lua (Luau)."
        ),
        "h_skills": "Technical skills",
        "skills": [
            ("Front-end", "Angular (v13–v22, signals, standalone), TypeScript, RxJS, HTML/CSS/JavaScript, Micro Front-Ends, Design Systems, Storybook, Angular Material, SCSS, SEO and Core Web Vitals"),
            ("Back-end & data", "Java (Spring Boot), Node.js (Express, NestJS), Python (FastAPI), REST APIs, microservices, BFF, Spring Security/JWT, OAuth 2.0, webhooks · PostgreSQL, Supabase, MongoDB, Oracle, SQL Server, MariaDB"),
            ("Applied AI", "LLMs (Gemini, Claude), LLM agents, RAG, pgvector, hallucination guards, Claude Code, in-browser neural nets (ONNX)"),
            ("Game development", "Lua/Luau, Roblox Studio, Phaser, economy and progression design, server-authoritative game logic"),
            ("Testing", "Jest, Vitest, Jasmine, Karma, Cypress, JUnit, Mockito"),
            ("DevOps & cloud", "Docker, Kubernetes, AWS, Azure, Google Cloud Run, Vercel, GitHub Actions, Jenkins, GitLab CI, SonarQube, Ansible"),
        ],
        "h_exp": "Experience",
        "client": "Client",
        "exp": [
            ("Software Development Specialist (Full-Stack)", "Capgemini", None, "May 2026 – Present", [
                "Technical lead on migrating legacy enterprise systems to current Angular and Java versions.",
                "Microservices, Micro Front-End and BFF architectures with secure API layers.",
                "Built and integrated APIs and security middlewares for sensitive data.",
            ]),
            ("Websites, systems and games developer", "Freelancer", None, "Oct 2026 – Present", [
                "Custom websites and digital menus for local businesses. The first client, a food truck in Avaré, takes orders through WhatsApp and pays a monthly subscription.",
                "Security, scalability and architecture audit of a client's application, with documentation and an improvement plan.",
                "An app for the Nuvemshop App Store that controls payment methods and installments at checkout (in development).",
            ]),
            ("Senior Full-Stack Developer", "CWI Software", "Banco Votorantim", "Aug 2025 – Apr 2026", [
                "Built a corporate Design System to unify UI/UX across the bank's digital products.",
                "Upgraded complex Angular applications and their end-to-end integrations.",
                "Integrated Angular front-ends with BFF layers to improve performance and data access.",
            ]),
            ("Lead / Senior Front-End Developer", "Nexmuv Tecnologia", "Valid", "Jan 2023 – Aug 2025", [
                "Lead front-end developer of a core system with direct financial and operational impact.",
                "Planned and carried out the migration of an enterprise application from Angular 13 to 16.",
                "Raised test coverage with Jasmine, Karma and Cypress, and set up CI/CD on Jenkins with SonarQube analysis.",
            ]),
            ("Senior Software Engineer", "SCOND", None, "Aug 2022 – Jan 2023", [
                "Micro Front-End and SPA front-ends with Angular and Angular Material, following SOLID and Clean Code.",
                "APIs and microservices in Java with Spring Boot.",
                "Front-end and back-end unit tests with Karma, Jasmine, JUnit and Mockito, on PostgreSQL.",
            ]),
            ("Mid-level Software Developer", "Santander", None, "Dec 2021 – Jul 2022", [
                "Web applications for the financial sector with Angular, Bootstrap and custom components.",
                "Corporate APIs on Node.js (Express).",
                "Configurable engines for internal workflow automation, on Oracle, SQL Server, PostgreSQL and MongoDB.",
            ]),
            ("Junior Software Developer", "Santander Tecnologia", None, "Dec 2020 – Dec 2021", [
                "Modules and integrations with Micro Front-Ends and SPAs, in agile teams.",
                "Back-end logic with Java (Spring Boot) and Node.js, with unit tests and Jenkins pipelines.",
            ]),
            ("Junior Support Analyst & Trainee", "HS Prevent Ltda", None, "Feb 2019 – Nov 2020", [
                "L1–L3 support for on-premises and cloud infrastructure (Linux and Windows servers).",
                "Automated internal IT processes and REST API integrations.",
            ]),
        ],
        "h_proj": "Selected projects",
        "projects": [
            ("As Donas do Pedaço — digital menu", "Client · live", "donas-do-pedaco.vercel.app",
             "Mobile-first ordering page for a food truck: customers build the order and it reaches the shop's WhatsApp with items, address and total, with no delivery-app commission."),
            ("Hexágono — AI chess coach", "Private code", None,
             "Finds a player's mistakes with Stockfish, diagnoses them with Gemini and a RAG layer over chess books, and runs spaced-repetition training. Python, FastAPI, pgvector, Angular, Supabase, Cloud Run."),
            ("Rumo ao Trono — narrative chess game", "Open source", "hirano28.github.io/rumo-ao-trono",
             "Browser game where opponents make human mistakes thanks to the Maia neural network (ONNX) running client-side. TypeScript, Phaser, Stockfish (WASM), Vitest."),
            ("Parcela Certa — Nuvemshop app", "In development", None,
             "Merchants choose which payment methods and installments show up at checkout. OAuth install flow, HMAC-signed LGPD webhooks, NubeSDK checkout script, Vercel."),
            ("Core Design System", "Open source", "github.com/hirano28/core-design-system",
             "Angular 22 library with 17 accessible components, theme tokens, dark mode and Storybook docs; powers my portfolio."),
        ],
        "h_lang": "Languages",
        "langs": [("Portuguese", "Native"), ("English", "Fluent"), ("Spanish", "Basic")],
        "h_edu": "Education",
        "edu": [
            ("Specialization in progress", "Software Development focused on Advanced Front-End (Angular)"),
            ("Complementary courses", "Agile-Scrum · DevOps Culture · Docker & Docker Compose · Ansible · Advanced Logic"),
        ],
    },
    "pt": {
        "lang": "pt-BR",
        "title": "Desenvolvedor Full-Stack Principal",
        "subtitle": "Angular · Java · Node.js · Python · IA aplicada",
        "location": "Avaré, SP · Remoto",
        "h_summary": "Resumo",
        "summary": (
            "Desenvolvedor full-stack com mais de 7 anos em TI, 6 como desenvolvedor, a maior parte em sistemas "
            "de bancos e de empresas de segurança digital. Trabalho com Angular no front-end e com Java (Spring Boot), "
            "Node.js e Python no back-end. Conduzi migrações de Angular legado, criei design systems, implantei testes "
            "automatizados e CI/CD e oriento equipes em boas práticas de teste. Uso agentes de IA como o Claude Code "
            "no dia a dia e construo produtos com LLMs e RAG. Como freelancer, faço sites sob medida para negócios, "
            "auditorias de código e jogos para Roblox em Lua (Luau)."
        ),
        "h_skills": "Habilidades técnicas",
        "skills": [
            ("Front-end", "Angular (v13–v22, signals, standalone), TypeScript, RxJS, HTML/CSS/JavaScript, Micro Front-Ends, Design Systems, Storybook, Angular Material, SCSS, SEO e Core Web Vitals"),
            ("Back-end e dados", "Java (Spring Boot), Node.js (Express, NestJS), Python (FastAPI), APIs REST, microsserviços, BFF, Spring Security/JWT, OAuth 2.0, webhooks · PostgreSQL, Supabase, MongoDB, Oracle, SQL Server, MariaDB"),
            ("IA aplicada", "LLMs (Gemini, Claude), agentes com LLM, RAG, pgvector, validação contra alucinação, Claude Code, redes neurais no navegador (ONNX)"),
            ("Jogos", "Lua/Luau, Roblox Studio, Phaser, design de economia e progressão, lógica de jogo no servidor"),
            ("Testes", "Jest, Vitest, Jasmine, Karma, Cypress, JUnit, Mockito"),
            ("DevOps e nuvem", "Docker, Kubernetes, AWS, Azure, Google Cloud Run, Vercel, GitHub Actions, Jenkins, GitLab CI, SonarQube, Ansible"),
        ],
        "h_exp": "Experiência",
        "client": "Cliente",
        "exp": [
            ("Especialista em Desenvolvimento de Software (Full-Stack)", "Capgemini", None, "Mai 2026 – Atual", [
                "Liderança técnica na migração de sistemas corporativos legados para versões atuais de Angular e Java.",
                "Arquiteturas com microsserviços, Micro Front-Ends e BFF, com camadas de API seguras.",
                "Desenvolvimento e integração de APIs e middlewares de segurança para dados sensíveis.",
            ]),
            ("Desenvolvedor de sites, sistemas e jogos", "Freelancer", None, "Out 2026 – Atual", [
                "Sites e cardápios digitais sob medida para negócios locais. O primeiro cliente, um foodtruck de Avaré, recebe os pedidos pelo WhatsApp e assina o serviço mensalmente.",
                "Auditoria de segurança, escalabilidade e arquitetura da aplicação de um cliente, com documentação e plano de melhorias.",
                "App para a Loja de Aplicativos da Nuvemshop que controla meios de pagamento e parcelas no checkout (em desenvolvimento).",
            ]),
            ("Desenvolvedor Full-Stack Sênior", "CWI Software", "Banco Votorantim", "Ago 2025 – Abr 2026", [
                "Criação de um Design System corporativo para unificar a UI/UX dos produtos digitais do banco.",
                "Evolução de versões de aplicações Angular complexas e integração de ponta a ponta.",
                "Integração de front-ends Angular com camadas de BFF para melhorar performance e consumo de dados.",
            ]),
            ("Desenvolvedor Front-End Principal / Sênior", "Nexmuv Tecnologia", "Valid", "Jan 2023 – Ago 2025", [
                "Desenvolvedor front-end principal de um sistema central, com impacto financeiro e operacional direto.",
                "Coordenei e executei a migração de uma aplicação enterprise do Angular 13 para o 16.",
                "Aumentei a cobertura de testes com Jasmine, Karma e Cypress e estruturei CI/CD no Jenkins com análise no SonarQube.",
            ]),
            ("Engenheiro de Software Sênior", "SCOND", None, "Ago 2022 – Jan 2023", [
                "Front-ends com Micro Front-Ends e SPA em Angular e Angular Material, seguindo SOLID e Clean Code.",
                "APIs e microsserviços em Java com Spring Boot.",
                "Testes unitários no front-end e no back-end com Karma, Jasmine, JUnit e Mockito, sobre PostgreSQL.",
            ]),
            ("Desenvolvedor de Software Pleno", "Santander", None, "Dez 2021 – Jul 2022", [
                "Aplicações web para o setor financeiro com Angular, Bootstrap e componentes próprios.",
                "APIs corporativas em Node.js (Express).",
                "Motores parametrizáveis para automação de fluxos internos, com Oracle, SQL Server, PostgreSQL e MongoDB.",
            ]),
            ("Desenvolvedor de Software Júnior", "Santander Tecnologia", None, "Dez 2020 – Dez 2021", [
                "Módulos e integrações com Micro Front-Ends e SPAs, em times ágeis.",
                "Lógica de back-end com Java (Spring Boot) e Node.js, com testes unitários e esteiras no Jenkins.",
            ]),
            ("Analista de Suporte Júnior & Trainee", "HS Prevent Ltda", None, "Fev 2019 – Nov 2020", [
                "Suporte N1 a N3 em infraestrutura física e em nuvem (servidores Linux e Windows).",
                "Automação de processos internos de TI e integrações via API REST.",
            ]),
        ],
        "h_proj": "Projetos em destaque",
        "projects": [
            ("As Donas do Pedaço — cardápio digital", "Cliente · no ar", "donas-do-pedaco.vercel.app",
             "Página de pedidos para um foodtruck, feita para o celular: o cliente monta o pedido e ele chega no WhatsApp da loja com itens, endereço e total, sem comissão de aplicativo."),
            ("Hexágono — treino de xadrez com IA", "Código privado", None,
             "Acha os erros do jogador com o Stockfish, diagnostica com o Gemini e um RAG sobre livros de xadrez e aplica treino com repetição espaçada. Python, FastAPI, pgvector, Angular, Supabase, Cloud Run."),
            ("Rumo ao Trono — jogo narrativo de xadrez", "Código aberto", "hirano28.github.io/rumo-ao-trono",
             "Jogo no navegador em que os adversários erram como humanos graças à rede neural Maia (ONNX) rodando no cliente. TypeScript, Phaser, Stockfish (WASM), Vitest."),
            ("Parcela Certa — app para Nuvemshop", "Em desenvolvimento", None,
             "O lojista define quais meios de pagamento e parcelas aparecem no checkout. Instalação por OAuth, webhooks de LGPD com assinatura HMAC, script de checkout com NubeSDK, Vercel."),
            ("Core Design System", "Código aberto", "github.com/hirano28/core-design-system",
             "Biblioteca Angular 22 com 17 componentes acessíveis, tokens de tema, modo escuro e Storybook; é a base do meu portfólio."),
        ],
        "h_lang": "Idiomas",
        "langs": [("Português", "Nativo"), ("Inglês", "Fluente"), ("Espanhol", "Básico")],
        "h_edu": "Formação",
        "edu": [
            ("Especialização em andamento", "Desenvolvimento de Software focado em Front-End Avançado (Angular)"),
            ("Cursos complementares", "Agile-Scrum · Cultura DevOps · Docker & Docker Compose · Ansible · Lógica Avançada"),
        ],
    },
}

CSS = """
@page { size: A4; margin: 14mm 15mm 14mm 15mm; }
* { box-sizing: border-box; }
body { font-family: 'Inter', sans-serif; font-size: 10pt; line-height: 1.42; color: #1f2937; margin: 0; }
a { color: inherit; text-decoration: none; }
header { border-bottom: 2px solid #1f6feb; padding-bottom: 8pt; margin-bottom: 9pt; }
h1 { font-size: 21pt; margin: 0; letter-spacing: -0.01em; color: #111827; }
.role { font-size: 11.5pt; font-weight: 600; color: #1f6feb; margin-top: 1pt; }
.role span { color: #5b6675; font-weight: 500; }
.contact { margin-top: 5pt; font-size: 9pt; color: #374151; display: flex; flex-wrap: wrap; gap: 2pt 10pt; }
.contact a { color: #1a5fd0; }
h2 { font-size: 10pt; text-transform: uppercase; letter-spacing: 0.08em; color: #1f6feb; margin: 11pt 0 5pt; break-after: avoid; }
p { margin: 0; }
.skills { display: grid; grid-template-columns: 33mm 1fr; gap: 2.5pt 8pt; }
.skills dt { font-weight: 700; }
.skills dd { margin: 0; }
.job { margin-bottom: 7pt; break-inside: avoid; }
.job-top { display: flex; justify-content: space-between; align-items: baseline; gap: 8pt; }
.job-role { font-weight: 700; font-size: 10.5pt; color: #111827; }
.job-period { font-size: 9pt; font-weight: 600; color: #1a5fd0; white-space: nowrap; }
.job-company { font-weight: 600; color: #5b6675; font-size: 9.5pt; }
ul { margin: 2pt 0 0; padding-left: 12pt; }
li { margin: 1pt 0; }
.proj { margin-bottom: 5pt; break-inside: avoid; }
.proj-name { font-weight: 700; color: #111827; }
.proj-meta { font-size: 8.5pt; color: #5b6675; font-weight: 600; }
.proj-meta a { color: #1a5fd0; }
.two { display: grid; grid-template-columns: 1fr 1.6fr; gap: 12pt; }
.langs div, .edu div { margin-bottom: 2pt; }
.muted { color: #5b6675; }
"""


def esc(s):
    return html.escape(s)


def build(lang):
    d = CV[lang]
    contact = " ".join(f'<a href="{esc(h)}">{esc(t)}</a>' for t, h in CONTACT)
    skills = "".join(f"<dt>{esc(k)}</dt><dd>{esc(v)}</dd>" for k, v in d["skills"])
    jobs = []
    for role, company, client, period, bullets in d["exp"]:
        comp = esc(company) + (f" · {esc(d['client'])}: {esc(client)}" if client else "")
        lis = "".join(f"<li>{esc(b)}</li>" for b in bullets)
        jobs.append(f'<div class="job"><div class="job-top"><span class="job-role">{esc(role)}</span>'
                    f'<span class="job-period">{esc(period)}</span></div>'
                    f'<div class="job-company">{comp}</div><ul>{lis}</ul></div>')
    projs = []
    for name, tag, link, desc in d["projects"]:
        meta = esc(tag) + (f' · <a href="https://{esc(link)}">{esc(link)}</a>' if link else "")
        projs.append(f'<div class="proj"><span class="proj-name">{esc(name)}</span> '
                     f'<span class="proj-meta">({meta})</span><p>{esc(desc)}</p></div>')
    langs = "".join(f"<div><strong>{esc(a)}</strong> <span class='muted'>· {esc(b)}</span></div>" for a, b in d["langs"])
    edu = "".join(f"<div><strong>{esc(a)}:</strong> {esc(b)}</div>" for a, b in d["edu"])
    return f"""<!doctype html><html lang="{d['lang']}"><head><meta charset="utf-8">
<title>Edson Henrique Hirano — {esc(d['title'])}</title><style>{CSS}</style></head><body>
<header><h1>Edson Henrique Hirano</h1>
<div class="role">{esc(d['title'])} <span>· {esc(d['subtitle'])}</span></div>
<div class="contact"><span>{esc(d['location'])}</span> {contact}</div></header>
<h2>{esc(d['h_summary'])}</h2><p>{esc(d['summary'])}</p>
<h2>{esc(d['h_skills'])}</h2><dl class="skills">{skills}</dl>
<h2>{esc(d['h_exp'])}</h2>{''.join(jobs)}
<h2>{esc(d['h_proj'])}</h2>{''.join(projs)}
<div class="two"><div class="langs"><h2>{esc(d['h_lang'])}</h2>{langs}</div>
<div class="edu"><h2>{esc(d['h_edu'])}</h2>{edu}</div></div>
</body></html>"""


with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page()
    for lang, name in [("en", "edson-hirano-cv.pdf"), ("pt", "edson-hirano-cv-pt.pdf")]:
        doc = build(lang)
        pg.set_content(doc, wait_until="load")
        pg.pdf(path=f"{OUT}/{name}", format="A4", print_background=True, prefer_css_page_size=True)
        print("ok", name)
    b.close()
