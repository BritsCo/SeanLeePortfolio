import { useGlobalSearchParams, usePathname, useRouter } from "expo-router";
import Lenis from "lenis";
import { useAnimate, useReducedMotion } from "motion/react";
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
    const lenis = new Lenis({ lerp: 0.11, autoRaf: true });
    window.__lenis = lenis;
    return () => {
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
  const [intro, setIntro] = useState(true);
  const busy = useRef(false);
  const routeKey = useRouteKey();

  useSmoothScroll();

  useEffect(() => {
    const t = setTimeout(() => setIntro(false), 1500);
    return () => clearTimeout(t);
  }, []);

  const navigate = useCallback(
    async (href: string) => {
      const path = href.split("?")[0];
      if (href === pathname || busy.current) return;
      if (reduce || !scope.current) {
        router.push(href as any);
        return;
      }
      busy.current = true;
      setIntro(false);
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
      <div ref={scope} className="curtain" data-intro={intro ? "true" : "false"} aria-hidden>
        <div className="curtain-label">
          {label}
          <span className="accent">.</span>
        </div>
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
