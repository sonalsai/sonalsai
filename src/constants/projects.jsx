import { FaDocker, FaNodeJs, FaReact } from "react-icons/fa";
import { SiExpress, SiFirebase, SiJson, SiMui, SiNextdotjs, SiPostgresql, SiPrisma, SiTypescript, SiVite, SiVitest, SiWebrtc } from "react-icons/si";
import { TbBrandSocketIo } from "react-icons/tb";

// The long story behind each app, shown on its own page. Names and links live in site.js.
export const projects = {
  xlernz: {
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
        src: "/projects/xlernz-live.webp",
        width: 1440,
        height: 900,
        alt: "Xlernz platform hero interface showing the three-ring OrbitMap curriculum visualization across 13 topics",
        caption: "The home page, with its 13 topics on three rings",
      },
      {
        src: "/projects/xlernz-topic.webp",
        width: 1600,
        height: 1000,
        alt: "Xlernz curriculum lanes showing Beginner, Intermediate, and Advanced software engineering tracks",
        caption: "The three tracks: beginner, intermediate and advanced",
      },
    ],
    architecture: [
      {
        title: "The page and its map",
        detail:
          "Next.js 16 (App Router) and React 19 UI featuring a counter-rotating SVG OrbitMap visualizing foundation, core, and advanced engineering rings.",
      },
      {
        title: "Lessons",
        detail:
          "Typed static build pipeline indexing Markdown modules, 93 structured study parts, cited primary references (marked), and multi-part topic exams.",
      },
      {
        title: "Accounts and progress",
        detail:
          "Firebase Authentication supporting frictionless anonymous guest sessions and Google sign-in synced against Firestore mastery state.",
      },
      {
        title: "Badges",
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
        title: "Zero-friction guest-to-account upgrades",
        detail:
          "Designed onboarding around immediate guest learning via Firebase without gated sign-up walls, while persisting topic check progress into verified user profiles.",
      },
      {
        title: "Mapping progressive curricula visually",
        detail:
          "Built the interactive OrbitMap SVG geometry in pure React so inner, middle, and outer mastery rings counter-rotate cleanly while keeping node glyphs upright.",
      },
      {
        title: "Scaling content structure without fragility",
        detail:
          "Maintained strict ordering metadata and cited-source accounting across 13 production topics while refactoring deeper multi-level subject chapters in TypeScript.",
      },
    ],
  },
  gamehub: {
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
        src: "/projects/gamehub-lobby.webp",
        width: 1600,
        height: 1000,
        alt: "GameHub Neo-Arcade portal displaying Who Am I, Bingo 5x5, Mafia, and Rock Paper Scissors rooms",
        caption: "Choosing one of the four games",
      },
      {
        src: "/projects/gamehub-stage.webp",
        width: 1600,
        height: 1000,
        alt: "GameHub Mafia room creation stage featuring charcoal and crimson theming, Night/Day/Vote phases, and customizable role counts",
        caption: "Setting up a room for Mafia",
      },
    ],
    architecture: [
      {
        title: "The page players see",
        detail:
          "Next.js 14 & Tailwind CSS client driven by GameThemeContext to morph surface tokens, ambient glows, and interactive mechanics across four distinct games.",
      },
      {
        title: "Shared rules",
        detail:
          "Pure @whoami/shared workspace validating Zod schemas, bracket tournament matchups, and secret character derangements identically on client and server.",
      },
      {
        title: "Rooms and game state",
        detail:
          "Who Am I? runs inside PostgreSQL + Prisma 5 protected by pg_advisory_xact_lock per room; Bingo, Mafia, and RPS execute in-memory RoomManagers with session reconnection tokens.",
      },
      {
        title: "Tests",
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
        title: "Eliminating room mutation race conditions",
        detail:
          "Wrapped read-decide-write room transitions in PostgreSQL pg_advisory_xact_lock transactions, preventing overfilled rooms and duplicate phase triggers without nested lock deadlocks.",
      },
      {
        title: "Zero-leakage socket presenters",
        detail:
          "Separated internal DB state from socket emissions via pure presenter functions that strip a player's own assigned secret character and hidden Mafia identities per recipient.",
      },
      {
        title: "Server-authoritative deadline reconciliation",
        detail:
          "Coupled persisted phase deadlines with in-process RoomTimers and periodic reconcileActiveRooms sweeps so abandoned or restarted timers resolve cleanly.",
      },
    ],
  },
  gitquest: {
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
        src: "/projects/gitquest-ui.webp",
        width: 1600,
        height: 912,
        alt: "GitQuest dark-mode learning interface showing level stats and interactive git commit practice terminal",
        caption: "The home page, with a practice terminal",
      },
    ],
    architecture: [
      {
        title: "The page learners see",
        detail:
          "Next.js 16 + React 19 + Tailwind CSS v4 frontend orchestrating GitTerminal, GraphSvg DAG rendering, ThreeStageVisualizer, and accessible CommitList alternatives.",
      },
      {
        title: "Checking commands",
        detail:
          "Express 5 backend evaluating fixed command curricula and validating resulting branch refs, staging state, and commit graphs without executing untrusted OS processes.",
      },
      {
        title: "Saved progress",
        detail:
          "PostgreSQL 16 + Prisma 6 tracking per-challenge repository snapshots, practical exam grading, and 34 unlockable badges paired with Firebase identity.",
      },
      {
        title: "Running it all",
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
        title: "Safe command execution architecture",
        detail:
          "Designed deterministic allowlist validation inside Express + PostgreSQL instead of spawning unrestricted shell processes, preserving responsive feedback safely.",
      },
      {
        title: "Live commit graph diff highlighting",
        detail:
          "Built graph-layout.ts to compute multi-branch DAG coordinates and highlight newly introduced commit rings comparing previousGitState to current gitState.",
      },
      {
        title: "Terminal ergonomics and accessibility",
        detail:
          "Engineered isolated scroll locking inside GitTerminal (avoiding page jumps), Tab command completion, command explanations, and a semantic CommitList fallback view.",
      },
    ],
  },
  devlab: {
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
        src: "/projects/devlab-api.webp",
        width: 1600,
        height: 1000,
        alt: "DevLab (DevDesk) dark mode API Client interface displaying GET request builder, environment selector, query parameter toggles, and shortcuts",
        caption: "Writing a request in the API client",
      },
    ],
    architecture: [
      {
        title: "The workbench",
        detail:
          "React 19 + Vite 8 cockpit orchestrated via WorkspaceContext, keyboard-first Command Palette (⌘K), lazy tool registry, and native Intl 7-locale i18n.",
      },
      {
        title: "Sending requests",
        detail:
          "Modular services isolating REST fetch execution, GraphQL query building via live __schema introspection, 500-frame capped WebSockets, and SSE listeners.",
      },
      {
        title: "Checks and mock servers",
        detail:
          "Deterministic recursive JSONPath assertion evaluator, request chaining, batch runner with P95 latency metrics, and an honest in-browser parameterized mock router.",
      },
      {
        title: "Saving in the browser",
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
        title: "Zero-eval declarative assertion parser",
        detail:
          "Engineered recursive AST property traversal for nested JSONPath expressions and Postman dynamic macros without eval() or new Function().",
      },
      {
        title: "Storage resilience against quota overflow",
        detail:
          "Built LRU request history pruning, IndexedDB overflow fallback (DevDeskEnterpriseDB), and token masking (Bearer/Authorization) in saved logs and backups.",
      },
      {
        title: "Honest browser mock simulation",
        detail:
          "Designed parameterized route matching (/api/v1/users/:id), multi-status scenario toggling, and artificial latency cleanly inside browser boundaries.",
      },
    ],
  },
  swiftdrop: {
    description:
      "A file sharing app that sends files straight from one browser to another over WebRTC. No upload, no server to run, and codes that work once, for 10 minutes.",
    highlights: [
      "Files go straight between two browsers, encrypted on the way and never uploaded",
      "No server to run: Firebase introduces the two browsers, then steps aside",
      "6-character codes that work once and expire after 10 minutes",
      "A matching number on both screens before anything is sent",
      "Either side can send, and the receiver accepts or declines each file",
    ],
    technologies: [
      { name: "React 19", icon: <FaReact />, role: "The ticket and its steps" },
      { name: "WebRTC", icon: <SiWebrtc />, role: "Direct, encrypted transfer" },
      { name: "Firebase", icon: <SiFirebase />, role: "Pairing and security rules" },
      { name: "MUI v9", icon: <SiMui />, role: "Theme and buttons" },
      { name: "Vite 8", icon: <SiVite />, role: "Static build" },
    ],
    visuals: [
      {
        src: "/projects/swiftdrop-live.webp",
        width: 1440,
        height: 900,
        alt: "SwiftDrop home page: a ticket with two halves, one to drop a file on and one with six boxes for a code",
        caption: "The home page: drop a file, or enter a code",
      },
      {
        src: "/projects/swiftdrop-code.webp",
        width: 1440,
        height: 900,
        alt: "The ticket torn in two: the sender keeps the half with the file name, and the other half shows the code 7KQ 2MX",
        caption: "The ticket tears in two, and the other person gets the half with the code",
      },
      {
        src: "/projects/swiftdrop-match.webp",
        width: 1440,
        height: 900,
        alt: "The number 856 110 across both halves of the ticket, with a button that says: It matches, send the file",
        caption: "Both screens show the same number before the file is sent",
      },
    ],
    architecture: [
      {
        title: "The ticket",
        detail:
          "React 19 and Material UI v9. The left half is your device and the right half is theirs. The barcode across both is the progress bar.",
      },
      {
        title: "Finding each other",
        detail:
          "A short-lived record in Firebase Realtime Database carries the connection details. Each visitor signs in anonymously, and security rules allow one sender and one guest per code.",
      },
      {
        title: "The direct connection",
        detail:
          "WebRTC opens an encrypted data channel between the two browsers. As soon as it is open, the record is deleted and the code stops working.",
      },
      {
        title: "Sending in pieces",
        detail:
          "The file is read 1 MB at a time and sent in 16 KB pieces. The receiver accepts it first, and a file that arrives too short or too long is thrown away.",
      },
    ],
    problemStatement:
      "Moving a file between two devices often means uploading it to someone else's server first, with size limits, links that expire and a copy left behind.",
    solution:
      "Built SwiftDrop so the file is only ever on the two devices. Firebase only introduces the browsers, both people check a matching number, and the file crosses over a direct WebRTC connection.",
    challenges: [
      {
        title: "Removing the server",
        detail:
          "The first version paired devices through a Node.js WebSocket server. Firebase replaced it, so the checks on who may use a code now live in database security rules, with tests of their own.",
      },
      {
        title: "Knowing who joined",
        detail:
          "Both browsers work out the same six-digit number from their encryption certificates. Until the sender confirms that it matches, nothing from the other side counts.",
      },
      {
        title: "Large files without filling the memory",
        detail:
          "Browsers fail once about 16 MB is waiting to be sent, so sending pauses at 4 MB and goes on below 1 MB. The receiver packs every 32 MB away, where Chrome can keep it on disk.",
      },
    ],
  },
};
