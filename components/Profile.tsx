import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import React, { useRef } from "react";
import { EDUCATION, EXPERIENCE, PROFILE, yearsExperience } from "../constants/content";
import { Briefcase, Clock, EnvelopeSimple, GraduationCap, LinkedinLogo, MapPin } from "./Icon";
import { Magnetic, Reveal, Roll } from "./motion";
import { contours } from "./util";

const COVER = contours([{ cx: 300, cy: 80, rings: 10, step: 26, seed: 2.6 }]);
export const PORTRAIT = require("../assets/images/sean.jpg");

/** The LinkedIn summary a recruiter would look for, beside a large portrait. */
export function Profile({ photo, aside }: { photo: string; aside?: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-7%", "7%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5], reduce ? [1, 1] : [1.15, 1]);
  const current = EXPERIENCE[0];

  return (
    <div ref={ref} className={aside ? "profile profile-with-aside" : "profile"}>
      <Reveal className="profile-card" y={50}>
        <div className="profile-cover" aria-hidden>
          <svg viewBox="0 0 600 160">
            {COVER.map((c, i) => (
              <path key={i} d={c.d} />
            ))}
          </svg>
        </div>
        <div className="profile-body">
          <div className="avatar" role="img" aria-label={`Portrait of ${PROFILE.name}`} style={{ background: `url(${photo}) 51% 30% / 300% auto no-repeat` }} />
          <div>
            <h3 className="profile-name">{PROFILE.name}</h3>
            <p className="t-small" style={{ marginTop: 6, fontSize: 16, color: "var(--ink)" }}>
              {PROFILE.headline}
            </p>
            <span className="status" style={{ marginTop: 16 }}>
              <span className="status-dot" aria-hidden />
              Open to new roles
            </span>
          </div>
          <ul className="profile-meta">
            <li>
              <Briefcase size={18} />
              <span>{`${current.role} at ${current.company}, ${current.period.replace("Present", "now")}`}</span>
            </li>
            <li>
              <GraduationCap size={18} />
              <span>{`${EDUCATION.focus}, ${EDUCATION.school}`}</span>
            </li>
            <li>
              <MapPin size={18} />
              <span>{PROFILE.location}</span>
            </li>
            <li>
              <Clock size={18} />
              <span>{`${yearsExperience()} years building production software`}</span>
            </li>
          </ul>
          <div className="profile-actions">
            <Magnetic>
              <a className="btn" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedinLogo className="icon" weight="fill" />
                <Roll>View LinkedIn</Roll>
              </a>
            </Magnetic>
            <a className="btn btn-ghost" href={`mailto:${PROFILE.email}`}>
              <EnvelopeSimple className="icon" />
              <Roll>Email me</Roll>
            </a>
          </div>
        </div>
      </Reveal>
      {aside ?? (
        <Reveal className="profile-photo" delay={0.1} y={50}>
        <motion.img src={photo} alt={`${PROFILE.name} in a dark green suit, smiling, outdoors`} style={{ y, scale }} loading="lazy" />
        </Reveal>
      )}
    </div>
  );
}
