import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaPython,
  FaDocker,
  FaShieldAlt,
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
  SiKeycloak,
  SiFirebase,
  SiPrisma,
  SiExpress,
  SiMui,
  SiWebrtc,
  SiJson,
} from "react-icons/si";
import {
  MdPlayCircleOutline,
  MdTranslate,
  MdHub,
  MdAccountTree,
} from "react-icons/md";
import {
  TbBrandSocketIo,
  TbSettings,
  TbShieldCheck,
  TbTestPipe,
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
    "I'm Sonal Sai, a full-stack engineer from Kerala, India, building responsive interfaces, scalable applications, and reliable backend systems.",
    "From multi-tenant platforms and real-time applications to independent web and Android ecosystems, I enjoy exploring system architecture to turn ideas into intuitive products that make a difference.",
  ],
  aboutMotto: "Always learning. Always building. Never settling.",
  aboutTokens: {
    file: [
      { id: "f-0", en: "CHARACTER", jp: "人物" },
      { id: "f-1", en: "FILE", jp: "ファイル" },
      { id: "f-2", en: "001", jp: "〇〇一" },
      { id: "f-3", en: "//" },
      { id: "f-4", en: "SONAL", jp: "ソナル" },
      { id: "f-5", en: "SAI", jp: "サイ" },
    ],
    chapter: [
      { id: "c-0", en: "CHAPTER", jp: "第" },
      { id: "c-1", en: "02", jp: "二話" },
    ],
    role: [
      { id: "r-0", en: "FULL", jp: "フル" },
      { id: "r-1", en: "STACK", jp: "スタック" },
      { id: "r-2", en: "ENGINEER", jp: "技術者" },
    ],
    heading: [
      { id: "h-0", en: "WHO", jp: "誰" },
      { id: "h-1", en: "AM", jp: "は" },
      { id: "h-2", en: "I?", jp: "私?", accent: true },
    ],
    paragraphs: [
      [
        { id: "p0-0", en: "I'm", jp: "私は" },
        { id: "p0-1", en: "Sonal", jp: "ソナル" },
        { id: "p0-2", en: "Sai,", jp: "サイ、" },
        { id: "p0-3", en: "a", jp: "一" },
        { id: "p0-4", en: "full-stack", jp: "全層型", tone: "ivory" },
        { id: "p0-5", en: "engineer", jp: "技術者", tone: "ivory" },
        { id: "p0-6", en: "from", jp: "発" },
        { id: "p0-7", en: "Kerala,", jp: "ケララ、" },
        { id: "p0-8", en: "India,", jp: "印、" },
        { id: "p0-9", en: "building", jp: "創る" },
        { id: "p0-10", en: "responsive", jp: "即応型" },
        { id: "p0-11", en: "interfaces,", jp: "UI、" },
        { id: "p0-12", en: "scalable", jp: "拡張型", tone: "crimson" },
        { id: "p0-13", en: "applications,", jp: "アプリ、", tone: "crimson" },
        { id: "p0-14", en: "and", jp: "と" },
        { id: "p0-15", en: "reliable", jp: "高信頼" },
        { id: "p0-16", en: "backend", jp: "基盤" },
        { id: "p0-17", en: "systems.", jp: "群。" },
      ],
      [
        { id: "p1-0", en: "From", jp: "から" },
        { id: "p1-1", en: "multi-tenant", jp: "多テナント", tone: "crimson" },
        { id: "p1-2", en: "platforms", jp: "基盤", tone: "crimson" },
        { id: "p1-3", en: "and", jp: "や" },
        { id: "p1-4", en: "real-time", jp: "即時型", tone: "ivory" },
        { id: "p1-5", en: "applications", jp: "アプリ", tone: "ivory" },
        { id: "p1-6", en: "to", jp: "へ" },
        { id: "p1-7", en: "independent", jp: "独立型" },
        { id: "p1-8", en: "web", jp: "Web", tone: "crimson" },
        { id: "p1-9", en: "and", jp: "と", tone: "crimson" },
        { id: "p1-10", en: "Android", jp: "携帯OS", tone: "crimson" },
        { id: "p1-11", en: "ecosystems,", jp: "環境、", tone: "crimson" },
        { id: "p1-12", en: "I", jp: "私" },
        { id: "p1-13", en: "enjoy", jp: "好む" },
        { id: "p1-14", en: "exploring", jp: "探求" },
        { id: "p1-15", en: "system", jp: "系", tone: "ivory" },
        { id: "p1-16", en: "architecture", jp: "設計", tone: "ivory" },
        { id: "p1-17", en: "to", jp: "へ" },
        { id: "p1-18", en: "turn", jp: "変える" },
        { id: "p1-19", en: "ideas", jp: "構想" },
        { id: "p1-20", en: "into", jp: "へ" },
        { id: "p1-21", en: "intuitive", jp: "直感的" },
        { id: "p1-22", en: "products", jp: "製品" },
        { id: "p1-23", en: "that", jp: "が" },
        { id: "p1-24", en: "make", jp: "生む" },
        { id: "p1-25", en: "a", jp: "一" },
        { id: "p1-26", en: "difference.", jp: "価値。" },
      ],
    ],
    motto: [
      { id: "m-0", en: "Always", jp: "常に" },
      { id: "m-1", en: "learning.", jp: "学び。" },
      { id: "m-2", en: "Always", jp: "常に" },
      { id: "m-3", en: "building.", jp: "創り。" },
      { id: "m-4", en: "Never", jp: "決して" },
      { id: "m-5", en: "settling.", jp: "妥協せず。" },
    ],
  },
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

// ========== FEATURED PROJECTS ARCHIVE (EXACT 5 CURATED WORKS) ==========
export const projectCategories = [
  { id: "all", label: "All Works" },
  { id: "edtech", label: "EdTech & Sandboxes" },
  { id: "realtime", label: "Real-Time & P2P" },
  { id: "devtools", label: "Developer Tooling" },
];

export const projects = [
  {
    id: "xlernz",
    slug: "xlernz",
    aliasIds: [],
    number: "01",
    chapter: "ACT 01",
    jpLabel: "第01話 // 基礎工学学習",
    shortName: "Xlernz",
    name: "Xlernz — Learn the Core of Software Engineering.",
    category: "EDUCATION TECHNOLOGY / PRODUCT ENGINEERING",
    filterKey: "edtech",
    layoutVariant: "flagship",
    statusLabel: "LIVE PRODUCTION // EDTECH",
    description:
      "A software engineering learning platform designed to help developers strengthen their fundamentals through structured technical content, knowledge checks, assessments, and achievement badges.",
    highlights: [
      "13 independent software engineering topics across 3 mastery rings",
      "93 lesson parts, 517 assessment questions & 493 cited technical sources",
      "Structured chapter progression (evolving into an 11-subject, 33-level map)",
      "75% passing threshold exams with scannable public badge verification",
      "Instant guest exploration alongside Firebase Google authentication",
    ],
    technologies: [
      { name: "Next.js", icon: <SiNextdotjs />, role: "App Router & SSR" },
      { name: "React 19", icon: <FaReact />, role: "Interactive Orbit & UI" },
      { name: "TypeScript", icon: <SiTypescript />, role: "Typed Content Graph" },
      { name: "Firebase", icon: <SiFirebase />, role: "Guest/OAuth & Firestore" },
    ],
    visuals: [
      {
        src: "/projects/xlernz-live.png",
        alt: "Xlernz platform hero interface showing the three-ring OrbitMap curriculum visualization across 13 topics",
        caption: "LIVE PLATFORM // THREE-RING ORBITMAP & CORE MASTERY HERO",
        cropBottom: false,
        frameTheme: "dark",
      },
      {
        src: "/projects/xlernz-topic.png",
        alt: "Xlernz curriculum lanes showing Beginner, Intermediate, and Advanced software engineering tracks",
        caption: "CURRICULUM LANES // BEGINNER, INTERMEDIATE & ADVANCED RINGS",
        cropBottom: false,
        frameTheme: "dark",
      },
    ],
    architecture: [
      {
        layer: "01 // PRESENTATION & ORBIT ENGINE",
        detail:
          "Next.js 16 (App Router) and React 19 UI featuring a counter-rotating SVG OrbitMap visualizing foundation, core, and advanced engineering rings.",
      },
      {
        layer: "02 // CURRICULUM PIPELINE",
        detail:
          "Typed static build pipeline indexing Markdown modules, 93 structured study parts, cited primary references (marked), and multi-part topic exams.",
      },
      {
        layer: "03 // AUTH & PERSISTENCE",
        detail:
          "Firebase Authentication supporting frictionless anonymous guest sessions and Google sign-in synced against Firestore mastery state.",
      },
      {
        layer: "04 // VERIFICATION LAYER",
        detail:
          "Public credential endpoints with QR code verification (qrcode) enabling verifiable achievement badges and LinkedIn-ready mastery proofs.",
      },
    ],
    problemStatement:
      "Engineers frequently adopt frameworks before mastering how CPUs, memory, OS processes, networking, browsers, and databases operate underneath. Existing resources are scattered across disconnected blog posts without structured checkpoints or verifiable assessments.",
    solution:
      "Engineered Xlernz as an opinionated core CS & software engineering academy combining citation-backed lessons, inline knowledge checks, 75%-threshold exams, frictionless guest mode, and public badge verification.",
    challenges: [
      {
        title: "Zero-Friction Guest-to-Account Upgrades",
        detail:
          "Designed onboarding around immediate guest learning via Firebase without gated sign-up walls, while persisting topic check progress into verified user profiles.",
      },
      {
        title: "Mapping Progressive Curricula Visually",
        detail:
          "Built the interactive OrbitMap SVG geometry in pure React so inner, middle, and outer mastery rings counter-rotate cleanly while keeping node glyphs upright.",
      },
      {
        title: "Scaling Content Structure Without Fragility",
        detail:
          "Maintained strict ordering metadata and cited-source accounting across 13 production topics while refactoring deeper multi-level subject chapters in TypeScript.",
      },
    ],
    visibility: "private",
    sourceRepoNote: "Private Repository",
    deployed: true,
    liveUrl: "https://xlernz.vercel.app",
  },
  {
    id: "gamehub",
    slug: "gamehub",
    aliasIds: [],
    number: "02",
    chapter: "ACT 02",
    jpLabel: "第02話 // リアルタイム対戦",
    shortName: "GameHub",
    name: "GameHub — Multiplayer Gaming Platform.",
    category: "REAL-TIME SYSTEMS / MULTIPLAYER GAMING",
    filterKey: "realtime",
    layoutVariant: "contrasting",
    statusLabel: "MONOREPO // SOCKET ENGINE",
    description:
      "A real-time multiplayer gaming platform where players can join rooms, interact through live game sessions, and experience multiple games through a unified interface.",
    highlights: [
      "Real-time WebSocket rooms powered by Socket.IO 4 & Express",
      "4 multiplayer games: Who Am I?, Mafia, Bingo 5x5 & Rock Paper Scissors",
      "Shared @whoami/shared TypeScript contract & pure RPS state rules",
      "Dynamic per-game theming shifting UI palettes (data-game-theme)",
      "Advisory-locked PostgreSQL concurrency & Playwright E2E test suite",
    ],
    technologies: [
      { name: "Next.js", icon: <SiNextdotjs />, role: "Portal & Room UI" },
      { name: "React", icon: <FaReact />, role: "Game Stage Views" },
      { name: "TypeScript", icon: <SiTypescript />, role: "Shared Domain Model" },
      { name: "Node.js", icon: <FaNodeJs />, role: "Authoritative Server" },
      { name: "Socket.IO", icon: <TbBrandSocketIo />, role: "Low-Latency Rooms" },
      { name: "PostgreSQL", icon: <SiPostgresql />, role: "Advisory Locks & DB" },
      { name: "Prisma", icon: <SiPrisma />, role: "Typed Schema Layer" },
    ],
    visuals: [
      {
        src: "/projects/gamehub-stage.png",
        alt: "GameHub Mafia room creation stage featuring charcoal and crimson theming, Night/Day/Vote phases, and customizable role counts",
        caption: "MAFIA STAGE // CUSTOM ROLE ENGINE & REAL-TIME ROOM LOBBY",
        cropBottom: false,
        frameTheme: "dark",
      },
      {
        src: "/projects/gamehub-lobby.png",
        alt: "GameHub Neo-Arcade portal displaying Who Am I, Bingo 5x5, Mafia, and Rock Paper Scissors rooms",
        caption: "ARCADE PORTAL // UNIFIED MULTI-GAME ROOM LAUNCHER",
        cropBottom: false,
        frameTheme: "light",
      },
    ],
    architecture: [
      {
        layer: "01 // MULTI-THEME CLIENT PORTAL",
        detail:
          "Next.js 14 & Tailwind CSS client driven by GameThemeContext to morph surface tokens, ambient glows, and interactive mechanics across four distinct games.",
      },
      {
        layer: "02 // SHARED DOMAIN MONOREPO",
        detail:
          "Pure @whoami/shared workspace validating Zod schemas, bracket tournament matchups, and secret character derangements identically on client and server.",
      },
      {
        layer: "03 // DUAL STATE & CONCURRENCY",
        detail:
          "Who Am I? runs inside PostgreSQL + Prisma 5 protected by pg_advisory_xact_lock per room; Bingo, Mafia, and RPS execute in-memory RoomManagers with session reconnection tokens.",
      },
      {
        layer: "04 // VERIFICATION PIPELINE",
        detail:
          "Automated Vitest concurrency race tests (double-click guesses, simultaneous joins) alongside Playwright end-to-end multiplayer workflows.",
      },
    ],
    problemStatement:
      "Multiplayer social deduction games break quickly when simultaneous joins exceed room capacity, secret role assignments leak in shared socket broadcasts, or transient disconnects kick active players mid-round.",
    solution:
      "Architected an authoritative Express + Socket.IO server backed by per-room PostgreSQL advisory locks, secret-filtering presenter projections, and session-token reconnection across a shared TypeScript monorepo.",
    challenges: [
      {
        title: "Eliminating Room Mutation Race Conditions",
        detail:
          "Wrapped read-decide-write room transitions in PostgreSQL pg_advisory_xact_lock transactions, preventing overfilled rooms and duplicate phase triggers without nested lock deadlocks.",
      },
      {
        title: "Zero-Leakage Socket Presenters",
        detail:
          "Separated internal DB state from socket emissions via pure presenter functions that strip a player's own assigned secret character and hidden Mafia identities per recipient.",
      },
      {
        title: "Server-Authoritative Deadline Reconciliation",
        detail:
          "Coupled persisted phase deadlines with in-process RoomTimers and periodic reconcileActiveRooms sweeps so abandoned or restarted timers resolve cleanly.",
      },
    ],
    visibility: "private",
    sourceRepoNote: "Private Repository",
    deployed: false,
  },
  {
    id: "gitquest",
    slug: "gitquest",
    aliasIds: [],
    number: "03",
    chapter: "ACT 03",
    jpLabel: "第03話 // 実践コマンド演習",
    shortName: "GitQuest",
    name: "GitQuest — Learn Git Through Real Practice.",
    category: "DEVELOPER EDUCATION / SANDBOX ENGINEERING",
    filterKey: "edtech",
    layoutVariant: "medium",
    statusLabel: "SANDBOX // FULL-STACK LAB",
    description:
      "An interactive Git learning platform combining guided lessons, interactive challenges, practical exams, live repository visualization, and sandboxed command execution.",
    highlights: [
      "17 progressive levels spanning 64 lessons, 64 challenges & 3 practical exams",
      "Interactive practice terminal with command allowlist, Tab completion & history",
      "Custom SVG DAG commit visualizer with working-tree/index/HEAD strip",
      "34 server-evaluated milestone badges & checkpoint progression in PostgreSQL",
      "Containerized Next.js 16 + Express 5 + Prisma 6 + Docker Compose stack",
    ],
    technologies: [
      { name: "Next.js", icon: <SiNextdotjs />, role: "Interactive Lab UI" },
      { name: "TypeScript", icon: <SiTypescript />, role: "DAG Layout & State" },
      { name: "PostgreSQL", icon: <SiPostgresql />, role: "Repository & Badges" },
      { name: "Prisma", icon: <SiPrisma />, role: "Curriculum Schema" },
      { name: "Express", icon: <SiExpress />, role: "Practice Validator API" },
      { name: "Docker", icon: <FaDocker />, role: "Multi-Service Stack" },
    ],
    visuals: [
      {
        src: "/projects/gitquest-ui.png",
        alt: "GitQuest dark-mode learning interface showing level stats and interactive git commit practice terminal",
        caption: "PRACTICE TERMINAL // GUIDED GIT SEQUENCE & CURRICULUM OVERVIEW",
        cropBottom: true,
        frameTheme: "dark",
      },
    ],
    architecture: [
      {
        layer: "01 // VISUAL LABORATORY UI",
        detail:
          "Next.js 16 + React 19 + Tailwind CSS v4 frontend orchestrating GitTerminal, GraphSvg DAG rendering, ThreeStageVisualizer, and accessible CommitList alternatives.",
      },
      {
        layer: "02 // ALLOWLISTED PRACTICE ENGINE",
        detail:
          "Express 5 backend evaluating fixed command curricula and validating resulting branch refs, staging state, and commit graphs without executing untrusted OS processes.",
      },
      {
        layer: "03 // PERSISTENCE & TELEMETRY",
        detail:
          "PostgreSQL 16 + Prisma 6 tracking per-challenge repository snapshots, practical exam grading, and 34 unlockable badges paired with Firebase identity.",
      },
      {
        layer: "04 // CONTAINER ORCHESTRATION",
        detail:
          "Docker Compose workflow binding the Next.js frontend proxy, Express backend API, and relational database for deterministic local deployment.",
      },
    ],
    problemStatement:
      "Developers struggle to visualize how git reset, rebase, cherry-pick, and branch pointers mutate a commit DAG, while spinning up arbitrary server shells for learners introduces severe RCE and infrastructure overhead.",
    solution:
      "Built GitQuest around an allowlisted guided practice terminal wired to PostgreSQL state validation and a real-time SVG commit graph diffing previous and current repository states.",
    challenges: [
      {
        title: "Safe Command Execution Architecture",
        detail:
          "Designed deterministic allowlist validation inside Express + PostgreSQL instead of spawning unrestricted shell processes, preserving responsive feedback safely.",
      },
      {
        title: "Live Commit Graph Diff Highlighting",
        detail:
          "Built graph-layout.ts to compute multi-branch DAG coordinates and highlight newly introduced commit rings comparing previousGitState to current gitState.",
      },
      {
        title: "Terminal Ergonomics & Accessibility",
        detail:
          "Engineered isolated scroll locking inside GitTerminal (avoiding page jumps), Tab command completion, command explanations, and a semantic CommitList fallback view.",
      },
    ],
    visibility: "private",
    sourceRepoNote: "Private Repository",
    deployed: false,
  },
  {
    id: "devlab",
    slug: "devlab",
    aliasIds: ["devdesk"],
    number: "04",
    chapter: "ACT 04",
    jpLabel: "第04話 // 開発者作業台",
    shortName: "DevLab",
    name: "DevLab — Local-First API & Developer Workbench.",
    category: "DEVELOPER TOOLING / API ENGINEERING",
    filterKey: "devtools",
    layoutVariant: "wide",
    statusLabel: "OPEN SOURCE // SONALSAI/DEVDESK",
    description:
      "A browser-based developer workbench combining API testing, WebSocket/SSE clients, GraphQL exploration, local mock servers, OpenAPI spec import, assertions, and workspace utilities.",
    highlights: [
      "REST, GraphQL __schema explorer, WebSocket & SSE streaming clients",
      "Simulated Local Mock Server with parameterized routes & delay profiles",
      "Zero-eval declarative JSONPath assertions (8 checks) & batch runner",
      "OpenAPI 3.0/3.1 (JSON/YAML), Postman v2.1 & HAR 1.2 import/export",
      "IndexedDB resilience, SHA-256 backup check, 7-locale i18n & ⌘K palette",
    ],
    technologies: [
      { name: "React 19", icon: <FaReact />, role: "Workbench & 15 Tools" },
      { name: "TypeScript", icon: <SiTypescript />, role: "Strict Services & AST" },
      { name: "Vite 8", icon: <SiVite />, role: "Zero-Backend Bundle" },
      { name: "Vitest", icon: <SiVitest />, role: "57 Unit & Interop Specs" },
      { name: "OpenAPI / JSON", icon: <SiJson />, role: "Spec & HAR Interop" },
    ],
    visuals: [
      {
        src: "/projects/devlab-api.png",
        alt: "DevLab (DevDesk) dark mode API Client interface displaying GET request builder, environment selector, query parameter toggles, and shortcuts",
        caption: "API WORKBENCH // DARK MODE CLIENT, ENVIRONMENTS & COMMAND PALETTE",
        cropBottom: false,
        frameTheme: "dark",
      },
    ],
    architecture: [
      {
        layer: "01 // COMMAND-DRIVEN UI SHELL",
        detail:
          "React 19 + Vite 8 cockpit orchestrated via WorkspaceContext, keyboard-first Command Palette (⌘K), lazy tool registry, and native Intl 7-locale i18n.",
      },
      {
        layer: "02 // MULTI-PROTOCOL ENGINE",
        detail:
          "Modular services isolating REST fetch execution, GraphQL query building via live __schema introspection, 500-frame capped WebSockets, and SSE listeners.",
      },
      {
        layer: "03 // ASSERTIONS & MOCKING",
        detail:
          "Deterministic recursive JSONPath assertion evaluator, request chaining, batch runner with P95 latency metrics, and an honest in-browser parameterized mock router.",
      },
      {
        layer: "04 // ZERO-TELEMETRY PERSISTENCE",
        detail:
          "Versioned LocalStorage migrations (v1–v5) backed by IndexedDB emergency storage, Storage Quota Sentinel monitoring, and SHA-256 export checksums.",
      },
    ],
    problemStatement:
      "Traditional desktop API workbenches increasingly demand forced cloud accounts, remote workspace telemetry, and heavy Electron memory footprints just to test endpoints, mock APIs, or convert Postman and HAR traces.",
    solution:
      "Built DevLab (published in source as DevDesk) as a privacy-first browser developer cockpit keeping 100% of environments, tokens, assertions, and mock routes inside the user's own runtime.",
    challenges: [
      {
        title: "Zero-eval Declarative Assertion Parser",
        detail:
          "Engineered recursive AST property traversal for nested JSONPath expressions and Postman dynamic macros without eval() or new Function().",
      },
      {
        title: "Storage Resilience Against Quota Overflow",
        detail:
          "Built LRU request history pruning, IndexedDB overflow fallback (DevDeskEnterpriseDB), and token masking (Bearer/Authorization) in saved logs and backups.",
      },
      {
        title: "Honest Browser Mock Simulation",
        detail:
          "Designed parameterized route matching (/api/v1/users/:id), multi-status scenario toggling, and artificial latency cleanly inside browser boundaries.",
      },
    ],
    visibility: "public",
    sourceRepoNote: "Source repository: sonalsai/DevDesk",
    deployed: true,
    githubUrl: "https://github.com/sonalsai/DevDesk",
    liveUrl: "https://devdesk.sonalsai.site",
  },
  {
    id: "swiftdrop",
    slug: "swiftdrop",
    aliasIds: ["swiftdrop-web"],
    number: "05",
    chapter: "ACT 05",
    jpLabel: "第05話 // 直接転送通信",
    shortName: "SwiftDrop",
    name: "SwiftDrop — Direct P2P Browser File Transfer.",
    category: "PEER-TO-PEER / REAL-TIME WEB",
    filterKey: "realtime",
    layoutVariant: "horizontal",
    statusLabel: "LIVE PRODUCTION // WEBRTC P2P",
    description:
      "A browser-based peer-to-peer file sharing application engineered for direct device-to-device transfers using WebRTC data channels and WebSocket signaling.",
    highlights: [
      "Direct browser-to-browser transfer over WebRTC SCTP binary data channels",
      "16 KB ArrayBuffer chunk streaming via FileReader API with live progress",
      "Lightweight Node.js ws WebSocket server strictly for 6-digit room signaling",
      "Zero cloud file storage — explicit accept/reject consent before byte flow",
    ],
    technologies: [
      { name: "React 19", icon: <FaReact />, role: "Transfer & History UI" },
      { name: "Node.js", icon: <FaNodeJs />, role: "Signaling Runtime" },
      { name: "WebRTC", icon: <SiWebrtc />, role: "SCTP DataChannel P2P" },
      { name: "WebSocket", icon: <TbBrandSocketIo />, role: "SDP / ICE Signaling" },
      { name: "MUI v7", icon: <SiMui />, role: "Responsive Components" },
    ],
    visuals: [
      {
        src: "/projects/swiftdrop-live.png",
        alt: "SwiftDrop live P2P file sharing application showing drag-and-drop sender zone and 6-digit connection code receiver card",
        caption: "LIVE P2P DROPZONE // SENDER QUEUE & 6-DIGIT RECEIVER PAIRING",
        cropBottom: false,
        frameTheme: "light",
      },
    ],
    architecture: [
      {
        layer: "01 // SENDER & RECEIVER UI",
        detail:
          "React 19 + Vite 7 + React Router v7 + Material UI v7 interface managing file dropzones, 6-digit room pairing modals, and local session history.",
      },
      {
        layer: "02 // WEBRTC PEER ENGINE",
        detail:
          "Custom useWebRTC hook orchestrating RTCPeerConnection creation, STUN NAT traversal, offer/answer SDP exchange, and binary ArrayBuffer DataChannels.",
      },
      {
        layer: "03 // WS SIGNALING SERVER",
        detail:
          "Decoupled Node.js HTTP + ws 8.18 server structured with pino logging that coordinates room discovery and ICE relay without touching file bytes.",
      },
      {
        layer: "04 // CHUNKED TRANSFER FLOW",
        detail:
          "Negotiates file-offer metadata first; once the peer emits file-accept, streams 16 KB slices sequentially and reassembles client Blobs on completion.",
      },
    ],
    problemStatement:
      "Moving files directly between laptops or mobile devices often forces uploading private files to intermediaries with size limits, expiring links, and unnecessary latency.",
    solution:
      "Engineered SwiftDrop around ephemeral 6-character rooms where a minimal WebSocket signaling relay establishes direct encrypted browser-to-browser WebRTC DataChannels.",
    challenges: [
      {
        title: "Handling Out-of-Order ICE Candidates",
        detail:
          "Built an explicit iceCandidateQueue inside useWebRTC so trickled network candidates arriving prior to setRemoteDescription buffer safely and flush immediately once ready.",
      },
      {
        title: "Consent-Gated Binary Streaming",
        detail:
          "Decoupled offer metadata from byte streaming using explicit file-offer and file-accept signaling messages before allocating chunked FileReader loops.",
      },
      {
        title: "Reliable Chunk Reassembly Without Server Buffer",
        detail:
          "Standardized fixed 16 KB binary chunks over reliable ordered SCTP channels, tracking exact receivedSize bytes against declared file metadata.",
      },
    ],
    visibility: "public",
    sourceRepoNote: "Source repository: sonalsai/SwiftDrop-Web",
    deployed: true,
    githubUrl: "https://github.com/sonalsai/SwiftDrop-Web",
    liveUrl: "https://swift-drop-web.vercel.app",
  },
];

// ========== PERSONAL STORY ARCS & DOSSIER DATA (NO COMPANY PROJECT DETAILS) ==========
export const dossierEntries = [
  {
    code: "01",
    label: "EXPERIENCE",
    jp: "経歴",
    period: "JUNE 2024 – PRESENT",
    highlight: "Software Engineer — Full Stack",
    meta: "AOT Technologies · Trivandrum, Kerala",
  },
  {
    code: "02",
    label: "LOCATION",
    jp: "拠点",
    period: "KERALA, INDIA",
    highlight: "Thrissur / Trivandrum",
    meta: "IST (UTC+05:30) · Remote & Hybrid Ready",
  },
  {
    code: "03",
    label: "PROJECTS",
    jp: "制作実績",
    period: "WEB · AI · ANDROID",
    highlight: "15+ Personal Builds",
    projects: [
      { id: "devdesk", name: "DevDesk" },
      { id: "swiftdrop-web", name: "SwiftDrop Web" },
      { id: "xlernz", name: "Xlernz" },
      { id: "gitquest", name: "GitQuest" },
      { id: "mangamojo", name: "MangaMojo" },
      { id: "myusiq", name: "MyUsiq" },
    ],
  },
  {
    code: "04",
    label: "EDUCATION",
    jp: "学歴",
    period: "2021 – 2024",
    badge: "CGPA 7.8 / 10",
    highlight: "Diploma in Computer Engineering",
    meta: "Maharaja’s Technological Institute (MTI), Thrissur",
  },
];

export const storyActs = [
  {
    num: "01",
    act: "ACT 01",
    title: "THE ORIGIN",
    jp: "第一幕 // 起点",
    period: "2021 – 2024",
    phase: "FOUNDATION PHASE · MTI, THRISSUR",
    caption:
      "Completed my Diploma in Computer Engineering (7.8 CGPA), mastering Data Structures, Algorithms, core web technologies, and modular software design through hands-on coding.",
  },
  {
    num: "02",
    act: "ACT 02",
    title: "THE AWAKENING",
    jp: "第二幕 // 覚醒",
    period: "2024 – PRESENT",
    phase: "PRODUCTION CRAFT · AOT TECHNOLOGIES",
    caption:
      "Delivered high-velocity production engineering spanning React 19, TypeScript, Python/Flask APIs, PostgreSQL RLS, RBAC security, async pipelines, and DevSecOps.",
  },
  {
    num: "03",
    act: "ACT 03",
    title: "THE EVOLUTION",
    jp: "第三幕 // 進化",
    period: "ONGOING",
    phase: "INDIE BUILDER LAB · 15+ PERSONAL BUILDS",
    caption:
      "Designing and shipping Xlernz, GameHub, GitQuest, DevLab, SwiftDrop, and Android apps with an obsession for speed, usability, and craft.",
  },
];

export const engineeringPillars = [
  {
    num: "01",
    code: "PILLAR 01",
    jp: "技術一 // UI & MOTION",
    annotation: "SPEC // ACCESSIBLE UI & MOTION ARCHITECTURE",
    title: "FRONTEND / UI SYSTEMS",
    stack: [
      "React 19",
      "TypeScript",
      "Next.js",
      "Vite",
      "bpmn-js",
      "i18next",
    ],
    highlights: [
      "TypeScript contracts",
      "lazy-loaded bundles",
      "10-locale",
      "Framer Motion",
      "SVG animations",
    ],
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
    annotation: "SPEC // MULTI-TENANT & EVENT PIPELINES",
    title: "BACKEND / DISTRIBUTED SYSTEMS",
    stack: [
      "Python",
      "Flask",
      "FastAPI",
      "PostgreSQL RLS",
      "Celery",
      "NATS",
      "MCP",
    ],
    highlights: [
      "REST APIs",
      "BPMN 2.0",
      "PostgreSQL Row-Level Security (RLS)",
      "WebRTC",
      "WebSocket",
      "Model Context Protocol (MCP)",
    ],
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
    annotation: "SPEC // CONTAINER HARDENING & ZERO-TRUST",
    title: "SECURITY / DEVSECOPS",
    stack: [
      "Docker",
      "Keycloak (OIDC)",
      "RBAC",
      "HMAC",
      "Grafana",
      "GitHub Actions",
      "uv",
    ],
    highlights: [
      "CVE remediation",
      "scoped RBAC",
      "HMAC-signed",
      "fail-closed authentication",
      "Grafana",
      "uv CI workflows",
    ],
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
    annotation: "SPEC // CROSS-PLATFORM & QUALITY GATES",
    title: "APPLICATION ENGINEERING / PRODUCT DEVELOPMENT",
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "Room",
      "Hilt",
      "Playwright",
      "Vitest",
      "pytest",
    ],
    highlights: [
      "Material 3",
      "Room",
      "Hilt",
      "Vitest",
      "pytest",
      "Playwright",
    ],
    points: [
      "Building offline-first Android applications with Kotlin, Jetpack Compose, Material 3, Room persistence, and Hilt dependency injection.",
      "Shipping interactive learning platforms and local-first developer utilities verified with Vitest, pytest, and Playwright.",
      "Structuring resilient real-time and client-first products around strict type safety, accessibility, and clean engineering fundamentals.",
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
