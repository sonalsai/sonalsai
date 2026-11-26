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
    "I craft high-velocity interfaces, distributed backends, and resilient real-time experiences — turning complex engineering challenges into crisp, production-grade software.",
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

// ========== PERSONAL STORY ARCS (NO COMPANY PROJECT DETAILS) ==========
export const storyActs = [
  {
    act: "ACT I // THE SPARK",
    jp: "第一幕",
    period: "2021 – 2024",
    place: "MTI, Thrissur",
    caption:
      "Built fundamentals in Data Structures, Algorithms, and web engineering — turning curiosity into real code.",
  },
  {
    act: "ACT II // PRODUCTION BATTLES",
    jp: "第二幕",
    period: "2024 – PRESENT",
    place: "AOT Technologies",
    caption:
      "Grew into a full-stack engineer mastering Python, React 19, TypeScript, real-time streaming, multi-tenant security, and DevSecOps.",
  },
  {
    act: "ACT III // INDIE BUILDER LAB",
    jp: "第三幕",
    period: "SIDE QUESTS",
    place: "15+ Personal Builds",
    caption:
      "Shipping local-first DevTools, WebRTC apps, gamified Git & CS platforms, and Jetpack Compose Android apps.",
  },
];

export const engineeringPillars = [
  {
    code: "PILLAR 01",
    title: "Frontend Craft & Motion",
    stack: "React 19 • TypeScript • Next.js • Vite • i18next",
    points: [
      "Designing accessible, responsive component systems with strict TypeScript contracts and lazy-loaded bundles.",
      "Building interactive visual editors, real-time dashboards, and multi-locale interfaces.",
      "Crafting purposeful motion choreography with Framer Motion springs, Anime.js timelines, and SVG animations.",
    ],
  },
  {
    code: "PILLAR 02",
    title: "Backend & Distributed Systems",
    stack: "Python • Flask • FastAPI • PostgreSQL • Celery • NATS",
    points: [
      "Architecting clean REST APIs, event-driven workers, and pub/sub pipelines that stay reliable under load.",
      "Implementing strict multi-tenant data isolation using PostgreSQL Row-Level Security (RLS) and forward migrations.",
      "Engineering WebRTC & WebSocket real-time communication and AI-assisted Model Context Protocol (MCP) integrations.",
    ],
  },
  {
    code: "PILLAR 03",
    title: "Security & DevSecOps",
    stack: "Docker • Keycloak (OIDC) • RBAC • Grafana • GitHub Actions",
    points: [
      "Hardening containerized services via minimal base images, CVE audits, and secret-free build pipelines.",
      "Enforcing scoped RBAC, HMAC-signed event verification, replay protection, and fail-closed authentication.",
      "Instrumenting observability dashboards and fast CI/CD workflows.",
    ],
  },
  {
    code: "PILLAR 04",
    title: "Mobile & Indie Product Lab",
    stack: "Kotlin • Jetpack Compose • Room • Vitest • Playwright",
    points: [
      "Building offline-first Android apps with Material 3, Room persistence, and Hilt dependency injection.",
      "Creating interactive learning platforms and local-first developer utilities tested with Vitest, pytest, and Playwright.",
      "Treating every project like a story chapter with crisp UX and strong engineering fundamentals.",
    ],
  },
];

export const careerTimeline = [
  {
    period: "2024 – Present",
    role: "Software Engineer, Full Stack",
    org: "AOT Technologies",
    description:
      "Full-stack engineering across Python, React 19, TypeScript, real-time WebSocket/streaming pipelines, multi-tenant PostgreSQL architectures, Keycloak/RBAC security, and containerized observability.",
  },
  {
    period: "2021 – 2024",
    role: "Diploma in Computer Engineering",
    org: "Maharaja’s Technological Institute (MTI), Thrissur",
    description:
      "Focused on Data Structures, Algorithms, Web Development, and Software Engineering principles. Graduated with a CGPA of 7.8 / 10.",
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
