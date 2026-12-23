import { useLocalSearchParams } from "expo-router";
import Head from "expo-router/head";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CaretLeft,
  CaretRight,
  CheckCircle,
  Code,
  Crosshair,
  DeviceMobile,
  EnvelopeSimple,
  GithubLogo,
  Info,
  Layout,
  LockSimple,
  Toolbox,
  X,
} from "../components/Icon";
import { CountUp, Magnetic, Reveal, Roll, SplitText } from "../components/motion";
import { A } from "../components/Transition";
import { uri } from "../components/util";
import { PROFILE } from "../constants/content";
import { LEGACY_IDS, PROJECTS, getProject, type Project } from "../constants/projects";

/** Vertical scroll drives a horizontal pan through the screenshots (desktop). */
function PhonePan({ project, onOpen }: { project: Project; onOpen: (i: number) => void }) {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [distance, setDistance] = useState(0);
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const measure = () => {
      setDesktop(mq.matches);
      if (track.current) setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const pan = desktop && !reduce;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, pan ? -distance : 0]);
  const shots = project.screenshots ?? [];

  return (
    <section ref={ref} className="pan" style={{ height: pan ? `calc(100dvh + ${distance}px)` : undefined }}>
      {!desktop && (
        <div className="container pan-head">
          <h2 className="t-h3">{project.screensTitle ?? "In the field"}</h2>
          <p className="t-small">{`${shots.length} screens from the app. Swipe through, tap one to enlarge it.`}</p>
          {project.note && (
            <p className="note">
              <Info size={20} />
              <span>{project.note}</span>
            </p>
          )}
        </div>
      )}
      <div className="pan-sticky">
        <motion.div ref={track} className="pan-track" style={{ x }}>
          <div className="pan-intro">
            <h2 className="t-h3">{project.screensTitle ?? "In the field"}</h2>
            <p className="t-small" style={{ marginTop: 12 }}>
              {`${shots.length} screens from the app. Select one to enlarge it.`}
            </p>
            {project.note && (
              <p className="note" style={{ marginTop: 20 }}>
                <Info size={20} />
                <span>{project.note}</span>
              </p>
            )}
          </div>
          {shots.map((s, i) => (
            <motion.button
              key={i}
              type="button"
              className="pan-phone"
              onClick={() => onOpen(i)}
              aria-label={`Enlarge screenshot ${i + 1} of ${shots.length}`}
              initial={reduce ? false : { opacity: 0, y: 80, rotate: i % 2 ? 4 : -4 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: (i % 4) * 0.06 }}
            >
              <img src={uri(s)} alt="" loading="lazy" />
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Lightbox({ images, index, onChange }: { images: any[]; index: number | null; onChange: (i: number | null) => void }) {
  useEffect(() => {
    if (index === null) return;
    window.__lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") onChange(Math.min(images.length - 1, index + 1));
      if (e.key === "ArrowLeft") onChange(Math.max(0, index - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
    };
  }, [index, images.length, onChange]);

  return (
    <AnimatePresence>
      {index !== null && (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Screenshot viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onChange(null)}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={index}
              src={uri(images[index])}
              alt={`Screenshot ${index + 1} of ${images.length}`}
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              // Swipe left or right to move between screenshots on touch screens.
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.5}
              onDragEnd={(_, info) => {
                const swipe = info.offset.x + info.velocity.x * 0.2;
                if (swipe < -80 && index < images.length - 1) onChange(index + 1);
                else if (swipe > 80 && index > 0) onChange(index - 1);
              }}
              style={{ touchAction: "pan-y" }}
              draggable={false}
            />
          </AnimatePresence>
          <div className="lightbox-bar" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="icon-btn" aria-label="Previous" disabled={index === 0} onClick={() => onChange(index - 1)}>
              <CaretLeft />
            </button>
            <span className="t-label">{`${index + 1} of ${images.length}`}</span>
            <button type="button" className="icon-btn" aria-label="Next" disabled={index === images.length - 1} onClick={() => onChange(index + 1)}>
              <CaretRight />
            </button>
            <button type="button" className="icon-btn" aria-label="Close" onClick={() => onChange(null)}>
              <X />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Hero({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, -80]);
  const live = project.links?.find((l) => l.kind === "live");
  const contain = project.coverFit === "contain";
  return (
    <div ref={ref} className="container" style={{ marginTop: "clamp(56px, 7vw, 110px)" }}>
      <Reveal y={80}>
        {contain ? (
          <div className="browser" style={{ background: project.coverBg ?? "var(--surface)", display: "grid", placeItems: "center", padding: "clamp(24px, 5vw, 72px)" }}>
            <motion.img src={uri(project.cover)} alt={`${project.title} preview`} style={{ y, maxHeight: 420, width: "auto" }} />
          </div>
        ) : (
          <div className="browser">
            <div className="browser-bar">
              <span style={{ display: "flex", gap: 6 }}>
                <i />
                <i />
                <i />
              </span>
              {live ? live.url.replace(/^https?:\/\//, "").replace(/\/$/, "") : project.title}
            </div>
            <div className="browser-img">
              <motion.img src={uri(project.cover)} alt={`${project.title} homepage`} style={{ y }} />
            </div>
          </div>
        )}
      </Reveal>
    </div>
  );
}

export default function ProjectDetail() {
  const params = useLocalSearchParams<{ id?: string; title?: string }>();
  const project = getProject(params.id ?? (params.title ? LEGACY_IDS[params.title] : undefined));
  const [lightbox, setLightbox] = useState<number | null>(null);
  // The static HTML is built without a query string, so render the project only once
  // the browser has read ?id=. This keeps server and client markup identical.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  if (!ready) {
    return <section className="container page-head" style={{ minHeight: "100dvh" }} aria-busy="true" />;
  }

  if (!project) {
    return (
      <section className="container page-head" style={{ minHeight: "70dvh" }}>
        <SplitText as="h1" className="t-h2" text="This project doesn't exist." onMount delay={0.9} />
        <p className="t-body" style={{ marginTop: 24 }}>
          The link may be out of date. Every project is listed on the work page.
        </p>
        <div style={{ marginTop: 32 }}>
          <A href="/projects" className="btn">
            <Roll>See my work</Roll>
            <ArrowRight className="icon icon-arrow" />
          </A>
        </div>
      </section>
    );
  }

  const index = PROJECTS.indexOf(project);
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const facts = [
    { icon: Crosshair, label: "Status", value: project.status },
    ...(project.organisation ? [{ icon: Briefcase, label: "Built for", value: project.organisation }] : []),
    { icon: Code, label: "My role", value: project.role },
    { icon: DeviceMobile, label: "Platform", value: project.platform },
  ];

  return (
    <React.Fragment key={project.id}>
      <Head>
        <title>{`${project.title} | Sean-Lee Brits`}</title>
      </Head>

      <section className="container page-head">
        <Reveal delay={0.9} y={12}>
          <A href="/projects" className="link">
            <ArrowLeft className="icon" /> All work
          </A>
        </Reveal>
        <div style={{ marginTop: "clamp(28px, 4vw, 56px)" }}>
          <Reveal delay={0.95} y={12}>
            <p className="t-label muted" style={{ fontSize: 16 }}>
              {project.category}
            </p>
          </Reveal>
          <SplitText as="h1" className={project.title.split(" ").some((w) => w.length > 8) ? "page-title long-word" : "page-title"} text={project.title} onMount delay={1} stagger={0.08} />
        </div>
        <div className="page-intro">
          <SplitText as="p" className="t-lead" text={project.tagline} onMount delay={1.2} stagger={0.03} />
          <Reveal delay={1.35} className="hero-ctas" y={16}>
            {project.links?.map((l) => (
              <Magnetic key={l.url}>
                <a className={l.kind === "live" ? "btn" : "btn btn-ghost"} href={l.url} target="_blank" rel="noopener noreferrer">
                  {l.kind === "github" ? <GithubLogo className="icon" /> : <Layout className="icon" />}
                  <Roll>{l.kind === "github" ? "View source" : project.adultsOnly ? "Visit live site (18+)" : "Visit live site"}</Roll>
                  <ArrowUpRight className="icon icon-arrow" />
                </a>
              </Magnetic>
            ))}
            {project.sourceOnRequest && (
              <Magnetic>
                <a className="btn btn-ghost" href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(`${project.title} source code`)}`}>
                  <EnvelopeSimple className="icon" />
                  <Roll>Ask to see the code</Roll>
                </a>
              </Magnetic>
            )}
            {project.confidential && (
              <span className="status">
                <LockSimple size={16} />
                Source code is confidential
              </span>
            )}
          </Reveal>
        </div>

        {project.adultsOnly && (
          <Reveal delay={1.4} y={16}>
            <p className="note">
              <span className="age-badge">18+</span>
              <span>{project.adultsOnly}</span>
            </p>
          </Reveal>
        )}

        <div className="facts">
          {facts.map((f, i) => (
            <Reveal key={f.label} className="fact" delay={1.3 + i * 0.06} y={20}>
              <span className="fact-label">
                <f.icon size={17} />
                {f.label}
              </span>
              <span className="fact-value">{f.value}</span>
            </Reveal>
          ))}
          {(project.metrics ?? []).map((m, i) => (
            <Reveal key={m.label} className="fact metric" delay={1.5 + i * 0.06} y={20}>
              <CountUp className="fact-value" value={m.value} />
              <span className="fact-label">{m.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {project.screenshots?.length ? (
        <div style={{ marginTop: "clamp(40px, 6vw, 80px)" }}>
          <PhonePan project={project} onOpen={setLightbox} />
          <Lightbox images={project.screenshots} index={lightbox} onChange={setLightbox} />
        </div>
      ) : project.cover ? (
        <Hero project={project} />
      ) : null}

      <section className="container section">
        <Reveal className="detail-grid">
          <h2>Overview</h2>
          <div style={{ display: "grid", gap: 18 }}>
            {project.overview.map((o) => (
              <p key={o} className="t-body" style={{ fontSize: 18 }}>
                {o}
              </p>
            ))}
          </div>
        </Reveal>

        {project.challenge && (
          <Reveal className="detail-grid">
            <h2>The challenge</h2>
            <p className="t-lead" style={{ maxWidth: "34ch" }}>
              {project.challenge}
            </p>
          </Reveal>
        )}

        <Reveal className="detail-grid">
          <h2>What I built</h2>
          <div>
            <ul className="built">
              {project.built.map((b, i) => (
                <Reveal key={b} as="li" delay={(i % 2) * 0.08} y={24}>
                  <CheckCircle size={22} weight="fill" />
                  <span>{b}</span>
                </Reveal>
              ))}
            </ul>
            {project.note && !project.screenshots?.length && (
              <p className="note">
                <Info size={20} />
                <span>{project.note}</span>
              </p>
            )}
          </div>
        </Reveal>

        <Reveal className="detail-grid">
          <h2>
            <Toolbox size={22} />
            Stack
          </h2>
          <div className="bento-chips" style={{ marginTop: 0 }}>
            {project.stack.map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="container section">
        <A href={`/project?id=${next.id}`} className="next" aria-label={`Next project: ${next.title}`}>
          <span className="t-label muted" style={{ fontSize: 16 }}>
            Next project
          </span>
          <span className="next-title">
            {next.title}
            <ArrowRight />
          </span>
          <span className="t-small" style={{ fontSize: 17, display: "block", marginTop: 16 }}>
            {next.tagline}
          </span>
        </A>
      </section>
    </React.Fragment>
  );
}
