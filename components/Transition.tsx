import { useGlobalSearchParams, usePathname, useRouter } from "expo-router";
import Lenis from "lenis";
import { cancelFrame, frame, useAnimate, useReducedMotion } from "motion/react";
import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { EASE_IO } from "./motion";

type Ctx = { navigate: (href: string) => void };
const TransitionContext = createContext<Ctx>({ navigate: () => {} });
export const usePageTransition = () => useContext(TransitionContext);

const LABELS: Record<string, string> = {
  "/": "Home",
  "/projects": "Work",
  "/project": "Case study",
  "/about": "About",
  "/contact": "Contact",
};

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Path plus query, so /project?id=a to /project?id=b counts as a new page. */
function useRouteKey() {
  const pathname = usePathname();
  const params = useGlobalSearchParams();
  return pathname + JSON.stringify(params);
}

/** Smooth scrolling for the whole document. Off when the visitor prefers reduced motion. */
function useSmoothScroll() {
  const routeKey = useRouteKey();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Lenis runs inside Motion's frame loop, so the scroll position and every scroll-linked
    // animation update in the same frame. Two separate rAF loops make mouse-wheel scrolling judder.
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, autoRaf: false });
    const tick = (data: { timestamp: number }) => lenis.raf(data.timestamp);
    frame.update(tick, true);
    window.__lenis = lenis;
    return () => {
      cancelFrame(tick);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);
  useEffect(() => {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [routeKey]);
}

/**
 * Route changes play a curtain: it rises over the old page carrying the destination's
 * name, the route swaps underneath, then it lifts off the new page.
 */
export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scope, animate] = useAnimate();
  const [label, setLabel] = useState("Sean-Lee Brits");
  // "true": server HTML (CSS fallback lift), "loading": JS loader running, "false": done.
  const [intro, setIntro] = useState<"true" | "loading" | "false">("true");
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const loaderDone = useRef(false);
  const busy = useRef(false);
  const routeKey = useRouteKey();

  useSmoothScroll();

  // First-load screen: counts up while fonts and the first screen's images load, then lifts.
  // Stays at least MIN so it never flickers, and never longer than MAX on a slow connection.
  useEffect(() => {
    const el = scope.current;
    if (!el || reduce || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      loaderDone.current = true;
      setIntro("false");
      return;
    }
    const MIN = 700;
    const MAX = 2200;
    const start = performance.now();
    let target = 0.08;
    let shown = 0;
    let raf = 0;
    let cancelled = false;
    setIntro("loading");
    window.__lenis?.stop();

    const firstScreenImages = Array.from(document.querySelectorAll<HTMLImageElement>("main img")).filter(
      (img) => img.getBoundingClientRect().top < window.innerHeight * 1.2
    );
    const tasks: Promise<unknown>[] = [
      document.fonts?.ready ?? Promise.resolve(),
      document.readyState === "complete" ? Promise.resolve() : new Promise((r) => window.addEventListener("load", r, { once: true })),
      ...firstScreenImages.map((img) => (img.decode ? img.decode() : Promise.resolve()).catch(() => undefined)),
    ];
    const share = 0.92 / tasks.length;
    tasks.forEach((t) => t.then(() => (target += share)));

    const finish = async () => {
      if (cancelled) return;
      window.__lenis?.start();
      await animate(el, { y: ["0%", "-101%"] }, { duration: 0.85, ease: EASE_IO });
      if (cancelled) return;
      loaderDone.current = true;
      setIntro("false");
    };

    const tick = () => {
      const t = performance.now() - start;
      const goal = t >= MAX ? 1 : Math.min(target, t / MIN);
      shown += (goal - shown) * 0.16;
      if (goal - shown < 0.004) shown = goal;
      if (count.current) count.current.textContent = String(Math.round(shown * 100));
      if (bar.current) bar.current.style.transform = `scaleX(${shown})`;
      if (shown >= 1) finish();
      else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const navigate = useCallback(
    async (href: string) => {
      const path = href.split("?")[0];
      if (href === pathname || busy.current || !loaderDone.current) return;
      if (reduce || !scope.current) {
        router.push(href as any);
        return;
      }
      busy.current = true;
      setLabel(LABELS[path] ?? "Sean-Lee Brits");
      window.__lenis?.stop();
      await animate(scope.current, { y: ["101%", "0%"] }, { duration: 0.6, ease: EASE_IO });
      router.push(href as any);
    },
    [pathname, reduce, router, animate, scope]
  );

  // Once the new route has rendered, lift the curtain.
  useEffect(() => {
    if (!busy.current || !scope.current) return;
    const el = scope.current;
    const run = async () => {
      window.__lenis?.start();
      await animate(el, { y: ["0%", "-101%"] }, { duration: 0.8, ease: EASE_IO, delay: 0.12 });
      busy.current = false;
    };
    run();
  }, [routeKey, animate, scope]);

  return (
    <TransitionContext.Provider value={{ navigate }}>
      {children}
      <div ref={scope} className="curtain" data-intro={intro} aria-hidden>
        <div className="curtain-label">
          {label}
          <span className="accent">.</span>
        </div>
        <span ref={count} className="curtain-count">
          0
        </span>
        <span ref={bar} className="curtain-bar" />
      </div>
    </TransitionContext.Provider>
  );
}

/** A real anchor (works without JS, crawlable) that routes through the curtain. */
export function A({
  href,
  children,
  className,
  onClick,
  ...rest
}: { href: string; children: React.ReactNode; className?: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const { navigate } = usePageTransition();
  const external = /^(https?:|mailto:|tel:)/.test(href);
  const newTab = href.startsWith("http");
  return (
    <a
      href={href}
      className={className}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      onClick={(e) => {
        onClick?.(e);
        if (external || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        navigate(href);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
