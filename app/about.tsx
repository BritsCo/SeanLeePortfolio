import Head from "expo-router/head";
import React from "react";
import {
  Briefcase,
  Certificate,
  Clock,
  Cloud,
  Code,
  Crosshair,
  Database,
  DeviceMobile,
  GraduationCap,
  Layout,
  MapPin,
  Terminal,
} from "../components/Icon";
import { KineticName } from "../components/KineticName";
import { Reveal, SplitText } from "../components/motion";
import { PORTRAIT, Profile } from "../components/Profile";
import { CvDownload } from "../components/CvDownload";
import { Timeline } from "../components/Timeline";
import { uri } from "../components/util";
import { CERTIFICATIONS, EDUCATION, PROFILE, SKILL_GROUPS, yearsExperience } from "../constants/content";

const SKILL_ICONS = [Code, DeviceMobile, Layout, Terminal, Database, Cloud];

export default function About() {
  const facts = [
    { icon: MapPin, label: "Based in", value: PROFILE.location },
    { icon: Clock, label: "Experience", value: `${yearsExperience()} years` },
    { icon: Crosshair, label: "Focus", value: "Mobile, web and APIs" },
    { icon: Briefcase, label: "Currently", value: "Software Developer at Skydroids" },
  ];

  return (
    <>
      <Head>
        <title>About | Sean-Lee Brits</title>
        <link rel="canonical" href="https://seanlee.britsco.com/about" />
      </Head>
      <section className="container page-head">
        <KineticName lines={["About"]} className="page-title" delay={0.9} />
        <div className="about-grid" style={{ marginTop: "clamp(40px, 5vw, 80px)" }}>
          <div className="prose">
            <SplitText
              as="p"
              className="t-lead"
              text="I'm a software developer in Klerksdorp. I build mobile apps, web tools and the systems behind them, and I care most about software that works for the people using it."
              onMount
              delay={1.1}
              stagger={0.02}
            />
            <Reveal delay={1.3}>
              <p className="t-body">
                {`For ${yearsExperience()} years most of my work has been Android apps for audit teams at thousands of government sites, where a lost record isn't acceptable and a signal is never guaranteed. That taught me to build things that don't break.`}
              </p>
            </Reveal>
            <Reveal delay={1.4}>
              <p className="t-body">
                At Skydroids I've designed and shipped more than 20 of these apps, including the synchronisation engines, local SQLite storage,
                GIS mapping and geofencing behind them, plus the Node.js, C# and Spring Boot APIs they report to.
              </p>
            </Reveal>
            <Reveal delay={1.5}>
              <p className="t-body">
                I like understanding things from first principles, which is why I wrote a database from scratch in Kotlin. I also build React
                Native apps, websites and internal tools, and I'm keen to take on new kinds of projects.
              </p>
            </Reveal>
          </div>
          <div className="fact-list">
            {facts.map((f, i) => (
              <Reveal key={f.label} className="fact-row" delay={1.2 + i * 0.07} y={20}>
                <span className="fact-row-icon">
                  <f.icon />
                </span>
                <div>
                  <p className="t-small" style={{ fontSize: 13.5 }}>
                    {f.label}
                  </p>
                  <p style={{ fontWeight: 650 }}>{f.value}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <Profile photo={uri(PORTRAIT)} />
      </section>

      <section className="section container">
        <SplitText className="t-h2" text={"Work\nhistory"} />
        <div style={{ marginTop: "clamp(40px, 5vw, 72px)" }}>
          <Timeline detailed />
        </div>
      </section>

      <section className="section container">
        <CvDownload />
      </section>

      <section className="section container">
        <SplitText className="t-h2" text="Skills" />
        <div className="skills" style={{ marginTop: "clamp(40px, 5vw, 72px)" }}>
          {SKILL_GROUPS.map((g, i) => {
            const Icon = SKILL_ICONS[i % SKILL_ICONS.length];
            return (
              <Reveal key={g.label} delay={(i % 3) * 0.08}>
                <h3>
                  <Icon />
                  {g.label}
                </h3>
                <div className="bento-chips">
                  {g.items.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section container">
        <SplitText className="t-h2" text={"Education and\ncourses"} />
        <div className="edu" style={{ marginTop: "clamp(40px, 5vw, 72px)" }}>
          <Reveal className="edu-card">
            <GraduationCap size={44} weight="duotone" color="var(--accent)" />
            <div>
              <p className="t-small">{EDUCATION.period}</p>
              <h3 className="t-h3" style={{ marginTop: 8 }}>
                {EDUCATION.title}
              </h3>
              <p style={{ marginTop: 10, fontWeight: 600 }}>{EDUCATION.focus}</p>
              <p className="t-small" style={{ marginTop: 4 }}>
                {EDUCATION.school}
              </p>
            </div>
          </Reveal>
          <ul className="courses">
            {CERTIFICATIONS.map((c, i) => (
              <Reveal key={c} as="li" className="course" delay={(i % 2) * 0.06} y={20}>
                <Certificate size={20} />
                <span>{c}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
