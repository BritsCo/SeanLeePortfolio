import Head from "expo-router/head";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import React, { useRef } from "react";
import { FieldStory } from "../components/FieldStory";
import { CvDownload } from "../components/CvDownload";
import { GitHubRepos } from "../components/GitHubRepos";
import { ArrowRight, ArrowUpRight, DeviceMobile, EnvelopeSimple, Layout, MapPin, MapTrifold, Plugs } from "../components/Icon";
import { KineticName } from "../components/KineticName";
import { CountUp, EASE, Magnetic, Marquee, Reveal, Roll, ScrollWords, SplitText, spotlight } from "../components/motion";
import { PORTRAIT, Profile } from "../components/Profile";
import { Timeline } from "../components/Timeline";
import { A } from "../components/Transition";
import { contours, uri } from "../components/util";
import { WorkStack } from "../components/WorkStack";
import { CAPABILITIES, PROFILE, yearsExperience } from "../constants/content";
import { PROJECTS } from "../constants/projects";

const HERO_CONTOURS = contours([
  { cx: 520, cy: 300, rings: 14, step: 26, seed: 0.4 },
  { cx: 880, cy: 560, rings: 7, step: 24, seed: 2.2 },
  { cx: 160, cy: 120, rings: 6, step: 28, seed: 4.1 },
]);
const BENTO_CONTOURS = contours([{ cx: 200, cy: 200, rings: 9, step: 20, seed: 1.3 }]);

const CAP_ICONS = { mobile: DeviceMobile, web: Layout, api: Plugs, gis: MapTrifold } as const;
const CAP_LAYOUT = ["bento-cell wide ink", "bento-cell", "bento-cell", "bento-cell wide"];

const TECH = [
  { name: "Android", slug: "android" },
  { name: "Kotlin", slug: "kotlin" },
  { name: "Java", slug: "openjdk" },
  { name: "React Native", slug: "react" },
  { name: "TypeScript", slug: "typescript" },
  { name: "Node.js", slug: "nodedotjs" },
  { name: ".NET", slug: "dotnet" },
  { name: "Spring Boot", slug: "springboot" },
  { name: "SQLite", slug: "sqlite" },
  { name: "Expo", slug: "expo" },
  { name: "Angular", slug: "angular" },
  { name: "Git", slug: "git" },
];

const photo = uri(PORTRAIT);

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -120]);
  const photoY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "12%"]);
  const bgY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 200]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section ref={ref} className="hero">
      <motion.div className="hero-bg" style={{ y: bgY }} aria-hidden>
        <svg viewBox="0 0 1100 800">
          {HERO_CONTOURS.map((c, i) => (
            <motion.path
              key={i}
              d={c.d}
              className={c.major ? "major" : undefined}
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2.4, ease: [0.55, 0.08, 0.25, 1], delay: 0.9 + (14 - c.i) * 0.05 }}
            />
          ))}
        </svg>
      </motion.div>

      <div className="container hero-split">
        <motion.div style={{ y: copyY, opacity: fade }}>
          <Reveal className="hero-top" delay={1.5} y={16}>
            <span className="status">
              <span className="status-dot" aria-hidden />
              Open to new roles
            </span>
          </Reveal>
          <KineticName lines={["Sean-Lee", "Brits"]} />
          <SplitText
            as="p"
            className="t-lead hero-sub"
            text="Software developer turning ideas into mobile apps, web tools and the backends that run them."
            onMount
            delay={1.55}
            stagger={0.02}
          />
          <Reveal className="hero-ctas" delay={1.8} y={20}>
            <Magnetic>
              <A href="/projects" className="btn">
                <Roll>See my work</Roll>
                <ArrowRight className="icon icon-arrow" />
              </A>
            </Magnetic>
            <a href={`mailto:${PROFILE.email}`} className="btn btn-ghost">
              <EnvelopeSimple className="icon" />
              <Roll>Email me</Roll>
            </a>
          </Reveal>
        </motion.div>

        <div>
          <motion.div
            className="portrait"
            initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0% round 28px)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 28px)" }}
            transition={{ duration: 1.4, ease: EASE, delay: 1.15 }}
          >
            <motion.img
              src={photo}
              alt={`Portrait of ${PROFILE.name}`}
              style={{ y: photoY }}
              initial={reduce ? false : { scale: 1.35 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2, ease: EASE, delay: 1.15 }}
            />
          </motion.div>
          <Reveal className="portrait-cap" delay={1.9} y={10}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <MapPin size={15} />
              {PROFILE.location}
            </span>
            <a className="link" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight className="icon icon-arrow-ne" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Manifesto() {
  const stats = [
    { value: "2,000+", label: "Government sites audited with apps I built" },
    { value: "4,000+", label: "Community schemes captured" },
    { value: "20+", label: "Production apps shipped" },
    { value: "488", label: "Schools audited across Gauteng" },
  ];
  return (
    <section className="section container">
      <ScrollWords
        className="manifesto"
        text={`Good software works where people actually use it: on a phone at a remote site, in a browser at the office, or on a server nobody sees. For ${yearsExperience()} years I've built apps that hold up in the real world, and I'm always looking for the next idea to build.`}
        highlight={["works", "real", "idea"]}
      />
      <div className="stats">
        {stats.map((s, i) => (
          <Reveal key={s.label} className="stat" delay={i * 0.08}>
            <CountUp className="stat-num" value={s.value} />
            <span className="stat-label t-small">{s.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Capabilities() {
  return (
    <section className="section container">
      <SplitText className="t-h2" text={"What I\nwork on"} />
      <div className="bento" style={{ marginTop: "clamp(40px, 5vw, 72px)" }}>
        {CAPABILITIES.map((c, i) => {
          const Icon = CAP_ICONS[c.icon as keyof typeof CAP_ICONS];
          return (
            <Reveal key={c.title} className={CAP_LAYOUT[i % CAP_LAYOUT.length]} delay={(i % 2) * 0.1}>
              <div onPointerMove={spotlight} style={{ position: "absolute", inset: 0 }} aria-hidden />
              {i === 0 && (
                <svg className="bento-pattern" viewBox="0 0 400 400" aria-hidden>
                  {BENTO_CONTOURS.map((p, k) => (
                    <path key={k} d={p.d} />
                  ))}
                </svg>
              )}
              <span className="bento-icon" style={{ position: "relative", pointerEvents: "none", color: i === 0 ? "var(--accent)" : undefined }}>
                <Icon weight="duotone" />
              </span>
              <div style={{ position: "relative", pointerEvents: "none" }}>
                <h3 className="t-h3">{c.title}</h3>
                <p className="t-small" style={{ marginTop: 10, maxWidth: "42ch", fontSize: 16 }}>
                  {c.text}
                </p>
                <div className="bento-chips" style={{ pointerEvents: "auto" }}>
                  {c.stack.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function SectionHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="work-head">
      <SplitText className="t-h2" text={title} />
      {children && <Reveal>{children}</Reveal>}
    </div>
  );
}

export default function Home() {
  const featured = PROJECTS.filter((p) => p.featured);
  return (
    <>
      <Head>
        <link rel="canonical" href="https://seanlee.britsco.com/" />
      </Head>
      <Hero />
      <Manifesto />
      <FieldStory />

      <section className="section container">
        <SectionHead title={"Selected\nwork"}>
          <A href="/projects" className="link">
            {`All ${PROJECTS.length} projects`} <ArrowRight className="icon icon-arrow" />
          </A>
        </SectionHead>
        <WorkStack projects={featured} />
      </section>

      <section className="section container">
        <SectionHead title={"Who you'd\nbe hiring"}>
          <A href="/about" className="link">
            Full background <ArrowRight className="icon icon-arrow" />
          </A>
        </SectionHead>
        <Profile photo={photo} aside={<Timeline detailed />} />
      </section>

      <section className="section container">
        <CvDownload />
      </section>

      <Capabilities />

      <section className="section">
        <Marquee speed={46}>
          {TECH.map((t) => (
            <span key={t.slug} className="tech">
              <span className="tech-logo" style={{ ["--logo" as any]: `url(https://cdn.simpleicons.org/${t.slug})` }} aria-hidden />
              {t.name}
            </span>
          ))}
        </Marquee>
      </section>

      <section className="section container">
        <SectionHead title={"Latest on\nGitHub"}>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="link">
            {PROFILE.githubHandle} <ArrowUpRight className="icon icon-arrow-ne" />
          </a>
        </SectionHead>
        <GitHubRepos />
      </section>
    </>
  );
}
