import { useReducedMotion } from "motion/react";
import React, { useEffect, useRef } from "react";

const BASE_W = 125;
const BASE_G = 800;

/**
 * The name as a variable-font object. Letters rise in while their width axis opens,
 * then letters near the pointer compress and lighten. Styles are written straight to
 * the DOM inside one rAF loop that sleeps when nothing is moving.
 */
export function KineticName({ lines, delay = 1.05, className = "kinetic" }: { lines: string[]; delay?: number; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const chars = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-c]"));
    const cur = chars.map(() => ({ w: BASE_W, g: BASE_G }));
    let centers: { x: number; y: number }[] = [];
    let px = -1e4;
    let py = -1e4;
    let raf = 0;
    let idle = true;

    const measure = () => {
      centers = chars.map((c) => {
        const r = c.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      });
    };

    const tick = () => {
      let moving = false;
      const radius = Math.max(220, window.innerWidth * 0.2);
      chars.forEach((c, i) => {
        const p = centers[i];
        const d = p ? Math.hypot(px - p.x, (py - p.y) * 1.4) : 1e4;
        const f = Math.max(0, 1 - d / radius);
        const e = f * f * (3 - 2 * f);
        const tw = BASE_W - e * 60;
        const tg = BASE_G - e * 560;
        cur[i].w += (tw - cur[i].w) * 0.14;
        cur[i].g += (tg - cur[i].g) * 0.14;
        if (Math.abs(tw - cur[i].w) > 0.15 || Math.abs(tg - cur[i].g) > 0.6) moving = true;
        c.style.fontVariationSettings = `"wdth" ${cur[i].w.toFixed(1)}, "wght" ${cur[i].g.toFixed(0)}`;
      });
      if (moving) raf = requestAnimationFrame(tick);
      else {
        raf = 0;
        idle = cur.every((v) => Math.abs(v.w - BASE_W) < 0.5);
      }
    };

    const kick = () => {
      if (idle) measure();
      idle = false;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      kick();
    };
    const onLeave = () => {
      px = py = -1e4;
      kick();
    };
    const onScroll = () => {
      if (idle) return;
      px = py = -1e4;
      kick();
    };

    // Wait for the entrance animation to finish before taking over the axes.
    const start = setTimeout(() => {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      window.addEventListener("wheel", onScroll, { passive: true });
    }, (delay + 1.6) * 1000);

    return () => {
      clearTimeout(start);
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("wheel", onScroll);
    };
  }, [reduce, delay]);

  let i = 0;
  return (
    <h1 ref={ref} className={className} aria-label={lines.join(" ")}>
      {lines.map((line, li) => (
        <span key={li} className="kinetic-line" aria-hidden>
          {Array.from(line).map((ch, ci) => (
            <span
              key={ci}
              data-c
              className="kinetic-char"
              style={{ ["--i" as any]: i++, ["--d" as any]: `${delay}s` }}
            >
              {ch}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
