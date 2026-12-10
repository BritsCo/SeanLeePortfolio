export const PROFILE = {
  name: "Sean-Lee Brits",
  role: "Software developer",
  headline: "Software Developer building mobile apps, web tools and the backends behind them",
  location: "Klerksdorp, South Africa",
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

export const CAPABILITIES = [
  {
    icon: "mobile",
    title: "Mobile apps",
    text: "Android and React Native apps people rely on every day, built to keep working even when the signal drops.",
    stack: ["Kotlin", "Java", "React Native"],
  },
  {
    icon: "web",
    title: "Web apps",
    text: "Fast, responsive sites and web apps, from marketing pages to internal tools and dashboards.",
    stack: ["React", "TypeScript", "Angular"],
  },
  {
    icon: "api",
    title: "APIs and data",
    text: "REST APIs, databases and sync that move data between devices, servers and the people who report on it.",
    stack: ["Node.js", "C# and .NET", "Spring Boot"],
  },
  {
    icon: "gis",
    title: "Maps and location",
    text: "Maps, boundaries and geofencing for apps that need to know where things are.",
    stack: ["GIS", "Geofencing", "SQLite"],
  },
] as const;

export const EXPERIENCE = [
  {
    company: "Skydroids",
    location: "Bryanston, Gauteng",
    role: "Software Developer",
    period: "Jul 2021 - Present",
    current: true,
    summary:
      "I build the mobile and backend systems behind large-scale field audits for government and enterprise clients.",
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
    period: "Oct 2022 - Feb 2023",
    current: false,
    summary: "I delivered the data-collection apps for a province-wide audit of school infrastructure.",
    highlights: [
      "Developed two Microsoft PowerApps used in an audit of 488 schools across Gauteng",
      "Enabled structured data collection and reporting for education infrastructure assessments",
    ],
  },
];

export const SKILL_GROUPS = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "Java", "Kotlin", "C#", "Python"] },
  { label: "Mobile", items: ["Android", "React Native", "Expo", "Offline sync", "Geofencing"] },
  { label: "Frontend", items: ["React", "Angular", "Thymeleaf", "Sass", "Bootstrap"] },
  { label: "Backend", items: ["Node.js", "Spring Boot", ".NET", "REST APIs"] },
  { label: "Data and GIS", items: ["SQLite", "GIS mapping", "Map tile caching"] },
  { label: "Cloud and tools", items: ["Azure", "AWS", "Git", "PowerApps"] },
];

export const EDUCATION = {
  title: "NQF Level 4-6 in Information Technology",
  focus: "System and Database Development",
  school: "CTU Training Solutions",
  period: "2020-2022",
};

export const CERTIFICATIONS = [
  "The Complete JavaScript Course 2025: From Zero to Expert!",
  "Understanding TypeScript",
  "Angular - The Complete Guide",
  "Complete Kotlin Development Masterclass",
  "Learn and Understand NodeJS (V8, Express, MERN/PERN & more)",
  "Spring Boot 3 Thymeleaf Real-Time Web Application",
  "Ionic - Build iOS, Android & Web Apps with Ionic & Angular",
  "Bootstrap 5 From Scratch | Build 5 Modern Websites",
  "The Sass Course! Learn Sass for Real-World Websites",
];
