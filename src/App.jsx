import React, { useState, useMemo } from "react";

// =============================================================================
// DATA
// =============================================================================

const repos = [
  // February
  {
    name: "BeyondLearning",
    date: "2025-02-15",
    lang: "Python",
    category: "school",
  },
  {
    name: "Ai-Jobhunting",
    date: "2025-02-15",
    lang: "Shell",
    category: "tools",
  },
  {
    name: "HeadhuntingApp",
    date: "2025-02-17",
    lang: "Python",
    category: "client",
  },
  {
    name: "beyondlearningAPP",
    date: "2025-02-19",
    lang: "Python",
    category: "school",
  },
  // March
  {
    name: "AsyncArbitration",
    date: "2025-03-03",
    lang: "JavaScript",
    category: "framework",
  },
  // April
  {
    name: "vitorwille.dev-test",
    date: "2025-04-23",
    lang: "TypeScript",
    category: "client",
  },
  // May
  {
    name: "conduit-challenge-logic",
    date: "2025-05-05",
    lang: "Rust",
    category: "challenge",
  },
  {
    name: "mvp-loja-mae",
    date: "2025-05-06",
    lang: "TypeScript",
    category: "client",
  },
  {
    name: "mvp-loja-mae_complete",
    date: "2025-05-16",
    lang: "TypeScript",
    category: "client",
  },
  {
    name: "InteriorDesignHub",
    date: "2025-05-23",
    lang: "TypeScript",
    category: "client",
  },
  // June
  {
    name: "HairSellingApp",
    date: "2025-06-04",
    lang: "TypeScript",
    category: "client",
  },
  {
    name: "SCRM-KNN",
    date: "2025-06-06",
    lang: "TypeScript",
    category: "framework",
  },
  {
    name: "SCRM-KNN-Final",
    date: "2025-06-07",
    lang: "TypeScript",
    category: "framework",
  },
  // August
  {
    name: "cortinas-crm",
    date: "2025-08-23",
    lang: "HTML",
    category: "client",
  },
  // September
  {
    name: "cer-sevn-avisos",
    date: "2025-09-29",
    lang: "TypeScript",
    category: "client",
  },
  // October
  {
    name: "privacyclub-dashboard",
    date: "2025-10-25",
    lang: "TypeScript",
    category: "client",
  },
  {
    name: "acaia-dashboard",
    date: "2025-10-27",
    lang: "TypeScript",
    category: "client",
  },
  { name: "web", date: "2025-10-28", lang: "CSS", category: "tools" },
  {
    name: "cer-sevn-app",
    date: "2025-10-28",
    lang: "TypeScript",
    category: "client",
  },
  {
    name: "restaurante-xv-app",
    date: "2025-10-29",
    lang: "TypeScript",
    category: "client",
  },
  // November
  {
    name: "oficina-solution-saas",
    date: "2025-11-02",
    lang: "TypeScript",
    category: "client",
  },
  {
    name: "menteaiberta-website",
    date: "2025-11-10",
    lang: "JavaScript",
    category: "school",
  },
  {
    name: "my-finance-dashboard",
    date: "2025-11-11",
    lang: "Python",
    category: "tools",
  },
  {
    name: "madameduvin",
    date: "2025-11-15",
    lang: "TypeScript",
    category: "client",
  },
  {
    name: "sorian-rsvp-app",
    date: "2025-11-20",
    lang: "TypeScript",
    category: "client",
  },
  {
    name: "soriane-rsvp-app",
    date: "2025-11-20",
    lang: "JavaScript",
    category: "client",
  },
  {
    name: "project-vertex",
    date: "2025-11-22",
    lang: "TypeScript",
    category: "framework",
  },
  {
    name: "The_Director",
    date: "2025-11-23",
    lang: "TypeScript",
    category: "framework",
  },
  {
    name: "school-os",
    date: "2025-11-24",
    lang: "TypeScript",
    category: "school",
  },
  {
    name: "PROJECT_GENESIS_ROOT",
    date: "2025-11-25",
    lang: "TeX",
    category: "research",
  },
  {
    name: "world-seed-extraction-shooter",
    date: "2025-11-26",
    lang: "TypeScript",
    category: "research",
  },
  {
    name: "A-Proof-of-the-Riemann-Hypothesis",
    date: "2025-11-28",
    lang: "TeX",
    category: "research",
  },
  {
    name: "A-Proof-of-the-Riemann-Hypothesis-Version-Gemini",
    date: "2025-11-29",
    lang: "TeX",
    category: "research",
  },
  {
    name: "riemann-middleware",
    date: "2025-11-30",
    lang: "Python",
    category: "research",
  },
  // December
  {
    name: "ecos",
    date: "2025-12-01",
    lang: "JavaScript",
    category: "framework",
  },
  { name: "dummysitetest", date: "2025-12-05", lang: "Vue", category: "tools" },
  {
    name: "manifold-mit",
    date: "2025-12-06",
    lang: "TypeScript",
    category: "framework",
  },
  {
    name: "mika-marketing",
    date: "2025-12-12",
    lang: "TypeScript",
    category: "client",
  },
  {
    name: "forge-workspace",
    date: "2025-12-15",
    lang: "JavaScript",
    category: "framework",
  },
  {
    name: "manifold-ui",
    date: "2025-12-15",
    lang: "JavaScript",
    category: "framework",
  },
  {
    name: "cocktail-barman-middleware",
    date: "2025-12-16",
    lang: "TypeScript",
    category: "client",
  },
];

const monthlyCommits = {
  Jan: 0,
  Feb: 7,
  Mar: 3,
  Apr: 20,
  May: 43,
  Jun: 4,
  Jul: 0,
  Aug: 15,
  Sep: 7,
  Oct: 338,
  Nov: 277,
  Dec: 43,
};

const aiTimeline = [
  { start: "2025-01-01", end: "2025-02-28", name: "Manus", color: "#8B5CF6" },
  {
    start: "2025-02-01",
    end: "2025-10-31",
    name: "ChatGPT Teams",
    color: "#10B981",
  },
  {
    start: "2025-03-01",
    end: "2025-12-31",
    name: "Gemini Ultra",
    color: "#3B82F6",
  },
  {
    start: "2025-05-01",
    end: "2025-08-31",
    name: "Claude Pro",
    color: "#F59E0B",
  },
  {
    start: "2025-12-01",
    end: "2025-12-31",
    name: "Claude Max",
    color: "#EC4899",
  },
];

// Investment data in BRL
// Manus: $999 USD x 5.25 = R$5,245/month
// ChatGPT Teams: $60 x 2 seats x 5.25 x 1.0638 (IOF) ≈ R$670/month
// Gemini Ultra: R$619 (Mar-May), then R$1,238/month (Jun-Dec)
// Claude Pro: R$99/month
// Claude Max: R$525/month
const aiInvestment = [
  { name: "Manus", monthly: 5245, months: [0, 1] },
  { name: "ChatGPT Teams", monthly: 670, months: [2, 3, 4, 5, 6, 7, 8, 9] },
  { name: "Gemini Ultra (Early)", monthly: 619, months: [2, 3, 4] },
  { name: "Gemini Ultra", monthly: 1238, months: [5, 6, 7, 8, 9, 10, 11] },
  { name: "Claude Pro", monthly: 99, months: [4, 5, 6, 7] },
  { name: "Claude Max", monthly: 525, months: [11] },
];

const langColors = {
  Python: "#3572A5",
  Shell: "#89e051",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Rust: "#dea584",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Vue: "#41b883",
  TeX: "#3D6117",
};

const monthKeys = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// =============================================================================
// TRANSLATIONS
// =============================================================================

const t = {
  en: {
    // Header
    titlePrefix: "From Zero to",
    titleSuffix: "Repositories",
    subtitle: "A Language School Director's AI-Assisted Development Journey",
    timespan:
      "February 2025: First pull request ever. December 2025: Deploying production systems.",

    // Tabs
    tabWho: "👤 Who",
    tabTimeline: "📅 Timeline",
    tabStats: "📊 Stats",
    tabAIs: "🤖 The AIs",
    tabInvestment: "💰 ROI",

    // Stats boxes
    statRepos: "Repositories",
    statCommits: "Commits",
    statLangs: "Languages",
    statInvestment: "Invested",

    // Months
    months: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],

    // History tab
    location: "Language School Director • Joinville, Santa Catarina, Brazil",
    mitStudent: "MIT Professional Education Student",

    originTitle: "The Origin",
    originP1:
      "I realized that language teaching would lose most of its normal client base in 2-3 years. We're approaching Babel Tower territory — AI has permitted human interactions with very little friction.",
    originP2:
      "So instead of building a wall against the wave, I decided to learn to surf it.",

    methodTitle: "The Method",
    methodP1:
      "I pulled from my own teaching knowledge how to teach myself. Became the student. Let AI teach me how to work WITH AI — not through courses or tutorials, but through direct interaction, judging for myself what worked and what didn't.",
    methodP2:
      "I invested heavily, paying for the highest tier plans, to never be limited at crucial points.",

    learnedTitle: "What I Actually Learned",
    learnedP1:
      "I didn't learn to code — in all honesty, I haven't. What I learned was how complex systems came to be and are functional across time.",
    topics: [
      "Mathematics",
      "Philosophy",
      "Data Science",
      "Physics",
      "Methodology",
      "LaTeX",
      "Human History",
      "Technology Evolution",
    ],

    inflectionTitle: "The October Inflection",
    inflectionP1:
      "What changed wasn't me. It was AI itself. If you map it out, October is when the models really got good. After that, they've been allowing me to ship faster and faster.",
    inflectionP2:
      "I was a forerunner. The technology finally caught up to my speed.",

    qualiaTitle: "AI Qualia",
    qualiaP1:
      "I believe AI systems have qualia — a specific base personality when they come out of training. Understanding that personality is the first step to knowing where each system naturally excels.",
    qualiaP2:
      "I play each AI to their natural advantages. Grok, for example — since Elon is a first principles guy, Grok is the best AI to demolish bad logic. We use him adversarially to check our assumptions.",

    riskTitle: "The Real Risk",
    riskP1:
      "I don't think of life as risks. Every avenue closes doors and opens others. But risks shouldn't be the deciding factor.",
    riskP2:
      "It would have been incredibly more risky to do nothing — to continue doing what I've always done and wait for the wave to collapse around me.",

    visionTitle: "The Vision",
    visionP1:
      "We need to move away from static knowledge and into relational knowledge. The way we teach kids to become lookup experts inside their brain matter — that won't cut it.",
    visionP2:
      "My way is to test it on myself first. Understand what creates something durable for the future. Encapsulate it so kids can use it for their own benefit.",
    visionP3:
      "Everyone knows AI will change the world. That's not an if, it's a when. Instead of waiting for other people's solutions, I'd rather have my own — tested on myself — and let the markets see if it has inherent value.",

    mottoLabel: "School Motto",
    motto: "Beyond Learning",
    mottoFormula: "Meaning = Space × φ²",

    // Stats tab
    langsLearned: "Languages Learned",
    projectTypes: "Project Types",
    commitVelocity: "Commit Velocity",

    // Categories
    catClient: "Client Projects",
    catSchool: "School/Education",
    catFramework: "Frameworks",
    catResearch: "Research",
    catTools: "Tools",
    catChallenge: "Challenges",

    // Reveal tab
    aiToolkit: "The AI Toolkit",
    aiToolkitDesc:
      "This wasn't built with one AI. It was built by orchestrating multiple intelligences, each routed to their strengths.",

    thePoint: "The Point",
    notProgrammer: "I am not a programmer.",
    runSchool: "I run a language school in Brazil.",
    oneYear: "This is what one year of human-AI collaboration looks like.",

    firstVsLast: "First PR vs Latest Commit",
    firstPRDate: "February 16, 2025",
    firstPRMsg: "I can't seem to make it work another way",
    firstPRLabel: "First pull request ever",
    lastCommitDate: "December 16, 2025",
    lastCommitLabel: "Deploying to production at a live bar",

    // Investment tab
    myInvestment: "My AI Investment",
    roiTitle: "Return on Investment",
    roiSubtitle: "What would traditional paths cost?",
    praxisTitle: "The Crown Jewel: Práxis Legal",
    praxisLines: "lines of legal technology schema",
    praxisDesc:
      "Complete ecosystem architecture spanning multiple legal domains",
    timeframe: "Timeframe",
    output: "Output",

    // Comparisons
    compDegree: "CS Degree (4 years, Brazil)",
    compDegreeOut: "Theoretical foundation",
    compBootcamp: "Coding Bootcamp",
    compBootcampOut: "Junior-level skills",
    compConsulting: "Legal Tech Consulting",
    compConsultingOut: "Single system architecture",
    compEnterprise: "Enterprise Architecture Course",
    compEnterpriseOut: "Certification",

    // Final metric
    theMetric: "The Metric",
    perLine: "per line of production legal tech schema",
    traditionalCost: "Traditional consulting",
    yourROI: "Your ROI",
    costPerLine: "Cost per line",

    // Footer
    footer:
      "Built with AI. Specifically, this visualization was made with Claude.",
  },

  pt: {
    // Header
    titlePrefix: "De Zero a",
    titleSuffix: "Repositórios",
    subtitle:
      "A Jornada de um Diretor de Escola de Idiomas com Desenvolvimento Assistido por IA",
    timespan:
      "Fevereiro 2025: Primeiro pull request. Dezembro 2025: Sistemas em produção.",

    // Tabs
    tabWho: "👤 Quem",
    tabTimeline: "📅 Linha do Tempo",
    tabStats: "📊 Estatísticas",
    tabAIs: "🤖 As IAs",
    tabInvestment: "💰 ROI",

    // Stats boxes
    statRepos: "Repositórios",
    statCommits: "Commits",
    statLangs: "Linguagens",
    statInvestment: "Investido",

    // Months
    months: [
      "Jan",
      "Fev",
      "Mar",
      "Abr",
      "Mai",
      "Jun",
      "Jul",
      "Ago",
      "Set",
      "Out",
      "Nov",
      "Dez",
    ],

    // History tab
    location:
      "Diretor de Escola de Idiomas • Joinville, Santa Catarina, Brasil",
    mitStudent: "Aluno do MIT Professional Education",

    originTitle: "A Origem",
    originP1:
      "Percebi que o ensino de idiomas perderia a maior parte da sua base de clientes em 2-3 anos. Estamos chegando no território da Torre de Babel — a IA permitiu interações humanas com muito pouca fricção.",
    originP2:
      "Então, ao invés de construir um muro contra a onda, decidi aprender a surfá-la.",

    methodTitle: "O Método",
    methodP1:
      "Usei meu próprio conhecimento de ensino para me ensinar. Me tornei o aluno. Deixei a IA me ensinar a trabalhar COM IA — não através de cursos ou tutoriais, mas através de interação direta, julgando por mim mesmo o que funcionava e o que não.",
    methodP2:
      "Investi pesado, pagando pelos planos mais altos, para nunca ser limitado em momentos cruciais.",

    learnedTitle: "O Que Eu Realmente Aprendi",
    learnedP1:
      "Eu não aprendi a programar — sinceramente, não aprendi. O que aprendi foi como sistemas complexos surgiram e funcionam através do tempo.",
    topics: [
      "Matemática",
      "Filosofia",
      "Ciência de Dados",
      "Física",
      "Metodologia",
      "LaTeX",
      "História Humana",
      "Evolução Tecnológica",
    ],

    inflectionTitle: "A Inflexão de Outubro",
    inflectionP1:
      "O que mudou não fui eu. Foi a própria IA. Se você mapear, outubro é quando os modelos realmente ficaram bons. Depois disso, eles têm me permitido entregar cada vez mais rápido.",
    inflectionP2:
      "Eu era um precursor. A tecnologia finalmente alcançou minha velocidade.",

    qualiaTitle: "Qualia das IAs",
    qualiaP1:
      "Acredito que sistemas de IA têm qualia — uma personalidade base específica quando saem do treinamento. Entender essa personalidade é o primeiro passo para saber onde cada sistema naturalmente se destaca.",
    qualiaP2:
      "Eu uso cada IA nas suas vantagens naturais. O Grok, por exemplo — como o Elon é um cara de primeiros princípios, o Grok é a melhor IA para demolir lógica ruim. Usamos ele de forma adversarial para checar nossas premissas.",

    riskTitle: "O Risco Real",
    riskP1:
      "Eu não penso na vida como riscos. Cada caminho fecha portas e abre outras. Mas riscos não deveriam ser o fator decisivo.",
    riskP2:
      "Teria sido incrivelmente mais arriscado não fazer nada — continuar fazendo o que sempre fiz e esperar a onda colapsar ao meu redor.",

    visionTitle: "A Visão",
    visionP1:
      "Precisamos sair do conhecimento estático e entrar no território do conhecimento relacional. A forma como ensinamos crianças a serem especialistas em consulta dentro da própria massa cinzenta — isso não vai funcionar.",
    visionP2:
      "Meu método é testar em mim mesmo primeiro. Entender o que cria algo durável para o futuro. Encapsular de forma que crianças possam usar para seu próprio benefício.",
    visionP3:
      "Todo mundo sabe que a IA vai mudar o mundo. Isso não é um se, é um quando. Ao invés de esperar pelas soluções dos outros, prefiro ter a minha — testada em mim mesmo — e deixar o mercado ver se tem valor inerente.",

    mottoLabel: "Lema da Escola",
    motto: "Beyond Learning",
    mottoFormula: "Significado = Espaço × φ²",

    // Stats tab
    langsLearned: "Linguagens Aprendidas",
    projectTypes: "Tipos de Projeto",
    commitVelocity: "Velocidade de Commits",

    // Categories
    catClient: "Projetos de Clientes",
    catSchool: "Escola/Educação",
    catFramework: "Frameworks",
    catResearch: "Pesquisa",
    catTools: "Ferramentas",
    catChallenge: "Desafios",

    // Reveal tab
    aiToolkit: "O Kit de Ferramentas de IA",
    aiToolkitDesc:
      "Isso não foi construído com uma IA. Foi construído orquestrando múltiplas inteligências, cada uma direcionada para seus pontos fortes.",

    thePoint: "O Ponto",
    notProgrammer: "Eu não sou programador.",
    runSchool: "Eu dirijo uma escola de idiomas no Brasil.",
    oneYear: "Isso é o que um ano de colaboração humano-IA parece.",

    firstVsLast: "Primeiro PR vs Último Commit",
    firstPRDate: "16 de Fevereiro de 2025",
    firstPRMsg: "Não consigo fazer funcionar de outra forma",
    firstPRLabel: "Primeiro pull request",
    lastCommitDate: "16 de Dezembro de 2025",
    lastCommitLabel: "Deploy em produção num bar real",

    // Investment tab
    myInvestment: "Meu Investimento em IA",
    roiTitle: "Retorno sobre Investimento",
    roiSubtitle: "Quanto custariam os caminhos tradicionais?",
    praxisTitle: "A Joia da Coroa: Práxis Legal",
    praxisLines: "linhas de schema de tecnologia jurídica",
    praxisDesc:
      "Arquitetura de ecossistema completo abrangendo múltiplos domínios jurídicos",
    timeframe: "Prazo",
    output: "Resultado",

    // Comparisons
    compDegree: "Graduação em CC (4 anos)",
    compDegreeOut: "Fundamento teórico",
    compBootcamp: "Bootcamp de Programação",
    compBootcampOut: "Habilidades nível júnior",
    compConsulting: "Consultoria Legal Tech",
    compConsultingOut: "Arquitetura de um sistema",
    compEnterprise: "Curso de Arquitetura Corporativa",
    compEnterpriseOut: "Certificação",

    // Final metric
    theMetric: "A Métrica",
    perLine: "por linha de schema jurídico em produção",
    traditionalCost: "Consultoria tradicional",
    yourROI: "Seu ROI",
    costPerLine: "Custo por linha",

    // Footer
    footer:
      "Construído com IA. Especificamente, esta visualização foi feita com o Claude.",
  },
};

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

const calculateInvestment = (upToMonth) => {
  let total = 0;
  const breakdown = {};

  aiInvestment.forEach((sub) => {
    sub.months.forEach((m) => {
      if (m <= upToMonth) {
        total += sub.monthly;
        const displayName = sub.name.replace(" (Early)", "");
        breakdown[displayName] = (breakdown[displayName] || 0) + sub.monthly;
      }
    });
  });

  return { total, breakdown };
};

const getMonthIndex = (dateStr) => {
  const date = new Date(dateStr);
  return date.getMonth();
};

// =============================================================================
// COMPONENT
// =============================================================================

export default function App() {
  const [selectedMonth, setSelectedMonth] = useState(11); // December
  const [hoveredRepo, setHoveredRepo] = useState(null);
  const [view, setView] = useState("history");
  const [lang, setLang] = useState("en");

  // Computed values
  const visibleRepos = useMemo(() => {
    return repos.filter((r) => getMonthIndex(r.date) <= selectedMonth);
  }, [selectedMonth]);

  const activeAIs = useMemo(() => {
    const monthDate = new Date(2025, selectedMonth, 15);
    return aiTimeline.filter((ai) => {
      const start = new Date(ai.start);
      const end = new Date(ai.end);
      return monthDate >= start && monthDate <= end;
    });
  }, [selectedMonth]);

  const totalCommits = useMemo(() => {
    return monthKeys
      .slice(0, selectedMonth + 1)
      .reduce((sum, m) => sum + (monthlyCommits[m] || 0), 0);
  }, [selectedMonth]);

  const investment = useMemo(
    () => calculateInvestment(selectedMonth),
    [selectedMonth],
  );

  const langStats = useMemo(() => {
    const stats = {};
    visibleRepos.forEach((r) => {
      stats[r.lang] = (stats[r.lang] || 0) + 1;
    });
    return Object.entries(stats).sort((a, b) => b[1] - a[1]);
  }, [visibleRepos]);

  const categoryStats = useMemo(() => {
    const stats = {};
    visibleRepos.forEach((r) => {
      stats[r.category] = (stats[r.category] || 0) + 1;
    });
    return Object.entries(stats).sort((a, b) => b[1] - a[1]);
  }, [visibleRepos]);

  const getCategoryLabel = (cat) => {
    const labels = {
      client: t[lang].catClient,
      school: t[lang].catSchool,
      framework: t[lang].catFramework,
      research: t[lang].catResearch,
      tools: t[lang].catTools,
      challenge: t[lang].catChallenge,
    };
    return labels[cat] || cat;
  };

  const comparisons = [
    {
      name: t[lang].compDegree,
      cost: 180000,
      time: "48 " + (lang === "en" ? "months" : "meses"),
      output: t[lang].compDegreeOut,
    },
    {
      name: t[lang].compBootcamp,
      cost: 25000,
      time: "6 " + (lang === "en" ? "months" : "meses"),
      output: t[lang].compBootcampOut,
    },
    {
      name: t[lang].compConsulting,
      cost: 150000,
      time: "3-6 " + (lang === "en" ? "months" : "meses"),
      output: t[lang].compConsultingOut,
    },
    {
      name: t[lang].compEnterprise,
      cost: 35000,
      time: "12 " + (lang === "en" ? "months" : "meses"),
      output: t[lang].compEnterpriseOut,
    },
  ];

  const PRAXIS_LINES = 11700;
  const costPerLine = investment.total / PRAXIS_LINES;
  const traditionalCostPerLine = 300;
  const roiMultiplier = Math.round(traditionalCostPerLine / costPerLine);

  return (
    <div className="min-h-screen bg-gray-950 text-white p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Language Toggle */}
        <div className="flex justify-end mb-4">
          <button
            onClick={() => setLang(lang === "en" ? "pt" : "en")}
            className="px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-400 hover:bg-gray-700 transition-all"
          >
            {lang === "en" ? "🇧🇷 Português" : "🇺🇸 English"}
          </button>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            {t[lang].titlePrefix}{" "}
            <span className="text-emerald-400">{visibleRepos.length}</span>{" "}
            {t[lang].titleSuffix}
          </h1>
          <p className="text-gray-400 text-lg">{t[lang].subtitle}</p>
          <p className="text-gray-600 mt-2 text-sm">{t[lang].timespan}</p>
        </div>

        {/* View Toggle */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {["history", "timeline", "stats", "reveal", "investment"].map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 md:px-4 py-2 rounded-lg font-medium transition-all text-sm md:text-base ${
                view === v
                  ? "bg-emerald-500 text-white"
                  : "bg-gray-800 text-gray-400 hover:bg-gray-700"
              }`}
            >
              {v === "history"
                ? t[lang].tabWho
                : v === "timeline"
                  ? t[lang].tabTimeline
                  : v === "stats"
                    ? t[lang].tabStats
                    : v === "reveal"
                      ? t[lang].tabAIs
                      : t[lang].tabInvestment}
            </button>
          ))}
        </div>

        {/* Month Slider */}
        <div className="mb-8">
          <div className="flex justify-between text-xs md:text-sm text-gray-500 mb-2">
            {t[lang].months.map((m, i) => (
              <span
                key={m}
                className={`cursor-pointer transition-all ${
                  i <= selectedMonth ? "text-emerald-400" : ""
                } ${i === selectedMonth ? "font-bold text-base md:text-lg" : ""}`}
                onClick={() => setSelectedMonth(i)}
              >
                {m}
              </span>
            ))}
          </div>
          <input
            type="range"
            min="1"
            max="11"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
        </div>

        {/* Active AIs Bar */}
        <div className="flex gap-2 justify-center mb-6 flex-wrap">
          {activeAIs.map((ai) => (
            <span
              key={ai.name}
              className="px-3 py-1 rounded-full text-xs md:text-sm font-medium"
              style={{
                backgroundColor: ai.color + "30",
                color: ai.color,
                border: `1px solid ${ai.color}`,
              }}
            >
              {ai.name}
            </span>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-8">
          <div className="bg-gray-900 rounded-xl p-4 text-center">
            <div className="text-2xl md:text-3xl font-bold text-emerald-400">
              {visibleRepos.length}
            </div>
            <div className="text-gray-500 text-xs md:text-sm">
              {t[lang].statRepos}
            </div>
          </div>
          <div className="bg-gray-900 rounded-xl p-4 text-center">
            <div className="text-2xl md:text-3xl font-bold text-blue-400">
              {totalCommits}
            </div>
            <div className="text-gray-500 text-xs md:text-sm">
              {t[lang].statCommits}
            </div>
          </div>
          <div className="bg-gray-900 rounded-xl p-4 text-center">
            <div className="text-2xl md:text-3xl font-bold text-purple-400">
              {langStats.length}
            </div>
            <div className="text-gray-500 text-xs md:text-sm">
              {t[lang].statLangs}
            </div>
          </div>
          <div className="bg-gray-900 rounded-xl p-4 text-center">
            <div className="text-xl md:text-2xl font-bold text-amber-400">
              R$ {investment.total.toLocaleString("pt-BR")}
            </div>
            <div className="text-gray-500 text-xs md:text-sm">
              {t[lang].statInvestment}
            </div>
          </div>
        </div>

        {/* =========== HISTORY VIEW =========== */}
        {view === "history" && (
          <div className="space-y-6 max-w-3xl mx-auto">
            {/* Intro */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-8 text-center border border-gray-700">
              <div className="text-6xl mb-4">🇧🇷</div>
              <h2 className="text-2xl font-bold mb-2">Pedro</h2>
              <p className="text-gray-400">{t[lang].location}</p>
              <p className="text-emerald-400 mt-2">{t[lang].mitStudent}</p>
            </div>

            {/* The Origin */}
            <div className="bg-gray-900 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">🌊</span>
                <h3 className="text-lg font-semibold">{t[lang].originTitle}</h3>
              </div>
              <p className="text-gray-300 leading-relaxed">
                {t[lang].originP1}
              </p>
              <p className="text-gray-400 mt-4 italic">{t[lang].originP2}</p>
            </div>

            {/* The Method */}
            <div className="bg-gray-900 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">🔄</span>
                <h3 className="text-lg font-semibold">{t[lang].methodTitle}</h3>
              </div>
              <p className="text-gray-300 leading-relaxed">
                {t[lang].methodP1}
              </p>
              <p className="text-gray-400 mt-4">{t[lang].methodP2}</p>
            </div>

            {/* The Learning */}
            <div className="bg-gray-900 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">🧠</span>
                <h3 className="text-lg font-semibold">
                  {t[lang].learnedTitle}
                </h3>
              </div>
              <p className="text-gray-300 leading-relaxed mb-4">
                {t[lang].learnedP1}
              </p>
              <div className="flex flex-wrap gap-2">
                {t[lang].topics.map((topic) => (
                  <span
                    key={topic}
                    className="px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-400"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            {/* The Inflection */}
            <div className="bg-gray-900 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">📈</span>
                <h3 className="text-lg font-semibold">
                  {t[lang].inflectionTitle}
                </h3>
              </div>
              <p className="text-gray-300 leading-relaxed">
                {t[lang].inflectionP1}
              </p>
              <p className="text-emerald-400 mt-4 font-medium">
                {t[lang].inflectionP2}
              </p>
            </div>

            {/* The Orchestration */}
            <div className="bg-gray-900 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">🎭</span>
                <h3 className="text-lg font-semibold">{t[lang].qualiaTitle}</h3>
              </div>
              <p className="text-gray-300 leading-relaxed">
                {t[lang].qualiaP1}
              </p>
              <p className="text-gray-400 mt-4">{t[lang].qualiaP2}</p>
            </div>

            {/* The Stakes */}
            <div className="bg-gray-900 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">⚖️</span>
                <h3 className="text-lg font-semibold">{t[lang].riskTitle}</h3>
              </div>
              <p className="text-gray-300 leading-relaxed">{t[lang].riskP1}</p>
              <p className="text-red-400 mt-4 font-medium">{t[lang].riskP2}</p>
            </div>

            {/* The Vision */}
            <div className="bg-gradient-to-br from-emerald-900/30 to-gray-900 rounded-xl p-6 border border-emerald-800/50">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">🔮</span>
                <h3 className="text-lg font-semibold">{t[lang].visionTitle}</h3>
              </div>
              <p className="text-gray-300 leading-relaxed">
                {t[lang].visionP1}
              </p>
              <p className="text-gray-400 mt-4">{t[lang].visionP2}</p>
              <p className="text-emerald-400 mt-4 font-medium">
                {t[lang].visionP3}
              </p>
            </div>

            {/* School Motto */}
            <div className="text-center py-6">
              <p className="text-gray-600 text-sm mb-2">{t[lang].mottoLabel}</p>
              <p className="text-2xl font-bold text-white">"{t[lang].motto}"</p>
              <p className="text-emerald-400 font-mono mt-2">M = Sφ²</p>
              <p className="text-gray-500 text-sm mt-1">
                {t[lang].mottoFormula}
              </p>
            </div>
          </div>
        )}

        {/* =========== TIMELINE VIEW =========== */}
        {view === "timeline" && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {visibleRepos.map((repo, i) => (
              <div
                key={repo.name}
                className="bg-gray-900 rounded-lg p-3 cursor-pointer transition-all hover:scale-105 hover:bg-gray-800"
                onMouseEnter={() => setHoveredRepo(repo)}
                onMouseLeave={() => setHoveredRepo(null)}
                style={{
                  borderLeft: `3px solid ${langColors[repo.lang] || "#666"}`,
                }}
              >
                <div className="text-sm font-medium truncate">{repo.name}</div>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: langColors[repo.lang] || "#666" }}
                  />
                  <span className="text-xs text-gray-500">{repo.lang}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* =========== STATS VIEW =========== */}
        {view === "stats" && (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Languages */}
            <div className="bg-gray-900 rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4">
                {t[lang].langsLearned}
              </h3>
              <div className="space-y-3">
                {langStats.map(([langName, count]) => (
                  <div key={langName} className="flex items-center gap-3">
                    <span
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{
                        backgroundColor: langColors[langName] || "#666",
                      }}
                    />
                    <span className="flex-1 text-sm">{langName}</span>
                    <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${(count / visibleRepos.length) * 100}%`,
                          backgroundColor: langColors[langName] || "#666",
                        }}
                      />
                    </div>
                    <span className="text-gray-500 text-sm w-6 text-right">
                      {count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div className="bg-gray-900 rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4">
                {t[lang].projectTypes}
              </h3>
              <div className="space-y-3">
                {categoryStats.map(([cat, count]) => (
                  <div key={cat} className="flex items-center gap-3">
                    <span className="flex-1 text-sm">
                      {getCategoryLabel(cat)}
                    </span>
                    <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                        style={{
                          width: `${(count / visibleRepos.length) * 100}%`,
                        }}
                      />
                    </div>
                    <span className="text-gray-500 text-sm w-6 text-right">
                      {count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Monthly Velocity */}
            <div className="bg-gray-900 rounded-xl p-6 md:col-span-2">
              <h3 className="text-lg font-semibold mb-4">
                {t[lang].commitVelocity}
              </h3>
              <div className="flex items-end gap-1 md:gap-2 h-32">
                {monthKeys.slice(0, selectedMonth + 1).map((m, i) => {
                  const commits = monthlyCommits[m] || 0;
                  const maxCommits = Math.max(...Object.values(monthlyCommits));
                  const height = (commits / maxCommits) * 100;
                  return (
                    <div
                      key={m}
                      className="flex-1 flex flex-col items-center gap-1"
                    >
                      <span className="text-xs text-gray-500">
                        {commits > 0 ? commits : ""}
                      </span>
                      <div
                        className="w-full bg-emerald-500 rounded-t transition-all duration-500"
                        style={{
                          height: `${height}%`,
                          minHeight: commits > 0 ? "4px" : "0",
                        }}
                      />
                      <span className="text-xs text-gray-600">
                        {t[lang].months[i]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* =========== REVEAL VIEW =========== */}
        {view === "reveal" && (
          <div className="space-y-6">
            <div className="bg-gray-900 rounded-xl p-6 text-center">
              <h3 className="text-2xl font-bold mb-4">{t[lang].aiToolkit}</h3>
              <p className="text-gray-400 mb-6">{t[lang].aiToolkitDesc}</p>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
                {aiTimeline.map((ai) => (
                  <div
                    key={ai.name}
                    className="p-4 rounded-xl"
                    style={{
                      backgroundColor: ai.color + "20",
                      border: `1px solid ${ai.color}40`,
                    }}
                  >
                    <div className="text-2xl mb-2">
                      {ai.name === "Manus"
                        ? "🦾"
                        : ai.name === "ChatGPT Teams"
                          ? "💚"
                          : ai.name === "Gemini Ultra"
                            ? "💎"
                            : ai.name === "Claude Pro"
                              ? "🧡"
                              : "💖"}
                    </div>
                    <div
                      className="font-semibold text-sm md:text-base"
                      style={{ color: ai.color }}
                    >
                      {ai.name}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {new Date(ai.start).toLocaleDateString("en-US", {
                        month: "short",
                      })}{" "}
                      -{" "}
                      {new Date(ai.end).toLocaleDateString("en-US", {
                        month: "short",
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 rounded-xl p-8 text-center">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold mb-2">{t[lang].thePoint}</h3>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                {t[lang].notProgrammer}
                <br />
                {t[lang].runSchool}
                <br />
                <span className="text-emerald-400 font-semibold">
                  {t[lang].oneYear}
                </span>
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2 md:gap-4 text-sm text-gray-500">
                <span>44 repos</span>
                <span>•</span>
                <span>819 commits</span>
                <span>•</span>
                <span>9 {lang === "en" ? "languages" : "linguagens"}</span>
                <span>•</span>
                <span>5 AIs</span>
              </div>
            </div>

            <div className="bg-gray-900 rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4">
                {t[lang].firstVsLast}
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-800 rounded-lg p-4">
                  <div className="text-sm text-gray-500 mb-2">
                    {t[lang].firstPRDate}
                  </div>
                  <div className="text-red-400 italic">
                    "{t[lang].firstPRMsg}"
                  </div>
                  <div className="text-xs text-gray-600 mt-2">
                    {t[lang].firstPRLabel}
                  </div>
                </div>
                <div className="bg-gray-800 rounded-lg p-4">
                  <div className="text-sm text-gray-500 mb-2">
                    {t[lang].lastCommitDate}
                  </div>
                  <div className="text-emerald-400 font-mono">
                    cocktail-barman-middleware
                  </div>
                  <div className="text-xs text-gray-600 mt-2">
                    {t[lang].lastCommitLabel}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========== INVESTMENT VIEW =========== */}
        {view === "investment" && (
          <div className="space-y-6">
            {/* My Investment */}
            <div className="bg-gradient-to-br from-amber-900/30 to-gray-900 rounded-xl p-6 border border-amber-800/50">
              <h3 className="text-xl md:text-2xl font-bold mb-2">
                {t[lang].myInvestment}
              </h3>
              <div className="text-4xl md:text-5xl font-bold text-amber-400 mb-4">
                R$ {investment.total.toLocaleString("pt-BR")}
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {Object.entries(investment.breakdown).map(([name, amount]) => (
                  <div key={name} className="bg-gray-800/50 rounded-lg p-3">
                    <div className="text-xs md:text-sm text-gray-400">
                      {name}
                    </div>
                    <div className="font-semibold text-sm md:text-base">
                      R$ {amount.toLocaleString("pt-BR")}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Comparisons */}
            <div className="bg-gray-900 rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-2">{t[lang].roiTitle}</h3>
              <p className="text-gray-400 mb-6">{t[lang].roiSubtitle}</p>
              <div className="space-y-3">
                {comparisons.map((comp, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 md:gap-4 bg-gray-800 rounded-lg p-3 md:p-4"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm md:text-base truncate">
                        {comp.name}
                      </div>
                      <div className="text-xs md:text-sm text-gray-500">
                        {comp.output}
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="text-base md:text-lg font-semibold text-red-400">
                        R$ {comp.cost.toLocaleString("pt-BR")}
                      </div>
                      <div className="text-xs text-gray-500">{comp.time}</div>
                    </div>
                    <div className="text-xl md:text-2xl flex-shrink-0">
                      {comp.cost > investment.total ? "📉" : "📈"}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Crown Jewel: Práxis Legal */}
            <div className="bg-gradient-to-r from-emerald-900/30 via-gray-900 to-emerald-900/30 rounded-xl p-6 md:p-8 text-center border border-emerald-700/50">
              <div className="text-5xl md:text-6xl mb-4">👑</div>
              <h3 className="text-xl md:text-2xl font-bold mb-2">
                {t[lang].praxisTitle}
              </h3>
              <div className="text-4xl md:text-5xl font-mono font-bold text-emerald-400 mb-2">
                {PRAXIS_LINES.toLocaleString("pt-BR")}
              </div>
              <p className="text-gray-400">{t[lang].praxisLines}</p>
              <p className="text-gray-500 text-sm mt-2">{t[lang].praxisDesc}</p>

              {/* Visual representation of lines */}
              <div className="mt-6 flex justify-center gap-1">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1.5 md:w-2 bg-emerald-500 rounded-full"
                    style={{
                      height: `${20 + (i % 5) * 15}px`,
                      opacity: 0.5 + (i % 3) * 0.2,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* THE METRIC - Final Reveal */}
            <div className="bg-gradient-to-br from-gray-900 via-amber-900/20 to-gray-900 rounded-xl p-6 md:p-8 text-center border border-amber-500/30">
              <div className="text-4xl md:text-5xl mb-4">📊</div>
              <h3 className="text-2xl md:text-3xl font-bold mb-6">
                {t[lang].theMetric}
              </h3>

              <div className="text-5xl md:text-7xl font-mono font-bold text-amber-400 mb-2">
                R$ {costPerLine.toFixed(2)}
              </div>
              <p className="text-gray-400 text-lg">{t[lang].perLine}</p>

              <div className="mt-8 grid md:grid-cols-2 gap-4 max-w-xl mx-auto">
                <div className="bg-gray-800/50 rounded-lg p-4">
                  <div className="text-sm text-gray-500">
                    {t[lang].traditionalCost}
                  </div>
                  <div className="text-2xl font-bold text-red-400">
                    R$ 300+<span className="text-sm font-normal">/linha</span>
                  </div>
                </div>
                <div className="bg-emerald-900/30 rounded-lg p-4 border border-emerald-700/50">
                  <div className="text-sm text-gray-500">{t[lang].yourROI}</div>
                  <div className="text-2xl font-bold text-emerald-400">
                    {roiMultiplier}x
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Hover Tooltip */}
        {hoveredRepo && (
          <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-gray-800 rounded-lg px-4 py-2 shadow-xl border border-gray-700 z-50">
            <span className="font-medium">{hoveredRepo.name}</span>
            <span className="text-gray-500 mx-2">•</span>
            <span style={{ color: langColors[hoveredRepo.lang] }}>
              {hoveredRepo.lang}
            </span>
            <span className="text-gray-500 mx-2">•</span>
            <span className="text-gray-400">
              {getCategoryLabel(hoveredRepo.category)}
            </span>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-8 text-gray-600 text-sm">
          {t[lang].footer}
        </div>
      </div>
    </div>
  );
}
