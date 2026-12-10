import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight, DownloadSimple, FilePdf } from "./Icon";
import { Magnetic, Reveal, Roll } from "./motion";
import { uri } from "./util";

// The PDF lives in /public, so it is served as-is at this path.
const CV_URL = "/Sean-Lee_Brits_CV_2026.pdf";
const CV_FILE = "Sean-Lee_Brits_CV_2026.pdf";
const CV_PREVIEW = uri(require("../assets/images/cv-page1.jpg"));

/** A real preview of the CV's first page next to download and open actions. */
export function CvDownload() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // The page straightens and rises as the card scrolls through the viewport.
  const rotate = useTransform(scrollYProgress, [0, 0.5], reduce ? [0, 0] : [-9, -3]);
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [90, -50]);

  return (
    <div ref={ref} className="cv">
      <div className="cv-copy">
        <Reveal>
          <span className="cv-tag">
            <FilePdf className="icon" weight="fill" />
            Curriculum vitae
          </span>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="cv-title">Take my CV with you.</h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="cv-lead">
            Experience, skills, projects and education on two pages, ready to forward or drop into your hiring system.
          </p>
        </Reveal>
        <Reveal delay={0.18}>
          <dl className="cv-meta">
            <div>
              <dt>Format</dt>
              <dd>PDF</dd>
            </div>
            <div>
              <dt>Length</dt>
              <dd>2 pages</dd>
            </div>
            <div>
              <dt>Size</dt>
              <dd>506 KB</dd>
            </div>
            <div>
              <dt>Updated</dt>
              <dd>2026</dd>
            </div>
          </dl>
        </Reveal>
        <Reveal delay={0.24}>
          <div className="cv-actions">
            <Magnetic>
              <a className="btn btn-on-ink" href={CV_URL} download={CV_FILE}>
                <DownloadSimple className="icon" />
                <Roll>Download CV</Roll>
              </a>
            </Magnetic>
            <a className="btn btn-ghost-on-ink" href={CV_URL} target="_blank" rel="noopener noreferrer">
              <Roll>Open in browser</Roll>
              <ArrowUpRight className="icon icon-arrow" />
            </a>
          </div>
        </Reveal>
      </div>

      <a className="cv-preview" href={CV_URL} target="_blank" rel="noopener noreferrer" aria-label="Open the CV PDF">
        <motion.div className="cv-sheet" style={{ rotate, y }}>
          <img src={CV_PREVIEW} alt="First page of Sean-Lee Brits' CV" loading="lazy" width={640} height={905} />
        </motion.div>
      </a>
    </div>
  );
}
