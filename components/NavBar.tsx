import { usePathname } from "expo-router";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import React, { useEffect, useState } from "react";
import { PROFILE } from "../constants/content";
import { ArrowRight, GithubLogo, LinkedinLogo, Moon, Sun } from "./Icon";
import { EASE, Roll } from "./motion";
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
    if (!menuOpen) {
      window.__lenis?.start();
      return;
    }
    window.__lenis?.stop();
    // Lock native (touch) scrolling too, and let Escape close the menu.
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const isActive = (path: string) => pathname.startsWith(path === "/projects" ? "/project" : path);
  const active = NAV_ITEMS.find((i) => isActive(i.path))?.path ?? null;
  const pillOn = hover ?? active;

  return (
    <>
      <motion.header
        className="nav"
        data-scrolled={scrolled}
        data-menu={menuOpen ? "open" : undefined}
        animate={{ y: hidden && !menuOpen ? "-100%" : "0%" }}
        transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
      >
        <div className="container nav-inner">
          <A href="/" className="nav-logo" aria-label="Sean-Lee Brits, home">
            <Roll>Sean-Lee Brits</Roll>
            <span className="accent">.</span>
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
            <button
              type="button"
              className="burger"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span aria-hidden />
              <span aria-hidden />
            </button>
          </nav>
        </div>
        <motion.div className="nav-progress" style={{ scaleX: progress }} />
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: reduce ? 0.2 : 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Mobile" className="menu-list">
              {[{ label: "Home", path: "/" }, ...NAV_ITEMS].map((item, i) => {
                const current = item.path === "/" ? pathname === "/" : isActive(item.path);
                return (
                  <motion.div
                    key={item.path}
                    className="menu-item"
                    initial={reduce ? false : { opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.6, ease: EASE, delay: 0.18 + i * 0.05 }}
                  >
                    <A href={item.path} aria-current={current ? "page" : undefined} onClick={() => setMenuOpen(false)}>
                      <span>{item.label}</span>
                      <ArrowRight className="menu-arrow" />
                    </A>
                  </motion.div>
                );
              })}
            </nav>
            <motion.div
              className="menu-foot"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.4 }}
            >
              <p className="menu-foot-q">Have an app idea?</p>
              <a className="menu-email" href={`mailto:${PROFILE.email}`}>
                {PROFILE.email}
              </a>
              <div className="menu-social">
                <a className="icon-btn" href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <GithubLogo size={19} />
                </a>
                <a className="icon-btn" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <LinkedinLogo size={19} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
