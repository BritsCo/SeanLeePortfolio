import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import React, { useEffect, useRef, useState } from "react";
import type { Project } from "../constants/projects";
import { ArrowRight, LockSimple } from "./Icon";
import { A } from "./Transition";
import { uri } from "./util";

const TONES = ["ink", "surface", "deep", "ink"] as const;

function useDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return desktop;
}

function Phones({ project, enter }: { project: Project; enter: MotionValue<number> }) {
  const shots = (project.screenshots ?? []).slice(0, 3);
  const layout = [
    { x: "-58%", r: -9, k: 1.4 },
    { x: "0%", r: 0, k: 0.7 },
    { x: "58%", r: 9, k: 1.1 },
  ];
  // Order so the middle phone sits on top.
  const order = shots.length === 3 ? [0, 2, 1] : shots.map((_, i) => i);
  return (
    <div className="phones">
      {order.map((idx) => {
        const l = shots.length === 1 ? layout[1] : layout[idx];
        return <Phone key={idx} src={shots[idx]} l={l} enter={enter} />;
      })}
    </div>
  );
}

function Phone({ src, l, enter }: { src: any; l: { x: string; r: number; k: number }; enter: MotionValue<number> }) {
  const y = useTransform(enter, [0, 1], [220 * l.k, 0]);
  const rotate = useTransform(enter, [0, 1], [l.r * 2.2, l.r]);
  return (
    <motion.div className="phone" style={{ x: l.x, y, rotate }}>
      <img src={uri(src)} alt="" loading="lazy" />
    </motion.div>
  );
}

function Cover({ project, enter }: { project: Project; enter: MotionValue<number> }) {
  const y = useTransform(enter, [0, 1], [160, 0]);
  const rotate = useTransform(enter, [0, 1], [-6, -2]);
  return (
    <motion.div className={`cover-frame${project.coverFit === "contain" ? " contain" : ""}`} style={{ y, rotate, background: project.coverBg ?? "#fff" }}>
      <img src={uri(project.cover)} alt="" loading="lazy" />
    </motion.div>
  );
}

function Card({
  project,
  i,
  total,
  progress,
  desktop,
}: {
  project: Project;
  i: number;
  total: number;
  progress: MotionValue<number>;
  desktop: boolean;
}) {
  const reduce = useReducedMotion();
  const itemRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: enter } = useScroll({ target: itemRef, offset: ["start end", "start 0.25"] });
  const target = 1 - (total - 1 - i) * 0.045;
  const scale = useTransform(progress, [i / total, 1], [1, desktop && !reduce ? target : 1]);
  const tone = TONES[i % TONES.length];
  const metrics = (project.metrics ?? []).slice(0, 2);

  return (
    <div ref={itemRef} className="stack-item" style={{ top: `calc(var(--nav-h) + 16px + ${i * 16}px)` }}>
      <motion.div style={{ scale, height: "100%" }}>
        <A href={`/project?id=${project.id}`} className="stack-card" data-tone={tone} aria-label={`${project.title}. ${project.tagline} Read the case study.`}>
          <div className="stack-copy">
            <div>
              <div className="stack-meta">
                <span>{project.category}</span>
                <span>
                  {project.confidential && <LockSimple size={13} />}
                  {project.status}
                  {project.adultsOnly && ", 18+"}
                </span>
              </div>
              <h3 className="stack-title">{project.title}</h3>
              <p className="stack-tagline">{project.tagline}</p>
            </div>
            <div style={{ display: "grid", gap: 32 }}>
              {metrics.length > 0 && (
                <div className="stack-metrics">
                  {metrics.map((m) => (
                    <div key={m.label}>
                      <b>{m.value}</b>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              )}
              <span className="stack-cta">
                <span className="stack-cta-circle">
                  <ArrowRight />
                </span>
                Read case study
              </span>
            </div>
          </div>
          <div className="stack-visual">
            {project.screenshots?.length ? <Phones project={project} enter={enter} /> : project.cover ? <Cover project={project} enter={enter} /> : null}
          </div>
        </A>
      </motion.div>
    </div>
  );
}

/** Featured projects pin and stack; each card recedes as the next one slides over it. */
export function WorkStack({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const desktop = useDesktop();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref}>
      {projects.map((p, i) => (
        <Card key={p.id} project={p} i={i} total={projects.length} progress={scrollYProgress} desktop={desktop} />
      ))}
    </div>
  );
}
