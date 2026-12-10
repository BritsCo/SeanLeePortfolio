import { usePathname } from "expo-router";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import React, { useEffect, useState } from "react";
import { PROFILE } from "../constants/content";
import { List, Moon, Sun, X } from "./Icon";
import { EASE } from "./motion";
import { useTheme } from "./ThemeContext";
import { A } from "./Transition";

const NAV_ITEMS = [
  { label: "Work", path: "/projects" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export function NavBar() {
  const { isDark, toggle } = useTheme();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  // Tuck the bar away while reading down, bring it back on any scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 240 && y > prev);
  });

  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    if (menuOpen) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [menuOpen]);

  const isActive = (path: string) => pathname.startsWith(path === "/projects" ? "/project" : path);
  const active = NAV_ITEMS.find((i) => isActive(i.path))?.path ?? null;
  const pillOn = hover ?? active;

  return (
    <>
      <motion.header
        className="nav"
        data-scrolled={scrolled}
        animate={{ y: hidden && !menuOpen ? "-100%" : "0%" }}
        transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
      >
        <div className="container nav-inner">
          <A href="/" className="nav-logo" aria-label="Sean-Lee Brits, home">
            Sean-Lee Brits
          </A>
          <nav className="nav-links" aria-label="Main" onPointerLeave={() => setHover(null)}>
            {NAV_ITEMS.map((item) => (
              <A
                key={item.path}
                href={item.path}
                className="nav-link"
                aria-current={isActive(item.path) ? "page" : undefined}
                onPointerEnter={() => setHover(item.path)}
              >
                {pillOn === item.path && (
                  <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                )}
                {item.label}
              </A>
            ))}
            <button
              type="button"
              className="icon-btn"
              style={{ marginLeft: 8 }}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              onClick={(e) => toggle({ x: e.clientX, y: e.clientY })}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDark ? "sun" : "moon"}
                  initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  style={{ display: "grid" }}
                >
                  {isDark ? <Sun size={19} /> : <Moon size={19} />}
                </motion.span>
              </AnimatePresence>
            </button>
            <button type="button" className="icon-btn nav-menu-btn" aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
              <List size={20} />
            </button>
          </nav>
        </div>
        <motion.div className="nav-progress" style={{ scaleX: progress }} />
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <button type="button" className="icon-btn menu-close" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
              <X size={20} />
            </button>
            <nav aria-label="Mobile">
              {[{ label: "Home", path: "/" }, ...NAV_ITEMS].map((item, i) => (
                <div key={item.path} style={{ overflow: "hidden" }}>
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "100%" }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.06 }}
                  >
                    <A href={item.path} onClick={() => setMenuOpen(false)}>
                      {item.label}
                    </A>
                  </motion.div>
                </div>
              ))}
            </nav>
            <div className="menu-foot">
              <a href={`mailto:${PROFILE.email}`}>Email</a>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
