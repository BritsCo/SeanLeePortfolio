export const PROFILE = {
  name: "Sean-Lee Brits",
  role: "Software developer",
  headline: "Software Developer building offline-first Android apps, sync engines and GIS tools for field teams",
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
    icon: "offline",
    title: "Offline-first mobile",
    text: "Android apps that stay fully usable with no signal, so field teams never lose work or wait on a network.",
    stack: ["Java", "Kotlin", "React Native"],
  },
  {
    icon: "sync",
    title: "Sync engines",
    text: "Synchronisation between local SQLite stores and the cloud that gets data back safely once a device reconnects.",
    stack: ["SQLite", "Sync queues", "REST"],
  },
  {
    icon: "gis",
    title: "GIS and location",
    text: "Maps, site boundaries, geofencing and cached map tiles for audits that happen at real places.",
    stack: ["GIS", "Geofencing", "Tile caching"],
  },
  {
    icon: "api",
    title: "APIs and reporting",
    text: "REST APIs that receive field data and power real-time reporting for the people who need the results.",
    stack: ["Node.js", "C# and .NET", "Spring Boot"],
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
