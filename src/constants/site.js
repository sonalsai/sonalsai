export const SITE_URL = "https://sonalsai.vercel.app";
export const EMAIL = "sonalsai777@gmail.com";
export const WORKS = "https://sonalsai-works.vercel.app";
export const GITHUB = "https://github.com/sonalsai";
export const LINKEDIN = "https://linkedin.com/in/sonalsai";
export const CV = "/SonalSai_Full_Stack_Developer_Resume.pdf";

/** The page colour while no app is chosen. Each app brings its own. */
export const BASE_GROUND = "#e9edf0";

/**
 * In the order the 3D models stand (see scene/models.js). No codeUrl means the code is private.
 * `search` follows the name in the page title: keep the two under 46 letters, or Google cuts them off.
 */
export const apps = [
  {
    slug: "xlernz",
    aliases: [],
    name: "Xlernz",
    tagline: "Learn how software really works.",
    search: "Learn software engineering basics",
    category: "EducationalApplication",
    ground: "#a8b5a2",
    says: "A free place to learn the engineering behind everything you build: read, check yourself, pass, earn the badge.",
    about:
      "Its 11 subjects go round on three rings, one for each level, up to the badge on top. Inside are 169 lesson parts and 977 questions.",
    liveUrl: "https://xlernz.vercel.app",
  },
  {
    slug: "gamehub",
    aliases: [],
    name: "GameHub",
    tagline: "Quick games with friends, or against the computer.",
    search: "Multiplayer party games online",
    category: "GameApplication",
    ground: "#ffe14d",
    says: "Five quick games in the browser: Bingo, Rock Paper Scissors, Padavettu, Kavadi and Kallanum Policeum.",
    about:
      "Play the computer or send friends a link, with no account. The server decides every move, so nobody can peek at a card.",
    liveUrl: "https://gamehub-home.vercel.app",
  },
  {
    slug: "gitquest",
    aliases: [],
    name: "GitQuest",
    tagline: "Learn Git through real practice.",
    search: "Learn Git through real practice",
    category: "EducationalApplication",
    ground: "#ffc07a",
    says: "Learn Git by doing it. Type a real command and watch the branches move.",
    about:
      "17 levels, 64 lessons, 64 challenges and 3 exams. Every command is checked against an allowed list, so practice is safe.",
    liveUrl: "https://gitquest-devlab.vercel.app",
  },
  {
    slug: "devlab",
    aliases: ["devdesk"],
    name: "DevDesk",
    tagline: "A developer toolbox that runs in your browser.",
    search: "API client and developer tools",
    category: "DeveloperApplication",
    alternateName: "DevLab",
    ground: "#a3c1ff",
    says: "38 everyday tools, an API client, and a place for your tasks, notes and snippets. No account, no server.",
    about:
      "Like the bars in the model, a request goes in and a reply comes back. Everything you save stays in your browser.",
    liveUrl: "https://devdesk.sonalsai.site",
    codeUrl: "https://github.com/sonalsai/DevDesk",
  },
  {
    slug: "swiftdrop",
    aliases: ["swiftdrop-web"],
    name: "SwiftDrop",
    tagline: "Send files straight from one browser to another.",
    search: "Browser-to-browser file sharing",
    category: "UtilitiesApplication",
    ground: "#1457d9",
    dark: true, // so the words on it are white
    says: "Send a file straight from one device to another. Share a code, check that the numbers match, and it goes.",
    about:
      "No server to run: Firebase introduces the two browsers, then the file crosses over WebRTC. Every code works once.",
    liveUrl: "https://swift-drop-web.vercel.app",
    codeUrl: "https://github.com/sonalsai/SwiftDrop-Web",
  },
];

export const findApp = (slug) =>
  apps.findIndex((app) => app.slug === slug || app.aliases.includes(slug));

export const history = [
  {
    title: "Software Engineer, AOT Technologies",
    text: "June 2024 to now, Trivandrum. Python services, React interfaces, workflow diagrams and the security around them.",
  },
  {
    title: "Diploma in Computer Engineering",
    text: "2021 to 2024, Maharaja’s Technological Institute, Thrissur. Data structures, algorithms, databases and web development. CGPA 7.8 out of 10.",
  },
  {
    title: "15+ personal builds",
    text: "For the web, with AI and for Android. Always learning. Always building. Never settling.",
  },
];

export const skills = [
  {
    title: "What you see",
    items: "React 19, TypeScript, Next.js, Vite, Framer Motion, Anime.js, bpmn-js and dmn-js diagrams, i18next in 10 languages, Kotlin with Jetpack Compose, Room and Hilt",
  },
  {
    title: "What it runs on",
    items: "Python, Flask, FastAPI, Node.js, PostgreSQL with row-level security, Alembic, Celery, NATS, SpiffWorkflow, WebSockets, WebRTC, Model Context Protocol",
  },
  {
    title: "What keeps it safe",
    items: "Keycloak with OpenID Connect, role-based access, HMAC-signed events, hardened Docker images, Grafana, Flower, Nginx",
  },
  {
    title: "What proves it works",
    items: "Playwright, Vitest, pytest, ruff, ESLint, Postman, GitHub Actions, uv",
  },
];

export const accessRequest = (name) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(`Repository Access Request — ${name}`)}&body=${encodeURIComponent(
    `Hi Sonal,\n\nI saw "${name}" on your portfolio and would love to request access to review the repository or see a walkthrough.\n\nName / Organization:\nGitHub Username:`
  )}`;
