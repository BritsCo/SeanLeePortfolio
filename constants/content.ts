export const PROFILE = {
  name: "Sean-Lee Brits",
  role: "Software Developer",
  location: "Klerksdorp, North West, South Africa",
  email: "seanleebrits@gmail.com",
  phone: "060 750 7896",
  phoneIntl: "+27607507896",
  linkedin: "https://www.linkedin.com/in/sean-lee-brits-5256bb185/",
  linkedinHandle: "sean-lee-brits",
  github: "https://github.com/SeanBritsDev",
  githubHandle: "SeanBritsDev",
  careerStart: new Date(2021, 6, 1),
};

export function yearsExperience() {
  const ms = Date.now() - PROFILE.careerStart.getTime();
  return Math.max(1, Math.floor(ms / (365.25 * 24 * 60 * 60 * 1000)));
}

export const STATS = [
  { value: `${yearsExperience()}+`, label: "Years building production software" },
  { value: "20+", label: "Offline-first Android apps shipped" },
  { value: "2,000+", label: "Government sites audited with my apps" },
  { value: "4,000+", label: "CSOS schemes captured in the field" },
];

export const CAPABILITIES = [
  {
    icon: "wifi-off",
    title: "Offline-first mobile",
    text: "Android apps that stay fully usable with no signal, so field teams never lose work or wait on a network.",
    stack: "Java · Kotlin · React Native",
  },
  {
    icon: "refresh-cw",
    title: "Sync engines & data",
    text: "Custom synchronisation between local SQLite stores and the cloud, built to get data back safely once devices reconnect.",
    stack: "SQLite · Sync queues · REST",
  },
  {
    icon: "map",
    title: "GIS & location",
    text: "Maps, site boundaries, geofencing and cached map tiles for audits happening at real physical locations.",
    stack: "GIS · Geofencing · Tile caching",
  },
  {
    icon: "server",
    title: "APIs & backend",
    text: "REST APIs that collect field data and power real-time reporting for the people who need the results.",
    stack: "Node.js · C# / .NET · Spring Boot",
  },
] as const;

export const EXPERIENCE = [
  {
    company: "Skydroids",
    location: "Bryanston, Gauteng",
    role: "Software Developer",
    period: "Jul 2021 — Present",
    current: true,
    summary:
      "Building the mobile and backend systems behind large-scale field audits for government and enterprise clients.",
    highlights: [
      "Designed and deployed 20+ offline-first Android applications with custom synchronisation engines",
      "Apps used in large-scale government audits across 2,000+ sites and 4,000+ CSOS schemes",
      "Developed REST APIs in Node.js, C# and Spring Boot for real-time reporting",
      "Building React Native applications for dynamic form creation and data collection",
      "Refactored legacy modules to improve performance, maintainability and UX",
    ],
  },
  {
    company: "Professional Mobile Mapping",
    location: "Klerksdorp, North West",
    role: "Software Developer (Contract)",
    period: "Oct 2022 — Feb 2023",
    current: false,
    summary:
      "Contracted to deliver the data-collection tooling for a province-wide school infrastructure audit.",
    highlights: [
      "Developed two Microsoft PowerApps used in an audit of 488 schools across Gauteng",
      "Enabled structured data collection and reporting for education infrastructure assessments",
    ],
  },
];

export const SKILL_GROUPS = [
  { label: "Languages", icon: "code", items: ["TypeScript", "JavaScript", "Java", "Kotlin", "C#", "Python"] },
  { label: "Mobile", icon: "smartphone", items: ["Android", "React Native", "Expo", "Offline sync", "Geofencing"] },
  { label: "Frontend", icon: "layout", items: ["React", "Angular", "Thymeleaf", "Sass", "Bootstrap"] },
  { label: "Backend", icon: "server", items: ["Node.js", "Spring Boot", ".NET", "REST APIs"] },
  { label: "Data & GIS", icon: "database", items: ["SQLite", "GIS mapping", "Map tile caching"] },
  { label: "Cloud & tools", icon: "cloud", items: ["Azure", "AWS", "Git", "PowerApps"] },
] as const;

export const EDUCATION = {
  title: "NQF Level 4–6 in Information Technology",
  focus: "System & Database Development",
  school: "CTU Training Solutions",
  period: "2020 — 2022",
};

export const CERTIFICATIONS = [
  "The Complete JavaScript Course 2025: From Zero to Expert!",
  "Understanding TypeScript",
  "Angular – The Complete Guide",
  "Complete Kotlin Development Masterclass",
  "Learn and Understand NodeJS (V8, Express, MERN/PERN & more)",
  "Spring Boot 3 Thymeleaf Real-Time Web Application",
  "Ionic – Build iOS, Android & Web Apps with Ionic & Angular",
  "Bootstrap 5 From Scratch | Build 5 Modern Websites",
  "The Sass Course! Learn Sass for Real-World Websites",
];
