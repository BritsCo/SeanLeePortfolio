import Head from "expo-router/head";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import React, { useState } from "react";
import { ArrowRight, LockSimple } from "../components/Icon";
import { KineticName } from "../components/KineticName";
import { EASE, Reveal } from "../components/motion";
import { A } from "../components/Transition";
import { uri } from "../components/util";
import { CATEGORIES, PROJECTS, type Project } from "../constants/projects";

const PHONE = 2400 / 1080;

function previewSize(p: Project) {
  const h = 280;
  if (p.screenshots?.length) return { w: h / PHONE, h };
  return { w: h * (p.coverFit === "contain" ? 1 : 1.6), h };
}

export default function Projects() {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<string>("All");
  const [hovered, setHovered] = useState<Project | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 220, damping: 26, mass: 0.5 });

  const filters = ["All", ...CATEGORIES];
  const visible = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  const count = (f: string) => (f === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === f).length);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    x.set(e.clientX + 32);
    y.set(e.clientY - 140);
  };

  const size = hovered ? previewSize(hovered) : { w: 0, h: 0 };
  const img = hovered ? (hovered.screenshots?.[0] ?? hovered.cover) : null;

  return (
    <>
      <Head>
        <title>Work | Sean-Lee Brits</title>
        <link rel="canonical" href="https://seanlee.britsco.com/projects" />
      </Head>
      <section className="container page-head">
        <KineticName lines={["Work"]} className="page-title" delay={0.9} />
        <div className="page-intro">
          <Reveal delay={1.1}>
            <p className="t-lead">Production apps for government and enterprise clients, and projects I build to learn how software works underneath.</p>
          </Reveal>
          <Reveal delay={1.2}>
            <p className="t-small" style={{ display: "grid", gridTemplateColumns: "22px 1fr", gap: 8, maxWidth: "46ch" }}>
              <LockSimple size={17} style={{ marginTop: 2 }} />
              Client agreements keep most source code private, so those case studies cover the problem, the approach and what I built.
            </p>
          </Reveal>
        </div>

        <div className="filters" role="tablist" aria-label="Filter projects">
          {filters.map((f) => (
            <button key={f} type="button" role="tab" className="filter" aria-selected={filter === f} onClick={() => setFilter(f)}>
              {filter === f && <motion.span layoutId="filter-pill" className="filter-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              {f}
              <sup>{count(f)}</sup>
            </button>
          ))}
        </div>

        <div className="rows" onPointerMove={onMove} onPointerLeave={() => setHovered(null)}>
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((p, i) => (
              <motion.div
                key={p.id}
                layout={!reduce}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: EASE, delay: i * 0.04 }}
              >
                <A href={`/project?id=${p.id}`} className="row" onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(p)} aria-label={`${p.title}. ${p.tagline}`}>
                  <span className="row-title">
                    <ArrowRight className="icon" />
                    {p.title}
                  </span>
                  <span className="t-small" style={{ fontSize: 16 }}>
                    {p.tagline}
                  </span>
                  <span className="row-meta t-label">
                    <span>{p.category}</span>
                    <span className="muted">
                      {p.confidential && <LockSimple size={13} />}
                      {p.status}
                      {p.adultsOnly && ", 18+"}
                    </span>
                  </span>
                  {(p.screenshots?.[0] ?? p.cover) && (
                    <span className="row-thumb" aria-hidden style={{ background: p.coverBg ?? "var(--phone)" }}>
                      <img
                        src={uri(p.screenshots?.[0] ?? p.cover)}
                        alt=""
                        loading="lazy"
                        style={{ objectFit: !p.screenshots?.length && p.coverFit === "contain" ? "contain" : "cover" }}
                      />
                    </span>
                  )}
                </A>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      <AnimatePresence>
        {hovered && img && (
          <motion.div
            className="preview"
            style={{ x: sx, y: sy, width: size.w, height: size.h, background: hovered.coverBg ?? "var(--phone)" }}
            initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: -3 }}
            exit={{ opacity: 0, scale: 0.6, rotate: 4 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <AnimatePresence mode="popLayout">
              <motion.img
                key={hovered.id}
                src={uri(img)}
                alt=""
                initial={{ clipPath: "inset(100% 0 0 0)" }}
                animate={{ clipPath: "inset(0% 0 0 0)" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                style={{ objectFit: hovered.coverFit === "contain" ? "contain" : "cover" }}
              />
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
