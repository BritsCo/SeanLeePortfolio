import {
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import React, { useEffect, useRef } from "react";

export const EASE = [0.16, 1, 0.3, 1] as const;
export const EASE_IO = [0.76, 0, 0.24, 1] as const;

/** Fade and rise when the element scrolls into view. Communicates reading order. */
export function Reveal({
  children,
  delay = 0,
  y = 36,
  className,
  as = "div",
  amount = 0.25,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "p" | "span";
  amount?: number;
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 1, delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
}

/**
 * Masked word-by-word reveal for headings. Screen readers get the plain string;
 * the animated spans are hidden from them.
 */
export function SplitText({
  text,
  as = "h2",
  className,
  delay = 0,
  stagger = 0.06,
  onMount = false,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  className?: string;
  delay?: number;
  stagger?: number;
  onMount?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const show = onMount || inView;
  const Tag = as as any;
  const lines = text.split("\n");
  let index = 0;
  return (
    <Tag ref={ref} className={className} aria-label={text.replace(/\n/g, " ")}>
      {lines.map((line, li) => (
        <span key={li} className="split-line" aria-hidden>
          {line.split(" ").map((word, wi) => {
            const i = index++;
            return (
              <React.Fragment key={wi}>
                <span className="split-word">
                  <motion.span
                    initial={reduce ? false : { y: "110%" }}
                    animate={show ? { y: "0%" } : undefined}
                    transition={{ duration: 1.1, ease: EASE, delay: delay + i * stagger }}
                  >
                    {word}
                  </motion.span>
                </span>
                {wi < line.split(" ").length - 1 ? " " : null}
              </React.Fragment>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

/** Pulls its child toward the pointer. Motion values only, no React re-renders. */
export function Magnetic({ children, strength = 0.35 }: { children: React.ReactNode; strength?: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 16, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 180, damping: 16, mass: 0.6 });

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      ref={ref}
      style={{ x: sx, y: sy, display: "inline-flex" }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.span>
  );
}

/** Counts up to a real figure once it is on screen. Writes to the DOM directly. */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const match = value.match(/^([\d,]+)(.*)$/);
  const target = match ? parseInt(match[1].replace(/,/g, ""), 10) : NaN;
  const suffix = match ? match[2] : "";

  useEffect(() => {
    if (!inView || reduce || isNaN(target) || !ref.current) return;
    const el = ref.current;
    const controls = animate(0, target, {
      duration: 2.2,
      ease: EASE,
      onUpdate: (v) => {
        el.textContent = Math.round(v).toLocaleString("en-US") + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, target, suffix]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}

function Word({ word, progress, range, highlight }: { word: string; progress: MotionValue<number>; range: [number, number]; highlight?: boolean }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span className={highlight ? "w hl" : "w"} style={{ opacity }}>
      {word}
    </motion.span>
  );
}

/** Words light up as the paragraph is scrolled through, pacing the read. */
export function ScrollWords({ text, highlight = [], className }: { text: string; highlight?: string[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");
  const clean = (w: string) => w.replace(/[^\w-]/g, "").toLowerCase();
  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => {
        const hl = highlight.includes(clean(w));
        if (reduce)
          return (
            <span key={i} className={hl ? "w hl" : "w"} aria-hidden>
              {w}
            </span>
          );
        const start = i / words.length;
        return (
          <span key={i} aria-hidden>
            <Word word={w} progress={scrollYProgress} range={[start, start + 1 / words.length]} highlight={hl} />
          </span>
        );
      })}
    </p>
  );
}

/** One marquee on the site. Base drift, sped up and reversed by scroll velocity. */
export function Marquee({ children, speed = 40 }: { children: React.ReactNode; speed?: number }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 300 });
  const factor = useTransform(smooth, [-2000, 0, 2000], [-4, 1, 4], { clamp: false });
  const dir = useRef(1);

  // Only animate while the strip is on screen.
  const visible = useInView(trackRef, { margin: "100px 0px" });

  useAnimationFrame((_, delta) => {
    if (reduce || !visible || !trackRef.current) return;
    const half = trackRef.current.scrollWidth / 2;
    if (!half) return;
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    let next = x.get() - dir.current * speed * (delta / 1000) * Math.max(1, Math.abs(f));
    if (next <= -half) next += half;
    if (next > 0) next -= half;
    x.set(next);
  });

  return (
    <div className="marquee">
      <motion.div ref={trackRef} className="marquee-track" style={{ x }}>
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden>
          {children}
        </div>
      </motion.div>
    </div>
  );
}

/** Sets --mx/--my on the element so CSS can draw a spotlight under the cursor. */
export function spotlight(e: React.PointerEvent<HTMLElement>) {
  const el = (e.currentTarget.closest(".bento-cell") as HTMLElement | null) ?? e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/** Labels that roll on hover: the text slides out and a copy slides in. */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden>{children}</span>
    </span>
  );
}
