import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaPython,
  FaDocker,
  FaShieldAlt,
  FaAndroid,
} from "react-icons/fa";
import {
  SiTypescript,
  SiFramer,
  SiPostgresql,
  SiFlask,
  SiCelery,
  SiNextdotjs,
  SiVite,
  SiKotlin,
  SiGrafana,
  SiGithubactions,
  SiPytest,
  SiVitest,
  SiEslint,
  SiPostman,
  SiKeycloak,
  SiFirebase,
  SiTailwindcss,
  SiFastapi,
} from "react-icons/si";
import {
  MdPlayCircleOutline,
  MdSubtitles,
  MdTranslate,
  MdHub,
  MdAccountTree,
  MdVideogameAsset,
  MdMenuBook,
  MdMusicNote,
} from "react-icons/md";
import {
  TbBrandSocketIo,
  TbRocket,
  TbSettings,
  TbShieldCheck,
  TbTestPipe,
  TbWorldWww,
} from "react-icons/tb";
import { BiPalette } from "react-icons/bi";

export const AUTHOR_EMAIL = "sonalsai777@gmail.com";

// ========== HERO & STORY METADATA ==========
export const profileSummary = {
  name: "Sonal Sai",
  katakana: "ソナル・サイ",
  domainTitle: "領域展開 // FULL STACK DOMAIN",
  domainSub: "SONAL SAI • ARCHITECT OF REAL-TIME & SCALABLE SYSTEMS",
  roleBadge: "CHAPTER 01 // FULL STACK ENGINEER",
  headlineRole: "React 19 • Python • TypeScript • Real-Time • DevSecOps",
  bioShort:
    "Full-stack software engineer from Thrissur, Kerala crafting high-velocity React 19 & TypeScript interfaces backed by resilient Python APIs, multi-tenant PostgreSQL architectures, and hardened containers.",
  aboutNarrative: [
    "I’m Sonal Sai, a full-stack and frontend-focused software engineer based in Kerala, India, turning complex multi-tenant workflows and product requirements into crisp, resilient software.",
    "My craft bridges responsive React 19 & TypeScript interfaces with Python backend APIs, security architecture, and 15+ independent developer, AI, and Android builds.",
  ],
  aboutHighlights: [
    { label: "BASE", value: "Thrissur / Trivandrum, IN" },
    { label: "EXPERIENCE", value: "Jun 2024 – Present" },
    { label: "EDUCATION", value: "Diploma CS · 7.8 CGPA" },
    { label: "BUILDS", value: "15+ Personal Projects" },
  ],
  tickerItems: [
    "REACT 19",
    "PYTHON",
    "TYPESCRIPT",
    "FLASK",
    "POSTGRESQL",
    "WEBRTC",
    "WEBSOCKETS",
    "DOCKER",
    "KEYCLOAK",
    "KOTLIN",
    "CELERY",
    "NATS",
  ],
};

// ========== SKILLS DATA (EXTRACTED FROM CV & PERSONAL STACK) ==========
export const skillCategories = [
  {
    id: "frontend",
    label: "Frontend",
    technique: "CURSED TECHNIQUE // UI",
    icon: <BiPalette />,
  },
  {
    id: "backend",
    label: "Backend & Data",
    technique: "DOMAIN // SYSTEMS",
    icon: <TbSettings />,
  },
  {
    id: "devops",
    label: "Security & DevOps",
    technique: "BARRIER // SHIELD",
    icon: <TbShieldCheck />,
  },
  {
    id: "testing",
    label: "Testing & Tooling",
    technique: "TRIAL // QUALITY",
    icon: <TbTestPipe />,
  },
];

export const skills = {
  frontend: [
    {
      name: "React 19 & TypeScript",
      context:
        "Component architecture, strict typing, lazy-loaded bundles, and responsive state systems",
      icon: <FaReact />,
      tags: ["React 19", "TypeScript", "Hooks"],
      featured: true,
      rank: "SPECIAL GRADE",
    },
    {
      name: "Next.js & Vite",
      context:
        "Modern full-stack React frameworks, PWA builds, and fast HMR pipelines",
      icon: <SiNextdotjs />,
      tags: ["Next.js", "Vite", "PWA"],
    },
    {
      name: "Visual Diagramming (bpmn-js / dmn-js)",
      context:
        "Interactive node/workflow editors, XML synchronization, and custom canvas overlays",
      icon: <MdAccountTree />,
      tags: ["BPMN 2.0", "DMN", "Canvas"],
    },
    {
      name: "i18next & Localization",
      context:
        "Multi-locale translation systems, localized formatting, and lazy language bundles",
      icon: <MdTranslate />,
      tags: ["i18next", "L10n", "RTL/Locale"],
    },
    {
      name: "Framer Motion & Anime.js",
      context:
        "Spring physics, shared-layout transitions, SVG stroke drawing & scroll choreography",
      icon: <SiFramer />,
      tags: ["Motion", "Anime.js", "SVG"],
    },
    {
      name: "Kotlin & Jetpack Compose",
      context:
        "Material 3 local-first Android applications with Room, Hilt, and reactive Flows",
      icon: <SiKotlin />,
      tags: ["Android", "Compose", "M3"],
    },
  ],

  backend: [
    {
      name: "Python & Flask / FastAPI",
      context:
        "Scalable REST APIs, workflow orchestration engines, async workers, and clean service boundaries",
      icon: <FaPython />,
      tags: ["Python", "Flask", "FastAPI"],
      featured: true,
      rank: "SPECIAL GRADE",
    },
    {
      name: "PostgreSQL (RLS) & Alembic",
      context:
        "Relational schema design, row-level security isolation, and forward database migrations",
      icon: <SiPostgresql />,
      tags: ["Postgres", "RLS", "Alembic"],
    },
    {
      name: "Celery & NATS Messaging",
      context:
        "Distributed background task queues, pub/sub event streams, and resilient retries",
      icon: <SiCelery />,
      tags: ["Celery", "NATS", "Async"],
    },
    {
      name: "Workflow Engines (SpiffWorkflow)",
      context:
        "BPMN 2.0 execution semantics, error routing, multi-instance loops, and timer scheduling",
      icon: <SiFlask />,
      tags: ["BPMN 2.0", "Orchestration", "Timers"],
    },
    {
      name: "MCP (Model Context Protocol)",
      context:
        "AI tool discovery catalogs, structured tool execution, and fail-closed integrations",
      icon: <MdHub />,
      tags: ["MCP", "AI Tooling", "APIs"],
    },
    {
      name: "Node.js, WebRTC & WebSockets",
      context:
        "Real-time peer-to-peer signaling, live audio/text streaming, and bidirectional rooms",
      icon: <FaNodeJs />,
      tags: ["WebRTC", "WebSockets", "Node.js"],
    },
  ],

  devops: [
    {
      name: "Keycloak (OIDC) & RBAC",
      context:
        "Identity federation, scoped role-based access control, and multi-tenant isolation",
      icon: <SiKeycloak />,
      tags: ["Keycloak", "OIDC", "RBAC"],
      featured: true,
      rank: "SPECIAL GRADE",
    },
    {
      name: "Application & Event Security",
      context:
        "HMAC request signing, replay/freshness checks, signed one-time links, and secret redaction",
      icon: <FaShieldAlt />,
      tags: ["HMAC", "Multi-Tenancy", "Hardening"],
    },
    {
      name: "Docker & Container Security",
      context:
        "Minimal hardened base images, CVE remediation, multi-stage builds, and Compose stacks",
      icon: <FaDocker />,
      tags: ["Docker", "CVE Audit", "Hardening"],
    },
    {
      name: "Grafana, Flower & Nginx",
      context:
        "Observability dashboards, worker queue monitoring, and reverse-proxy routing",
      icon: <SiGrafana />,
      tags: ["Grafana", "Flower", "Nginx"],
    },
    {
      name: "GitHub Actions & uv CI/CD",
      context:
        "Automated testing, security scanning, and high-speed dependency resolution pipelines",
      icon: <SiGithubactions />,
      tags: ["CI/CD", "GitHub Actions", "uv"],
    },
  ],

  testing: [
    {
      name: "Playwright & Vitest",
      context:
        "End-to-end browser verification, unit/integration suites, and monorepo test runners",
      icon: <MdPlayCircleOutline />,
      tags: ["Playwright", "Vitest", "E2E"],
      featured: true,
      rank: "SPECIAL GRADE",
    },
    {
      name: "pytest",
      context:
        "Python unit and integration test suites for APIs, isolation hooks, and runtime behavior",
      icon: <SiPytest />,
      tags: ["pytest", "Fixtures", "Coverage"],
    },
    {
      name: "ruff & ESLint",
      context:
        "Strict static analysis, automated linting, and zero-warning code hygiene",
      icon: <SiEslint />,
      tags: ["ruff", "ESLint", "Quality"],
    },
    {
      name: "Git & Postman",
      context:
        "High-velocity Git workflows, branch hygiene, and API contract testing",
      icon: <FaGitAlt />,
      tags: ["Git", "Postman", "REST"],
    },
  ],
};

// ========== PROJECTS DATA (CURATED PERSONAL & GITHUB REPOS ONLY) ==========
export const projectCategories = [
  { id: "all", label: "All Chapters" },
  { id: "web", label: "Web & DevTools" },
  { id: "games", label: "Games & Learning" },
  { id: "mobile", label: "Android" },
];

export const projects = [
  {
    id: "devdesk",
    chapter: "CH. 01",
    jpChapter: "第01話",
    name: "DevDesk",
    category: "web",
    previewType: "api",
    description:
      "Local-first developer workspace combining REST, GraphQL, WebSocket and SSE clients, OpenAPI/Postman/HAR import, mock server, collection runner, assertions, and offline PWA support.",
    technologies: [
      { name: "TypeScript", icon: <SiTypescript /> },
      { name: "React", icon: <FaReact /> },
      { name: "GraphQL / WS", icon: <TbBrandSocketIo /> },
      { name: "Vitest", icon: <SiVitest /> },
    ],
    visibility: "public",
    deployed: false,
    featured: true,
    githubUrl: "https://github.com/sonalsai/DevDesk",
  },
  {
    id: "swiftdrop-web",
    chapter: "CH. 02",
    jpChapter: "第02話",
    name: "SwiftDrop Web",
    category: "web",
    previewType: "p2p",
    description:
      "Browser-based peer-to-peer file sharing using WebRTC for direct transfers and a custom WebSocket signaling server for instant room-based connections.",
    technologies: [
      { name: "React 19", icon: <FaReact /> },
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "WebRTC", icon: <TbWorldWww /> },
      { name: "WebSocket", icon: <TbBrandSocketIo /> },
    ],
    visibility: "public",
    deployed: true,
    featured: true,
    githubUrl: "https://github.com/sonalsai/SwiftDrop-Web",
    liveUrl: "https://swift-drop-web.vercel.app/",
  },
  {
    id: "audiotranscription",
    chapter: "CH. 03",
    jpChapter: "第03話",
    name: "Audio Transcription",
    category: "web",
    previewType: "waveform",
    description:
      "Real-time speech-to-text dashboard with animated recording controls, live WebSocket streaming, typewriter transcript output, and persistent sessions.",
    technologies: [
      { name: "React", icon: <FaReact /> },
      { name: "Vite", icon: <SiVite /> },
      { name: "WebSockets", icon: <MdSubtitles /> },
      { name: "Node.js", icon: <FaNodeJs /> },
    ],
    visibility: "public",
    deployed: true,
    featured: true,
    githubUrl: "https://github.com/sonalsai/AudioTranscription",
    liveUrl: "https://audio-transcription-nu.vercel.app/",
  },
  {
    id: "mangamojo",
    chapter: "CH. 04",
    jpChapter: "第04話",
    name: "MangaMojo",
    category: "mobile",
    previewType: "manga",
    description:
      "Local-first, multi-source Android manga reader featuring an on-device library, search aggregation, chapter fallback, history, bookmarks, offline downloads, and provider health checks.",
    technologies: [
      { name: "Kotlin", icon: <SiKotlin /> },
      { name: "Jetpack Compose", icon: <FaAndroid /> },
      { name: "Room / DataStore", icon: <MdMenuBook /> },
    ],
    visibility: "private",
    deployed: false,
    featured: true,
  },
  {
    id: "gitquest",
    chapter: "CH. 05",
    jpChapter: "第05話",
    name: "GitQuest",
    category: "games",
    previewType: "terminal",
    description:
      "Interactive Git learning platform with 17 levels, 64 lessons and 64 challenges running real Git commands inside isolated sandbox repositories with state-based validation and exams.",
    technologies: [
      { name: "Next.js 16", icon: <SiNextdotjs /> },
      { name: "TypeScript", icon: <SiTypescript /> },
      { name: "PostgreSQL", icon: <SiPostgresql /> },
      { name: "Docker", icon: <FaDocker /> },
    ],
    visibility: "private",
    deployed: false,
    featured: true,
  },
  {
    id: "xlernz",
    chapter: "CH. 06",
    jpChapter: "第06話",
    name: "Xlernz",
    category: "games",
    previewType: "grid",
    description:
      "Core software engineering learning platform covering 11+ foundational subjects with structured chapters, knowledge checks, topic exams, and verifiable achievement badges.",
    technologies: [
      { name: "Next.js 16", icon: <SiNextdotjs /> },
      { name: "React 19", icon: <FaReact /> },
      { name: "Firebase", icon: <SiFirebase /> },
    ],
    visibility: "private",
    deployed: false,
    featured: true,
  },
  {
    id: "zippmail",
    chapter: "CH. 07",
    jpChapter: "第07話",
    name: "ZippMail",
    category: "web",
    previewType: "mail",
    description:
      "Bulk email management dashboard powered by Gmail API and Google OAuth 2.0 with cursor-based pagination, smart filters, and fast bulk cleanup actions.",
    technologies: [
      { name: "React 19", icon: <FaReact /> },
      { name: "FastAPI", icon: <SiFastapi /> },
      { name: "PostgreSQL", icon: <SiPostgresql /> },
      { name: "Tailwind", icon: <SiTailwindcss /> },
    ],
    visibility: "private",
    deployed: false,
  },
  {
    id: "gamehub",
    chapter: "CH. 08",
    jpChapter: "第08話",
    name: "GameHub",
    category: "games",
    previewType: "arcade",
    description:
      "Mobile-first multiplayer browser arcade monorepo with a dynamic game theming engine, room-based social deduction games, and a shared client/server domain package.",
    technologies: [
      { name: "Next.js", icon: <SiNextdotjs /> },
      { name: "TypeScript", icon: <SiTypescript /> },
      { name: "Socket.IO", icon: <TbBrandSocketIo /> },
      { name: "Playwright", icon: <MdVideogameAsset /> },
    ],
    visibility: "private",
    deployed: false,
  },
  {
    id: "myusiq",
    chapter: "CH. 09",
    jpChapter: "第09話",
    name: "MyUsiq",
    category: "mobile",
    previewType: "music",
    description:
      "Privacy-focused Android music-player foundation built with Jetpack Compose and Material 3, featuring on-device audio capability analysis for codecs, spatializer, and output routes.",
    technologies: [
      { name: "Kotlin", icon: <SiKotlin /> },
      { name: "Compose M3", icon: <FaAndroid /> },
      { name: "Media APIs", icon: <MdMusicNote /> },
    ],
    visibility: "private",
    deployed: false,
  },
  {
    id: "whoismafia",
    chapter: "CH. 10",
    jpChapter: "第10話",
    name: "WhoIsMafia",
    category: "mobile",
    previewType: "arcade",
    description:
      "Offline pass-and-play Android social deduction game for 4–20 players with private role reveals, guided night actions, voting, game history, and replay.",
    technologies: [
      { name: "Kotlin", icon: <SiKotlin /> },
      { name: "Compose M3", icon: <FaAndroid /> },
      { name: "Room / Hilt", icon: <MdVideogameAsset /> },
    ],
    visibility: "private",
    deployed: false,
  },
  {
    id: "yourtorch",
    chapter: "CH. 11",
    jpChapter: "第11話",
    name: "YourTorch",
    category: "mobile",
    previewType: "terminal",
    description:
      "Playful task-driven Android flashlight app engineered with lifecycle-safe torch shutdown, accessibility fallbacks, and foreground-only interaction guards.",
    technologies: [
      { name: "Kotlin", icon: <SiKotlin /> },
      { name: "Jetpack Compose", icon: <FaAndroid /> },
    ],
    visibility: "private",
    deployed: false,
  },
  {
    id: "eaznote",
    chapter: "CH. 12",
    jpChapter: "第12話",
    name: "EazNote",
    category: "web",
    previewType: "grid",
    description:
      "Progressive Web App (PWA) for taking, organizing, and locking notes offline with password-protected entries, favorites, and responsive multi-device layout.",
    technologies: [
      { name: "React", icon: <FaReact /> },
      { name: "Vite", icon: <SiVite /> },
      { name: "PWA", icon: <TbRocket /> },
    ],
    visibility: "public",
    deployed: true,
    githubUrl: "https://github.com/sonalsai/EazNote",
    liveUrl: "https://eaz-note.vercel.app/",
  },
  {
    id: "ctf-brainrot",
    chapter: "CH. 13",
    jpChapter: "第13話",
    name: "CTF: Brainrot Edition",
    category: "games",
    previewType: "terminal",
    description:
      "Meme-themed capture-the-flag web puzzle game with seven progressive levels, source-inspection clues, hidden metadata, and SHA-256 token level unlocking.",
    technologies: [
      { name: "React", icon: <FaReact /> },
      { name: "Vite", icon: <SiVite /> },
      { name: "Framer Motion", icon: <SiFramer /> },
    ],
    visibility: "public",
    deployed: false,
    githubUrl: "https://github.com/sonalsai/CTF-Brainrot-Edition",
  },
  {
    id: "guess-the-number",
    chapter: "CH. 14",
    jpChapter: "第14話",
    name: "Guess the Number",
    category: "games",
    previewType: "arcade",
    description:
      "Interactive number guessing game with real-time scoring and instant server feedback backed by React and Express.",
    technologies: [
      { name: "React", icon: <FaReact /> },
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Postman", icon: <SiPostman /> },
    ],
    visibility: "public",
    deployed: true,
    githubUrl: "https://github.com/sonalsai/guessTheNumber",
    liveUrl: "https://guess-the-magic-number.vercel.app/",
  },
  {
    id: "weather-app",
    chapter: "CH. 15",
    jpChapter: "第15話",
    name: "Weather App",
    category: "web",
    previewType: "grid",
    description:
      "Clean, responsive weather lookup application with real-time city search, atmospheric pressure, temperature, and mobile-first layout.",
    technologies: [
      { name: "React", icon: <FaReact /> },
      { name: "Vite", icon: <SiVite /> },
    ],
    visibility: "public",
    deployed: true,
    githubUrl: "https://github.com/sonalsai/weather-app",
    liveUrl: "https://check-weather-saisonal.vercel.app/",
  },
];

// ========== PERSONAL STORY ARCS & DOSSIER DATA (NO COMPANY PROJECT DETAILS) ==========
export const dossierStats = [
  {
    id: "projects",
    value: 15,
    decimals: 0,
    suffix: "+",
    label: "Personal Projects",
    jp: "個人開発",
  },
  {
    id: "commits",
    value: 400,
    decimals: 0,
    suffix: "+",
    label: "Production Commits (8 Mo)",
    jp: "本番実装",
  },
  {
    id: "locales",
    value: 10,
    decimals: 0,
    suffix: "",
    label: "Localized Languages",
    jp: "多言語対応",
  },
  {
    id: "cgpa",
    value: 7.8,
    decimals: 1,
    suffix: "",
    label: "Diploma CS CGPA",
    jp: "工学成績",
  },
];

export const dossierEntries = [
  {
    code: "01",
    label: "EXPERIENCE",
    jp: "経歴",
    value: "June 2024 – Present · Software Engineer, Full Stack (AOT Technologies · Trivandrum)",
  },
  {
    code: "02",
    label: "LOCATION",
    jp: "拠点",
    value: "Thrissur / Trivandrum, Kerala, India",
  },
  {
    code: "03",
    label: "PROJECTS",
    jp: "制作実績",
    value: "15+ Personal Builds (DevDesk, SwiftDrop Web, Xlernz, GitQuest, FlashX, MyUsiq)",
  },
  {
    code: "04",
    label: "EDUCATION",
    jp: "学歴",
    value: "Diploma in Computer Engineering · MTI, Thrissur (2021 – 2024 · CGPA 7.8 / 10)",
  },
];

export const storyActs = [
  {
    num: "01",
    act: "ACT I",
    title: "THE SPARK",
    jp: "第一幕",
    period: "2021 – 2024",
    place: "MTI, Thrissur",
    caption:
      "Completed my Diploma in Computer Engineering (7.8 CGPA), mastering Data Structures, Algorithms, core web technologies, and modular software design through hands-on coding.",
  },
  {
    num: "02",
    act: "ACT II",
    title: "PRODUCTION CRAFT",
    jp: "第二幕",
    period: "JUNE 2024 – PRESENT",
    place: "AOT Technologies",
    caption:
      "Delivered high-velocity production engineering (~400 commits across 8 months), sharpening React 19, TypeScript, Python/Flask APIs, PostgreSQL RLS, RBAC security, NATS/Celery async pipelines, and DevSecOps.",
  },
  {
    num: "03",
    act: "ACT III",
    title: "INDIE BUILDER LAB",
    jp: "第三幕",
    period: "SIDE QUESTS",
    place: "15+ Personal Builds",
    caption:
      "Designing and shipping DevDesk, SwiftDrop Web, Xlernz, GitQuest, MangaMojo, and Kotlin/Jetpack Compose Android apps with an obsession for speed, usability, and craft.",
  },
];

export const engineeringPillars = [
  {
    num: "01",
    code: "PILLAR 01",
    jp: "技術一 // UI & MOTION",
    annotation: "SPEC // ACCESSIBLE ARCHITECTURE & VISUAL RUNTIME",
    title: "FRONTEND CRAFT & MOTION",
    stack: "React 19 • TypeScript • Next.js • Vite • bpmn-js • i18next",
    points: [
      "Designing accessible, responsive component systems with strict TypeScript contracts and lazy-loaded bundles.",
      "Building interactive workflow & decision modelers alongside 10-locale internationalized dashboards.",
      "Crafting purposeful motion choreography with Framer Motion springs, Anime.js timelines, and SVG animations.",
    ],
  },
  {
    num: "02",
    code: "PILLAR 02",
    jp: "技術二 // DISTRIBUTED CORE",
    annotation: "SPEC // RUNTIME ISOLATION & EVENT PIPELINES",
    title: "BACKEND & DISTRIBUTED SYSTEMS",
    stack: "Python • Flask • FastAPI • PostgreSQL RLS • Celery • NATS • MCP",
    points: [
      "Architecting clean REST APIs, BPMN 2.0 workflow execution engines, event-driven workers, and pub/sub streams.",
      "Implementing strict multi-tenant data isolation using PostgreSQL Row-Level Security (RLS) and Alembic migrations.",
      "Engineering WebRTC & WebSocket real-time communication and Model Context Protocol (MCP) tool integrations.",
    ],
  },
  {
    num: "03",
    code: "PILLAR 03",
    jp: "技術三 // BARRIER SHIELD",
    annotation: "SPEC // HARDENED CONTAINERS & ZERO-TRUST AUTH",
    title: "SECURITY & DEVSECOPS",
    stack: "Docker • Keycloak (OIDC) • RBAC • HMAC • Grafana • GitHub Actions • uv",
    points: [
      "Hardening containerized services via minimal base images, CVE remediation, and secret-free build pipelines.",
      "Enforcing scoped RBAC, HMAC-signed event verification, replay protection, and fail-closed authentication.",
      "Instrumenting Grafana observability dashboards, Celery/Flower monitoring, and high-speed uv CI workflows.",
    ],
  },
  {
    num: "04",
    code: "PILLAR 04",
    jp: "技術四 // FIELD BUILDS",
    annotation: "SPEC // MOBILE, DEVTOOLS & AUTOMATED VERIFICATION",
    title: "MOBILE & INDIE PRODUCT LAB",
    stack: "Kotlin • Jetpack Compose • Room • Hilt • Playwright • Vitest • pytest",
    points: [
      "Building offline-first Android apps with Material 3, Room persistence, and Hilt dependency injection.",
      "Creating interactive learning platforms and local-first developer utilities tested with Vitest, pytest, and Playwright.",
      "Treating every project like a story chapter with crisp UX, linting hygiene, and resilient engineering fundamentals.",
    ],
  },
];

export const careerTimeline = [
  {
    period: "Jun 2024 – Present",
    role: "Software Engineer, Full Stack",
    org: "AOT Technologies · Trivandrum",
    description:
      "Shipping full-stack capabilities across Python (Flask/FastAPI/Celery), React 19 & TypeScript interfaces, interactive BPMN 2.0/DMN diagram tooling, multi-tenant PostgreSQL Row-Level Security, scoped RBAC & Keycloak OIDC, 10-locale i18n systems, NATS event pipelines with HMAC verification, container hardening, and Grafana/Flower observability.",
  },
  {
    period: "2021 – 2024",
    role: "Diploma in Computer Engineering",
    org: "Maharaja’s Technological Institute (MTI), Thrissur",
    description:
      "Studied Data Structures, Algorithms, Database Systems, Web Development, and core Software Engineering principles. Graduated with a CGPA of 7.8 / 10 while actively building personal full-stack web applications.",
  },
];

export const buildPrivateAccessMailto = (projectName) => {
  const subject = encodeURIComponent(
    `Repository Access Request — ${projectName}`
  );
  const body = encodeURIComponent(
    `Hi Sonal,\n\nI saw "${projectName}" on your portfolio and would love to request access to review the repository or see a walkthrough.\n\nName / Organization:\nGitHub Username:`
  );
  return `mailto:${AUTHOR_EMAIL}?subject=${subject}&body=${body}`;
};
