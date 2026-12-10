import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import React, { useRef } from "react";
import { EXPERIENCE } from "../constants/content";
import { CheckCircle, MapPin } from "./Icon";
import { Reveal } from "./motion";

/** Work history. The rail fills in as you read down it. */
export function Timeline({ detailed = false }: { detailed?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.6"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div ref={ref} className="timeline">
      <div className="timeline-rail">
        <motion.div className="timeline-fill" style={{ scaleY: reduce ? 1 : fill }} />
      </div>
      {EXPERIENCE.map((e) => (
        <Reveal key={e.company} className="tl-item">
          <span className={e.current ? "tl-node current" : "tl-node"} aria-hidden />
          <div>
            <p className="t-label muted" style={{ fontSize: 15, paddingTop: 6 }}>
              {e.period}
            </p>
            <p className="t-small" style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6 }}>
              <MapPin size={15} />
              {e.location}
            </p>
          </div>
          <div>
            <h3 className="tl-company">{e.company}</h3>
            <p className="tl-role">{e.role}</p>
            <p className="t-body" style={{ marginTop: 12 }}>
              {e.summary}
            </p>
            {detailed && (
              <ul className="tl-list">
                {e.highlights.map((h) => (
                  <li key={h}>
                    <CheckCircle size={18} weight="fill" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
