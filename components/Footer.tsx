import Constants from "expo-constants";
import { usePathname } from "expo-router";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import React, { useRef } from "react";
import { PROFILE } from "../constants/content";
import { ArrowUp, ArrowUpRight, Check, Copy, EnvelopeSimple, GithubLogo, LinkedinLogo } from "./Icon";
import { Magnetic, Roll, SplitText } from "./motion";
import { useCopy } from "./util";

// Build info stamped in by app.config.js, so the footer always shows which version is live.
const BUILD = (Constants.expoConfig?.extra ?? {}) as { version?: string; commit?: string; builtAt?: string };
const VERSION = `v${(BUILD.version ?? "1.0.0").split(".").slice(0, 2).join(".")}`;
const REPO = "https://github.com/BritsCo/SeanLeePortfolio";

export function Footer() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { copied, copy } = useCopy();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const giantY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["45%", "0%"]);
  const onContact = pathname === "/contact";

  return (
    <footer ref={ref} className="footer">
      <div className="container">
        {!onContact && (
          <div className="footer-cta">
            <SplitText as="h2" className="footer-q" text="Have an app idea? Let's build it." />
            <a className="footer-email" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
              <span className="u" />
            </a>
            <div className="footer-actions">
              <Magnetic>
                <a className="btn btn-on-ink" href={`mailto:${PROFILE.email}`}>
                  <EnvelopeSimple className="icon" />
                  <Roll>Email me</Roll>
                </a>
              </Magnetic>
              <button type="button" className="btn btn-ghost-on-ink" onClick={() => copy("email", PROFILE.email)}>
                {copied === "email" ? <Check className="icon" /> : <Copy className="icon" />}
                <span aria-live="polite">{copied === "email" ? "Copied" : "Copy address"}</span>
              </button>
            </div>
          </div>
        )}

        <div className="footer-bar">
          <span className="footer-meta">
            <span>{`© ${new Date().getFullYear()} ${PROFILE.name}. Built with Expo, Motion and Lenis.`}</span>
            <a
              className="footer-version"
              href={BUILD.commit ? `${REPO}/commit/${BUILD.commit}` : REPO}
              target="_blank"
              rel="noopener noreferrer"
              title={BUILD.builtAt ? `Built ${BUILD.builtAt}` : undefined}
            >
              {VERSION}
              {BUILD.commit ? <span className="footer-commit">{BUILD.commit}</span> : null}
            </a>
          </span>
          <div className="footer-social">
            <a className="icon-btn" href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GithubLogo />
            </a>
            <a className="icon-btn" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedinLogo />
            </a>
            <a className="icon-btn" href={`mailto:${PROFILE.email}`} aria-label="Email">
              <ArrowUpRight />
            </a>
            <button
              type="button"
              className="icon-btn"
              aria-label="Back to top"
              onClick={() => (window.__lenis ? window.__lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0 }))}
            >
              <ArrowUp />
            </button>
          </div>
        </div>
      </div>
      <motion.div className="footer-giant" style={{ y: giantY }} aria-hidden>
        Sean-Lee<span>.</span>
      </motion.div>
    </footer>
  );
}
