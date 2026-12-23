export type ProjectCategory =
  | "Android"
  | "React Native"
  | "Web"
  | "Kotlin"
  | "PowerApps";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  status: string;
  tagline: string;
  summary: string;
  organisation?: string;
  role: string;
  platform: string;
  confidential?: boolean;
  /** Private repository, but the code can be shown to anyone who asks by email. */
  sourceOnRequest?: boolean;
  /** Set for adults-only projects. Shows an 18+ label in lists and this text on the case study. */
  adultsOnly?: string;
  featured?: boolean;
  metrics?: { value: string; label: string }[];
  overview: string[];
  challenge?: string;
  built: string[];
  note?: string;
  stack: string[];
  links?: { label: string; url: string; kind: "live" | "github" }[];
  /** Portrait phone screenshots, shown in device frames. */
  screenshots?: any[];
  /** Heading beside the screenshots. Defaults to "In the field". */
  screensTitle?: string;
  /** Landscape image, shown in a browser frame / card cover. */
  cover?: any;
  coverFit?: "cover" | "contain";
  coverBg?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "dpw",
    title: "DPW Assets",
    category: "Android",
    status: "In production",
    tagline: "Offline-first field audit app for government infrastructure.",
    summary:
      "Tablet app used by field teams to audit government infrastructure across 2,000+ sites, with a custom sync engine, GIS mapping and geofencing that all work with no signal.",
    organisation: "A government client, through Skydroids",
    role: "Software Developer",
    platform: "Android tablets",
    confidential: true,
    featured: true,
    metrics: [
      { value: "2,000+", label: "Sites audited" },
      { value: "100%", label: "Usable offline" },
      { value: "20+", label: "Offline-first apps in the family" },
    ],
    overview: [
      "DPW Assets is one of 20+ offline-first Android applications I've built for large-scale government infrastructure audits. Field teams use it to capture detailed information about facilities and sites across more than 2,000 locations.",
      "The app is designed around one rule: the device is the source of truth. Every capture is stored locally first and synchronised with the server when a connection becomes available.",
    ],
    challenge:
      "Audits happen on-site, often in areas with weak or no mobile connectivity. The app has to let teams find the right site, capture structured audit data, view maps and move on, with no internet and no risk of losing work.",
    built: [
      "A custom sync engine that queues captured records locally and pushes them to the server when connectivity returns",
      "SQLite local storage so every screen and workflow runs fully offline",
      "GIS mapping of facilities and site boundaries, with map tile caching for use without signal",
      "Geofencing around audit sites",
      "Structured audit questionnaires for consistent data capture across teams",
      "A tablet-first interface designed for the devices field teams actually carry",
    ],
    note: "Some interface elements look oversized in phone screenshots because the app is designed for the tablets used by field teams.",
    stack: ["Android", "Java", "SQLite", "GIS", "Geofencing", "Offline sync", "REST APIs"],
    screenshots: [
      require("../assets/images/DPW/login.jpg"),
      require("../assets/images/DPW/map1.jpg"),
      require("../assets/images/DPW/q1.jpg"),
      require("../assets/images/DPW/q2.jpg"),
      require("../assets/images/DPW/q3.jpg"),
      require("../assets/images/DPW/q4.jpg"),
      require("../assets/images/DPW/sync.jpg"),
    ],
  },
  {
    id: "csos",
    title: "CSOS",
    category: "Android",
    status: "In production",
    tagline: "Capturing 4,000+ community schemes in the field, offline.",
    summary:
      "Android app for auditing CSOS schemes on-site. Works fully offline, maps each scheme and syncs to the cloud. More than 4,000 schemes captured so far.",
    organisation: "An enterprise client, through Skydroids",
    role: "Software Developer",
    platform: "Android",
    confidential: true,
    featured: true,
    metrics: [
      { value: "4,000+", label: "Schemes audited" },
      { value: "Offline", label: "Capture, then sync" },
    ],
    overview: [
      "CSOS is an Android application built to capture information about CSOS schemes during on-site audits. More than 4,000 schemes have been audited with it.",
      "Like the other apps in this family, it's offline-first: auditors capture everything on the device, and the app syncs to the cloud once they're back in coverage.",
    ],
    challenge:
      "Thousands of schemes, spread across many locations, each needing accurate structured data and a precise location. It had to be reliable enough that auditors never think about connectivity.",
    built: [
      "Offline data capture backed by a local SQLite database",
      "Cloud synchronisation of captured audits once a connection is available",
      "Map views for locating schemes and their boundaries",
      "Geofencing around scheme locations",
      "Question-driven audit flows for consistent, structured data",
    ],
    note: "Although not a government project, CSOS is protected under client confidentiality agreements, so source code can't be shared.",
    stack: ["Android", "Java", "SQLite", "GIS", "Geofencing", "Offline sync"],
    screenshots: [
      require("../assets/images/CSOS/login.jpg"),
      require("../assets/images/CSOS/map1.jpg"),
      require("../assets/images/CSOS/map2.jpg"),
      require("../assets/images/CSOS/map3.jpg"),
      require("../assets/images/CSOS/q1.jpg"),
      require("../assets/images/CSOS/q2.jpg"),
      require("../assets/images/CSOS/q3.jpg"),
      require("../assets/images/CSOS/sync.jpg"),
    ],
  },
  {
    id: "kotlin-db",
    title: "KotlinDB",
    category: "Kotlin",
    status: "Open source",
    tagline: "A database engine written from scratch in pure Kotlin.",
    summary:
      "A small, fast database written from the ground up in pure Kotlin, with no database libraries. Built to understand how storage engines really work.",
    role: "Sole developer",
    platform: "JVM",
    featured: true,
    overview: [
      "After years of building on top of SQLite, I wanted to understand what actually happens underneath. KotlinDB is a database written from scratch in pure Kotlin.",
      "It's intentionally small and quick, and currently supports the core CRUD operations. It's an ongoing project I use to explore database internals.",
    ],
    built: [
      "A storage layer written from scratch in pure Kotlin",
      "Create, read, update and delete operations",
      "A small, fast core designed to grow feature by feature",
    ],
    stack: ["Kotlin", "JVM", "Database internals"],
    links: [
      { label: "View source", url: "https://github.com/SeanBritsDev/KotlinDb", kind: "github" },
    ],
    cover: require("../assets/images/Kotlin/KotlinDb.png"),
    coverFit: "contain",
    coverBg: "#FFFFFF",
  },
  {
    id: "file-alchemy",
    title: "File Alchemy",
    category: "Web",
    status: "Open source experiment",
    tagline: "Any file in, a playable video out, and back again byte for byte.",
    summary:
      "A browser app that turns any file into a playable video, then turns that video back into the original file, verified byte for byte. Built to see if I could make data survive a video pipeline.",
    role: "Sole developer",
    platform: "Web (Chromium browsers)",
    featured: true,
    metrics: [
      { value: "100%", label: "Byte-exact round trips" },
      { value: "3", label: "Integrity layers" },
      { value: "0", label: "Servers involved" },
    ],
    overview: [
      "File Alchemy stores a file inside the pixels of a video. The video doesn't describe the file, it is the file: every byte becomes coloured cells in the frames, and the decoder reads them back out.",
      "Everything runs in the browser, with no server, using WebCodecs to write and read real H.264 video. Every decode ends with a SHA-256 check against the original, so a recovered file is either proven identical or reported as damaged.",
    ],
    challenge:
      "Video is built to look right, not to keep exact data. Encoders compress, subsample colour, blur edges and drop frames, and a naive pixel encoding falls apart under any of that. Making the bytes survive meant measuring what H.264 actually does to the frames and designing the format around it.",
    built: [
      "A 4-colour cell format (black, blue, white and red) aligned to H.264's 16px macroblocks, with colours ordered so the likeliest misread costs one bit, not two",
      "Reed-Solomon error correction written from scratch over GF(256), interleaved across each frame",
      "Three integrity layers: Reed-Solomon repairs damage, CRC-32 catches what it can't, SHA-256 verifies the final file",
      "Self-locating records, so shuffled frames don't matter and dropped frames leave named gaps instead of silent corruption",
      "A registration ring in every frame, so a downscaled video still decodes",
      "A corruption simulator and test suite covering blur, noise, colour shifts, a 50% downscale and destroyed regions",
    ],
    note: "The videos are far bigger than the files, on purpose: 100 KB becomes about 21 MB, and this site's 506 KB CV becomes 1,758 frames. It trades size for recoverability. It was an experiment to see if I could do it, not a compression tool.",
    stack: ["JavaScript", "React", "WebCodecs", "Web Workers", "Reed-Solomon", "H.264 / MP4"],
    links: [
      { label: "View source", url: "https://github.com/SeanBritsDev/FileAlchemy", kind: "github" },
    ],
    cover: require("../assets/images/filealchemy/frame.jpg"),
    coverBg: "#000000",
  },
  {
    id: "lorebound",
    title: "Lorebound",
    category: "React Native",
    status: "Live",
    tagline: "Interactive stories told by an AI that runs entirely on your device.",
    summary:
      "An adults-only interactive story app where the AI storyteller runs on the player's own device, with no accounts and no server. Built around keeping a small model consistent over very long stories.",
    role: "Sole developer",
    platform: "Web (WebGPU), with Android & iOS builds",
    sourceOnRequest: true,
    adultsOnly:
      "Lorebound is for adults only. It runs unrestricted AI models, so stories can include explicit sexual, violent and vulgar content. The screenshots here are from its family-friendly tutorial.",
    featured: true,
    metrics: [
      { value: "0", label: "Servers involved" },
      { value: "200+", label: "Turns in a soak test" },
    ],
    overview: [
      "Lorebound is an interactive story app in the spirit of AI Dungeon. You build a world and its characters, then play the main character while an AI narrates everything around you.",
      "The AI runs on the player's device: through WebGPU in the browser, and llama.cpp in the native builds. You download a model once, then play offline. There are no accounts, and stories are never uploaded.",
    ],
    challenge:
      "A model small enough to run on a phone or in a browser tab only sees a few thousand words at a time, and it forgets, contradicts itself and speaks for the player. Keeping a story straight for hundreds of turns had to be solved in code, not left to the model.",
    built: [
      "On-device AI on two runtimes: WebLLM on WebGPU for the web, llama.cpp for Android and iOS",
      "A long-term memory that picks which facts, promises and injuries matter to the current scene, and never trims the key ones",
      "An inventory that only accepts a model's changes when the story text backs them up",
      "Checks on every reply before it's shown, so the narrator can't speak, act or decide for the player",
      "Planned plots the narrator can't spoil, because it only ever sees the current beat",
      "Dice checks rolled by the app rather than the AI, and read-aloud voices for each character",
      "A soak-test harness that plays 200+ turn stories and asks about details planted 100 or more turns earlier",
    ],
    stack: ["React Native", "Expo", "TypeScript", "WebGPU", "WebLLM", "llama.cpp", "On-device AI"],
    links: [{ label: "Visit live site", url: "https://lore-bound.netlify.app/", kind: "live" }],
    screensTitle: "Inside the app",
    screenshots: [
      require("../assets/images/lorebound/opening.jpg"),
      require("../assets/images/lorebound/dialogue.jpg"),
      require("../assets/images/lorebound/memory.jpg"),
      require("../assets/images/lorebound/story.jpg"),
      require("../assets/images/lorebound/world.jpg"),
      require("../assets/images/lorebound/age-gate.jpg"),
    ],
  },
  {
    id: "custom-forms",
    title: "Custom Forms",
    category: "React Native",
    status: "In development",
    tagline: "Dynamic forms, calendars and maps in one React Native app.",
    summary:
      "A React Native and Expo app for building and filling in dynamic forms, with workspaces, a calendar, conditional form logic with validation, and maps.",
    organisation: "Skydroids",
    role: "Software Developer",
    platform: "iOS & Android (Expo)",
    confidential: true,
    featured: true,
    overview: [
      "Custom Forms is a React Native application currently in development, built for dynamic form creation and data collection.",
      "Rather than hard-coding every audit, forms are defined dynamically, so new data-collection workflows don't need a new app release.",
    ],
    built: [
      "Workspaces for organising forms and teams",
      "Dynamically rendered forms with conditional fields and validation",
      "Calendar screen for scheduling work",
      "Maps integration for location-based data",
      "Authentication flow",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Maps", "Forms"],
    screenshots: [
      require("../assets/images/garta/workspaces.jpg"),
      require("../assets/images/garta/form.jpg"),
      require("../assets/images/garta/calendar.jpg"),
      require("../assets/images/garta/map.jpg"),
      require("../assets/images/garta/login.jpg"),
    ],
  },
  {
    id: "school-ict-audit",
    title: "School ICT Audit",
    category: "PowerApps",
    status: "Delivered",
    tagline: "Data-collection apps for a 488-school audit across Gauteng.",
    summary:
      "Two Microsoft PowerApps built on contract and used to audit 488 schools across Gauteng, enabling structured data collection and reporting.",
    organisation: "Professional Mobile Mapping",
    role: "Software Developer (Contract)",
    platform: "Microsoft PowerApps",
    confidential: true,
    metrics: [
      { value: "488", label: "Schools audited" },
      { value: "2", label: "Apps delivered" },
    ],
    overview: [
      "I was contracted by Professional Mobile Mapping to develop two Microsoft PowerApps for a large-scale audit of 488 schools across Gauteng.",
      "The apps gave field teams a structured way to collect data about education infrastructure, and gave stakeholders consistent data to report on.",
    ],
    challenge:
      "Hundreds of schools, multiple field teams, and a client requirement to deliver on the Microsoft PowerApps platform. The apps had to produce clean, comparable data across the whole province.",
    built: [
      "Two PowerApps covering the audit's data-collection workflows",
      "Structured forms for consistent capture across 488 schools",
      "Data output that supported reporting on education infrastructure",
    ],
    note: "Using PowerApps was a mandatory project requirement set by the client.",
    stack: ["PowerApps", "Microsoft 365", "Data collection"],
    screenshots: [
      require("../assets/images/ICT/ict1.jpeg"),
      require("../assets/images/ICT/ict2.jpeg"),
      require("../assets/images/ICT/ict3.jpeg"),
    ],
  },
  {
    id: "arcnote",
    title: "ArcNote",
    category: "Web",
    status: "Live, early project",
    tagline: "Linked notes, with a graph view of how ideas connect.",
    summary:
      "One of my earlier web apps: notes that link to each other, with a visual view of how they connect. Still live, though the source code has since been lost.",
    role: "Sole developer",
    platform: "Web",
    overview: [
      "ArcNote is a web application for connected note-taking. You create notes, link them to each other, and explore the web of connections between them.",
      "It was one of my first React and TypeScript projects. It's still up and running, and it's a fair marker of where I started: simple next to what I build now.",
    ],
    note: "The source code for ArcNote was lost, so there's no repository to share. The live site still works.",
    built: [
      "Note creation and editing",
      "Linking between notes",
      "A visual view of the web of connected notes",
    ],
    stack: ["React", "TypeScript", "Netlify"],
    links: [{ label: "Visit live site", url: "https://arcnote.netlify.app/", kind: "live" }],
    cover: require("../assets/images/arc/arc.png"),
  },
  {
    id: "studio-mireille",
    title: "Studio Mireille",
    category: "Web",
    status: "Live",
    tagline: "An editorial website for a creative studio.",
    summary:
      "A fully responsive creative studio website focused on visual storytelling, smooth transitions and a refined editorial look.",
    role: "Sole developer",
    platform: "Web",
    overview: [
      "Studio Mireille is a fully responsive website that showcases a creative studio's work in a cinematic, editorial style.",
      "Each section was crafted to guide visitors through the portfolio, with a structure ready for the client to update content on their own.",
    ],
    challenge:
      "Getting smooth, scroll-based animation while keeping performance good on mobile devices.",
    built: [
      "Responsive editorial layouts",
      "Smooth transitions and scroll-based animation",
      "A content structure the client can update themselves",
    ],
    stack: ["React", "CSS animation", "Responsive design", "Netlify"],
    links: [{ label: "Visit live site", url: "https://studio-mireille.netlify.app/", kind: "live" }],
    cover: require("../assets/images/mimi/mireillesA.jpg"),
  },
];

export const CATEGORIES: ProjectCategory[] = [
  "Android",
  "React Native",
  "Web",
  "Kotlin",
  "PowerApps",
];

export function getProject(id?: string) {
  return PROJECTS.find((p) => p.id === id);
}

/** Old links used `?title=DPW`; keep them working. */
export const LEGACY_IDS: Record<string, string> = {
  DPW: "dpw",
  CSOS: "csos",
  PA: "school-ict-audit",
  RN: "custom-forms",
  "Studio Mireille": "studio-mireille",
};
