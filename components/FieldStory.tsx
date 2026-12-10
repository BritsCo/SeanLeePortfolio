import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import React, { useEffect, useRef } from "react";
import { contours } from "./util";

/*
  A scroll-scrubbed film of a field audit, rendered on canvas so it stays sharp at any size,
  weighs nothing to download and can be scrubbed backwards. Scroll position is the playhead.
  Chapters: drive out with no signal, capture offline, sync on reconnect, zoom out to scale.
*/

const W = 1000;
const H = 700;
const SITE_C = { x: 560, y: 380 };
const CLOUD = { x: 560, y: 205 };
const PAL = {
  bg: "#0a1220",
  contour: "rgba(120,150,190,0.22)",
  contourMajor: "rgba(140,170,210,0.38)",
  ink: "#e7ebe4",
  muted: "rgba(231,235,228,0.55)",
  accent: "#ff6a33",
  field: "#56b585",
  road: "rgba(231,235,228,0.16)",
};

const CHAPTERS = [
  { from: 0, to: 0.25, title: "No signal out here", text: "Audit teams drive to sites where the network drops out completely." },
  { from: 0.25, to: 0.52, title: "Capture offline", text: "Every answer, photo and boundary is written to the tablet first. Nothing waits on a connection." },
  { from: 0.52, to: 0.78, title: "Sync on reconnect", text: "Back in coverage, the sync engine drains the queue to the server, record by record." },
  { from: 0.78, to: 1.01, title: "At provincial scale", text: "The same loop has run across more than 2,000 government sites." },
];

const CONT = contours([
  { cx: 520, cy: 360, rings: 13, step: 30, seed: 0.4 },
  { cx: 880, cy: 600, rings: 7, step: 26, seed: 2.2 },
  { cx: 120, cy: 120, rings: 7, step: 28, seed: 4.1 },
  { cx: 150, cy: 640, rings: 5, step: 24, seed: 1.7 },
]);

const SITES = [
  [-92, -58],
  [-8, -92],
  [86, -50],
  [-104, 46],
  [4, 66],
  [98, 52],
].map(([dx, dy], k) => {
  const cx = SITE_C.x + dx;
  const cy = SITE_C.y + dy;
  const r = 24;
  const a = k * 0.6;
  const pts = [0, 1, 2, 3].map((i) => {
    const t = a + (i * Math.PI) / 2 + Math.PI / 4;
    const rr = r * (0.85 + ((k * 7 + i * 3) % 5) * 0.06);
    return [cx + Math.cos(t) * rr * 1.25, cy + Math.sin(t) * rr * 0.85] as const;
  });
  return { cx, cy, pts, capture: 0.29 + k * 0.035, sync: 0.56 + k * 0.03 };
});

// Seeded scatter of other audited sites, revealed in the final zoom-out.
const FAR = (() => {
  let s = 7;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const out: { x: number; y: number; t: number }[] = [];
  for (let i = 0; i < 520; i++) {
    const ang = rnd() * Math.PI * 2;
    const rad = Math.pow(rnd(), 0.7) * 1250;
    out.push({ x: SITE_C.x + Math.cos(ang) * rad * 1.3, y: SITE_C.y + Math.sin(ang) * rad * 0.8, t: rad / 1250 });
  }
  return out;
})();

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function bez(t: number) {
  // Route from off-map left to the site cluster.
  const p0 = [-80, 640];
  const p1 = [220, 560];
  const p2 = [330, 300];
  const p3 = [SITE_C.x - 40, SITE_C.y + 6];
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
}

function draw(ctx: CanvasRenderingContext2D, cw: number, ch: number, p: number, paths: Path2D[]) {
  ctx.fillStyle = PAL.bg;
  ctx.fillRect(0, 0, cw, ch);

  // Camera: push in while driving, hold, then pull far out.
  const zIn = ease(seg(p, 0.04, 0.27));
  const zOut = ease(seg(p, 0.78, 0.97));
  const wide = cw > ch * 1.15;
  const fit = wide ? Math.max(cw / W, ch / H) : (cw / W) * 1.3;
  const zoom = fit * lerp(lerp(1, 1.75, zIn), wide ? 0.42 : 0.6, zOut);
  // On wide frames keep the action right of the captions; on tall frames, above them.
  const shiftX = wide ? (cw * 0.17) / zoom : 0;
  const shiftY = wide ? 0 : (ch * 0.16) / zoom;
  const fx = lerp(lerp(W / 2, SITE_C.x, zIn), SITE_C.x, zOut) - shiftX;
  const fy = lerp(lerp(H / 2, SITE_C.y - 30, zIn), SITE_C.y, zOut) + shiftY;

  ctx.save();
  ctx.translate(cw / 2, ch / 2);
  ctx.scale(zoom, zoom);
  ctx.translate(-fx, -fy);
  const px = 1 / zoom;

  // Terrain
  const terrain = 0.35 + 0.65 * seg(p, 0, 0.12);
  ctx.globalAlpha = terrain;
  CONT.forEach((c, i) => {
    ctx.strokeStyle = c.major ? PAL.contourMajor : PAL.contour;
    ctx.lineWidth = (c.major ? 1.8 : 1) * px;
    ctx.stroke(paths[i]);
  });
  ctx.globalAlpha = 1;

  // Road and the team driving it
  const drive = ease(seg(p, 0.02, 0.24));
  ctx.strokeStyle = PAL.road;
  ctx.lineWidth = 9 * px;
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let t = 0; t <= 1.001; t += 0.02) {
    const [x, y] = bez(t);
    t === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.strokeStyle = PAL.ink;
  ctx.lineWidth = 2 * px;
  ctx.setLineDash([6 * px, 7 * px]);
  ctx.beginPath();
  for (let t = 0; t <= drive + 0.0001; t += 0.01) {
    const [x, y] = bez(Math.min(t, drive));
    t === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.setLineDash([]);
  if (p < 0.8) {
    const [vx, vy] = bez(drive);
    ctx.fillStyle = PAL.ink;
    ctx.beginPath();
    ctx.arc(vx, vy, 6 * px, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(231,235,228,0.35)";
    ctx.lineWidth = 1.5 * px;
    ctx.beginPath();
    ctx.arc(vx, vy, (12 + 6 * Math.sin(p * 120)) * px, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Far sites (final chapter). Fully revealed dots share one path, so most frames are a single fill.
  const reveal = seg(p, 0.8, 0.98);
  if (reveal > 0) {
    const step = cw < 900 ? 2 : 1;
    const r = 4.5 * px;
    ctx.fillStyle = PAL.field;
    ctx.beginPath();
    for (let i = 0; i < FAR.length; i += step) {
      const d = FAR[i];
      if (clamp((reveal - d.t * 0.8) * 5) < 1) continue;
      ctx.moveTo(d.x + r, d.y);
      ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
    }
    ctx.fill();
    for (let i = 0; i < FAR.length; i += step) {
      const d = FAR[i];
      const a = clamp((reveal - d.t * 0.8) * 5);
      if (a <= 0 || a >= 1) continue;
      ctx.globalAlpha = a;
      ctx.beginPath();
      ctx.arc(d.x, d.y, r * (0.6 + a * 0.4), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // Sites
  const siteIn = seg(p, 0.2, 0.27);
  SITES.forEach((s) => {
    const captured = p >= s.capture;
    const synced = p >= s.sync + 0.05;
    ctx.globalAlpha = siteIn;
    ctx.beginPath();
    s.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    if (synced) {
      ctx.fillStyle = "rgba(86,181,133,0.22)";
      ctx.fill();
      ctx.strokeStyle = PAL.field;
      ctx.setLineDash([]);
    } else if (captured) {
      ctx.fillStyle = "rgba(255,106,51,0.2)";
      ctx.fill();
      ctx.strokeStyle = PAL.accent;
      ctx.setLineDash([]);
    } else {
      ctx.strokeStyle = "rgba(231,235,228,0.45)";
      ctx.setLineDash([5 * px, 4 * px]);
    }
    ctx.lineWidth = 2 * px;
    ctx.stroke();
    ctx.setLineDash([]);

    // Capture pin pops in
    const pop = seg(p, s.capture, s.capture + 0.02);
    if (pop > 0) {
      const r = 7 * px * (pop < 1 ? 1 + Math.sin(pop * Math.PI) * 0.6 : 1);
      ctx.fillStyle = synced ? PAL.field : PAL.bg;
      ctx.strokeStyle = synced ? PAL.field : PAL.accent;
      ctx.lineWidth = 2.5 * px;
      ctx.beginPath();
      ctx.arc(s.cx, s.cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Packet travels to the server
    const fly = seg(p, s.sync, s.sync + 0.05);
    if (fly > 0 && fly < 1) {
      const t = ease(fly);
      const x = lerp(s.cx, CLOUD.x, t);
      const y = lerp(s.cy, CLOUD.y, t) - Math.sin(t * Math.PI) * 30;
      ctx.fillStyle = PAL.accent;
      ctx.beginPath();
      ctx.arc(x, y, 4 * px, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,106,51,0.35)";
      ctx.lineWidth = 1.5 * px;
      ctx.beginPath();
      ctx.moveTo(s.cx, s.cy);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
  });

  // Server node
  const serverIn = seg(p, 0.5, 0.56) * (1 - seg(p, 0.8, 0.86));
  if (serverIn > 0) {
    ctx.globalAlpha = serverIn;
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 2 * px;
    ctx.fillStyle = PAL.bg;
    ctx.beginPath();
    ctx.roundRect(CLOUD.x - 28, CLOUD.y - 18, 56, 36, 10);
    ctx.fill();
    ctx.stroke();
    [0, 1].forEach((i) => {
      ctx.beginPath();
      ctx.moveTo(CLOUD.x - 16, CLOUD.y - 5 + i * 10);
      ctx.lineTo(CLOUD.x + 8, CLOUD.y - 5 + i * 10);
      ctx.stroke();
      ctx.fillStyle = PAL.field;
      ctx.beginPath();
      ctx.arc(CLOUD.x + 16, CLOUD.y - 5 + i * 10, 2.5, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

function useCanvas(progress: MotionValue<number>) {
  const ref = useRef<HTMLCanvasElement>(null);
  const paths = useRef<Path2D[] | null>(null);
  const raf = useRef(0);

  const render = () => {
    raf.current = 0;
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    if (!paths.current) paths.current = CONT.map((k) => new Path2D(k.d));
    draw(ctx, c.width, c.height, progress.get(), paths.current);
  };
  const schedule = () => {
    if (!raf.current) raf.current = requestAnimationFrame(render);
  };

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const resize = () => {
      // Phones get a lighter buffer; the film is soft vector art and 1.5x still looks crisp.
      const dpr = Math.min(c.clientWidth < 768 ? 1.5 : 2, window.devicePixelRatio || 1);
      const w = Math.round(c.clientWidth * dpr);
      const h = Math.round(c.clientHeight * dpr);
      // Reallocating the canvas is expensive and clears it, so only do it on a real size change.
      if (w === c.width && h === c.height) return;
      c.width = w;
      c.height = h;
      render();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useMotionValueEvent(progress, "change", schedule);
  return ref;
}

function Caption({ i, progress }: { i: number; progress: MotionValue<number> }) {
  const c = CHAPTERS[i];
  const first = i === 0;
  const last = i === CHAPTERS.length - 1;
  const range = [Math.max(0, c.from - 0.03), c.from + 0.03, Math.min(0.99, c.to - 0.05), Math.min(1, c.to)];
  const opacity = useTransform(progress, range, [first ? 1 : 0, 1, 1, last ? 1 : 0]);
  const y = useTransform(progress, range, [first ? 0 : 24, 0, 0, last ? 0 : -24]);
  return (
    <motion.div className="story-caption" style={{ opacity, y }} aria-hidden={false}>
      <p className="story-chapter">{`${i + 1} / ${CHAPTERS.length}`}</p>
      <h3>{c.title}</h3>
      <p>{c.text}</p>
    </motion.div>
  );
}

function Hud({ progress }: { progress: MotionValue<number> }) {
  const label = useRef<HTMLSpanElement>(null);
  const queued = useRef<HTMLSpanElement>(null);
  const synced = useRef<HTMLSpanElement>(null);
  const bars = useRef<HTMLSpanElement>(null);
  useMotionValueEvent(progress, "change", (p) => {
    const online = p >= 0.54;
    const q = SITES.filter((s) => p >= s.capture && p < s.sync + 0.05).length;
    let done = SITES.filter((s) => p >= s.sync + 0.05).length;
    if (p > 0.8) done = Math.round(lerp(6, 2000, ease(seg(p, 0.8, 0.97))));
    if (label.current) label.current.textContent = online ? "Online" : "No signal";
    if (bars.current) bars.current.dataset.online = String(online);
    if (queued.current) queued.current.textContent = String(q);
    if (synced.current) synced.current.textContent = done.toLocaleString("en-US") + (p > 0.96 ? "+" : "");
  });
  return (
    <div className="story-hud" aria-hidden>
      <span className="story-pill">
        <span ref={bars} className="story-bars" data-online="false">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span ref={label}>No signal</span>
      </span>
      <span className="story-pill">
        <span className="story-swatch q" />
        Queued <b ref={queued}>0</b>
      </span>
      <span className="story-pill">
        <span className="story-swatch s" />
        Synced <b ref={synced}>0</b>
      </span>
    </div>
  );
}

export function FieldStory() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Touch scrolling arrives in uneven steps, so the playhead eases toward the scroll position
  // instead of jumping to it. That keeps the film gliding on phones. Reduced motion skips it.
  const smooth = useSpring(scrollYProgress, { stiffness: 260, damping: 42, mass: 0.6, restDelta: 0.0002 });
  const play = reduce ? scrollYProgress : smooth;
  const canvas = useCanvas(play);
  const bar = useTransform(play, [0, 1], [0, 1]);

  return (
    <section ref={ref} className="story" style={{ height: "460vh" }} aria-label="How my field apps work, told as a scroll animation">
      <div className="story-sticky">
        <div className="story-frame">
          <canvas ref={canvas} className="story-canvas" />
          <div className="story-shade" />
          <Hud progress={play} />
          <div className="story-captions">
            {CHAPTERS.map((_, i) => (
              <Caption key={i} i={i} progress={play} />
            ))}
          </div>
          <div className="story-progress">
            <motion.span style={{ scaleX: bar }} />
          </div>
        </div>
      </div>
    </section>
  );
}
