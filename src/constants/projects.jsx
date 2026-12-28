import { FaDocker, FaReact } from "react-icons/fa";
import { SiExpress, SiFirebase, SiJson, SiMui, SiNextdotjs, SiPostgresql, SiPrisma, SiThreedotjs, SiTypescript, SiVite, SiVitest, SiWebrtc } from "react-icons/si";

// The long story behind each app, shown on its own page. Names and links live in site.js.
export const projects = {
  xlernz: {
    description:
      "A free place to learn how software really works: 11 subjects in three levels, from CPUs to system design and security, with quizzes, exams and badges.",
    highlights: [
      "11 subjects, each with a beginner, an intermediate and an advanced level",
      "169 lesson parts, 977 questions and 753 cited sources",
      "A quick check after every part, and an exam for every level",
      "A badge for each level, and a certificate for all three, that anyone can check online",
      "Start as a guest, or sign in with Google to learn on any device",
      "Installs like an app, and opened lessons still load without a connection",
    ],
    technologies: [
      { name: "Next.js 16", icon: <SiNextdotjs />, role: "Pages built ahead of time" },
      { name: "React 19", icon: <FaReact />, role: "Lessons, checks and exams" },
      { name: "TypeScript", icon: <SiTypescript />, role: "Lesson reader and progress rules" },
      { name: "Firebase", icon: <SiFirebase />, role: "Accounts, progress and badges" },
    ],
    visuals: [
      {
        src: "/projects/xlernz-live.webp",
        width: 1440,
        height: 900,
        alt: "Xlernz home page: the headline Understand the engineering behind everything you build, beside a wall of 11 paper notes, one for each subject",
        caption: "The home page, with a paper note for each of the 11 subjects",
      },
      {
        src: "/projects/xlernz-topic.webp",
        width: 1440,
        height: 900,
        alt: "The Networking topic in Xlernz, with its three levels, a path of five lesson parts and its badge",
        caption: "One topic: its levels, its path and its badge",
      },
      {
        src: "/projects/xlernz-badges.webp",
        width: 1440,
        height: 900,
        alt: "Three hexagon badges for beginner, intermediate and advanced Networking, leading to a sample Certificate of Mastery",
        caption: "Three badges add up to a certificate",
      },
    ],
    architecture: [
      {
        title: "The lessons",
        detail:
          "33 chapters written in Markdown. The build turns them into pages with numbered sources, so every page is ready before anyone opens it.",
      },
      {
        title: "Checks and exams",
        detail:
          "Three quick questions after each part, then an exam of 12 to 16 questions for the level. 75% passes both.",
      },
      {
        title: "Accounts and progress",
        detail:
          "Firebase signs learners in as a guest or with Google. Progress is saved in the browser and synced to Firestore.",
      },
      {
        title: "Badges and certificates",
        detail:
          "Each one has its own ID and a public page to check it. It can be downloaded as a picture or added to LinkedIn.",
      },
    ],
    problemStatement:
      "Engineers often learn frameworks before they learn how CPUs, memory, networks, browsers and databases work underneath. The good explanations are scattered, and few of them check what you understood.",
    solution:
      "Built Xlernz as one path through the core of software engineering. Every chapter cites its sources, every part ends with a check, and every level ends with an exam and a badge.",
    challenges: [
      {
        title: "Keeping 977 questions right",
        detail:
          "A script compares every question bank with its chapter. The tests fail if a part has too few questions, an answer points nowhere or a question appears twice.",
      },
      {
        title: "Guests who keep their progress",
        detail:
          "A guest can start without an email address. When they link a Google account later, their progress moves with them, even if that account already has some.",
      },
      {
        title: "Lessons without a connection",
        detail:
          "A small service worker saves each page as it is opened, with its styles and fonts. New versions still show at once, because the network is always tried first.",
      },
    ],
  },
  gamehub: {
    description:
      "Quick arcade games in the browser: Bingo, Rock Paper Scissors, Padavettu, Kavadi and Kallanum Policeum. Play the computer, or send friends a link.",
    highlights: [
      "Five games, including Padavettu and Kallanum Policeum from Kerala",
      "Play the computer or send friends a link, with no account",
      "Rock Paper Scissors for up to 32 players, as a knockout or a battle royale",
      "A chat in every online room, and a seat that survives a lost connection",
      "Pick a game by how many are playing and how long you have",
    ],
    technologies: [
      { name: "Next.js 14", icon: <SiNextdotjs />, role: "The site and its one server endpoint" },
      { name: "React 18", icon: <FaReact />, role: "Games and rooms" },
      { name: "TypeScript", icon: <SiTypescript />, role: "One set of rules for every game" },
      { name: "Three.js", icon: <SiThreedotjs />, role: "The 3D scenes and pictures" },
      { name: "Firebase", icon: <SiFirebase />, role: "Live online rooms" },
      { name: "Vitest", icon: <SiVitest />, role: "Tests for rules and rooms" },
    ],
    visuals: [
      {
        src: "/projects/gamehub-home.webp",
        width: 1440,
        height: 900,
        alt: "GameHub home page: four large game cards in green, yellow, maroon and orange, a row asking how many are playing, and all five games below",
        caption: "The home page: pick a game, or say how many are playing",
      },
      {
        src: "/projects/gamehub-bingo.webp",
        width: 1440,
        height: 900,
        alt: "The Bingo 5×5 start screen, with a 3D cage full of numbered balls and five balls that spell BINGO",
        caption: "Bingo, with its cage of numbered balls",
      },
      {
        src: "/projects/gamehub-kavadi.webp",
        width: 1440,
        height: 900,
        alt: "The Kavadi start screen, with a green five by five board, coloured coins and a choice of palm seeds or shells",
        caption: "Kavadi, an Indian board game played with palm seeds",
      },
    ],
    architecture: [
      {
        title: "The page players see",
        detail:
          "Next.js and React, with 3D scenes in Three.js. Every button and result is ordinary page content, so the games also work with 3D turned off.",
      },
      {
        title: "Shared rules",
        detail:
          "The rules of every game live in one TypeScript package. The server runs it for online rooms, and the browser runs the same code for games against the computer.",
      },
      {
        title: "Online rooms",
        detail:
          "One endpoint checks each move and saves the room in Firebase Realtime Database, which pushes the change to every player.",
      },
      {
        title: "Tests",
        detail:
          "Vitest covers the rules and the rooms. Playwright plays the games in a real browser, at a phone size and a desktop size.",
      },
    ],
    problemStatement:
      "Friends who want a quick game together usually have to install an app or make accounts first. And if a player's browser is sent everyone's cards, anyone curious enough can look.",
    solution:
      "Built GameHub so a link is enough. The server decides every move, and a player's browser is never sent a card, pick or paper that it should not see.",
    challenges: [
      {
        title: "Two moves at the same moment",
        detail:
          "Every save raises the room's version by one, and a database rule refuses any other number. The second save is refused, loads the room again and repeats.",
      },
      {
        title: "No server left running",
        detail:
          "The first version kept a Socket.IO server and a PostgreSQL database going. Now nothing runs between moves: the room stores its next deadline, and the players' browsers ask for an update when it passes.",
      },
      {
        title: "Keeping secrets secret",
        detail:
          "Bingo cards, unrevealed picks and folded papers are stored apart from the shared room. Each can be read only with that player's own key.",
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
      "A developer toolbox that runs in your browser: 38 everyday tools, an API client, and a place for tasks, notes and snippets. No account and no server.",
    highlights: [
      "38 tools to format, convert, encode, generate and test, nine of them for images",
      "An API client with tabs, checks on the reply and code in several languages",
      "GraphQL, WebSocket and Server-Sent Events, and a mock server for fake routes",
      "Imports and exports Postman collections and HAR files, and reads OpenAPI",
      "Press ⌘K to find any tool, page or saved item",
    ],
    technologies: [
      { name: "React 19", icon: <FaReact />, role: "The tools and pages" },
      { name: "TypeScript", icon: <SiTypescript />, role: "The logic behind each tool" },
      { name: "Vite 8", icon: <SiVite />, role: "A static site, with no server" },
      { name: "Vitest", icon: <SiVitest />, role: "170 tests" },
      { name: "OpenAPI and JSON", icon: <SiJson />, role: "Bringing work in and out" },
    ],
    visuals: [
      {
        src: "/projects/devdesk-tools.webp",
        width: 1440,
        height: 900,
        alt: "DevDesk home page: a search box above everyday tools in groups such as Format and convert, Images, and Encode and decode",
        caption: "The home page, with every tool in its group",
      },
      {
        src: "/projects/devdesk-api.webp",
        width: 1440,
        height: 900,
        alt: "The DevDesk API client after sending a request, with two parameters on the left and a JSON reply with status 200 on the right",
        caption: "A request and its reply in the API client",
      },
    ],
    architecture: [
      {
        title: "The tools",
        detail:
          "One file per tool, loaded only when it is opened. A single list feeds the home page and the search.",
      },
      {
        title: "Sending requests",
        detail:
          "Requests go straight from the browser to the address you type. A request can also call a fake route from the mock server.",
      },
      {
        title: "Saving in the browser",
        detail:
          "Everything is saved in localStorage, with snapshots in IndexedDB before an import or a restore. Two open windows stay in step.",
      },
      {
        title: "Tests",
        detail:
          "170 tests cover the logic behind the tools. GitHub runs them with the lint and the build on every pull request.",
      },
    ],
    problemStatement:
      "Developers paste tokens, data and photos into a different website for every small job, and many API clients ask for an account before the first request.",
    solution:
      "Built DevDesk as one calm place for those jobs. Files you open are read in the browser and never uploaded, and your work is saved on your own computer.",
    challenges: [
      {
        title: "Checking replies without eval",
        detail:
          "Checks on a reply can look deep inside its JSON. A small reader follows the path step by step, so nothing a person types is ever run as code.",
      },
      {
        title: "Keeping secrets out of backups",
        detail:
          "One file decides what counts as a secret. Tokens and passwords are left out of the history and of exported backups, unless you choose to include them.",
      },
      {
        title: "Never losing saved work",
        detail:
          "Older data is converted when the app changes, and a snapshot of it is kept first. Data that can't be read is set aside for download, not overwritten.",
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
