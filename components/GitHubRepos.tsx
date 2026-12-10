import { motion, useReducedMotion } from "motion/react";
import React, { useEffect, useState } from "react";
import { PROFILE } from "../constants/content";
import { ArrowUpRight, Clock, Code, GithubLogo, Star } from "./Icon";
import { EASE } from "./motion";

type Repo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
};

const CACHE_KEY = "gh-repos-v1";
const CACHE_MS = 30 * 60 * 1000;

function timeAgo(iso: string) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (days < 1) return "today";
  if (days < 2) return "yesterday";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} ${months === 1 ? "month" : "months"} ago`;
  const years = Math.floor(months / 12);
  return `${years} ${years === 1 ? "year" : "years"} ago`;
}

/** Live list of public repositories from the GitHub REST API (no key, cached per session). */
export function GitHubRepos() {
  const reduce = useReducedMotion();
  const [state, setState] = useState<{ status: "loading" | "ready" | "error"; repos: Repo[] }>({ status: "loading", repos: [] });

  useEffect(() => {
    let cancelled = false;
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? "null");
      if (cached && Date.now() - cached.t < CACHE_MS) {
        setState({ status: "ready", repos: cached.repos });
        return;
      }
    } catch {}
    fetch(`https://api.github.com/users/${PROFILE.githubHandle}/repos?sort=pushed&per_page=12`, {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: Repo[]) => {
        const repos = data.filter((r) => !r.fork).slice(0, 6);
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), repos }));
        } catch {}
        if (!cancelled) setState({ status: "ready", repos });
      })
      .catch(() => !cancelled && setState({ status: "error", repos: [] }));
    return () => {
      cancelled = true;
    };
  }, []);

  if (state.status === "loading") {
    return (
      <div className="repos" aria-busy="true" aria-label="Loading repositories">
        {[0, 1, 2].map((i) => (
          <div key={i} className="repo">
            <div className="skeleton" style={{ height: 26, width: "60%" }} />
            <div className="skeleton" style={{ height: 14, width: "90%" }} />
            <div className="skeleton" style={{ height: 14, width: "70%" }} />
            <div className="skeleton" style={{ height: 14, width: "40%", marginTop: "auto" }} />
          </div>
        ))}
      </div>
    );
  }

  if (state.status === "error" || state.repos.length === 0) {
    return (
      <div className="repo" style={{ maxWidth: 520 }}>
        <GithubLogo size={32} />
        <p className="t-lead" style={{ fontSize: 20 }}>
          {state.status === "error" ? "GitHub didn't answer just now." : "No public repositories yet."}
        </p>
        <a className="link" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
          Open my GitHub profile <ArrowUpRight className="icon icon-arrow-ne" />
        </a>
      </div>
    );
  }

  return (
    <div className="repos">
      {state.repos.map((r, i) => (
        <motion.a
          key={r.id}
          className="repo"
          href={r.html_url}
          target="_blank"
          rel="noopener noreferrer"
          initial={reduce ? false : { opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: EASE, delay: i * 0.07 }}
        >
          <span className="repo-name">
            {r.name}
            <ArrowUpRight size={20} style={{ flex: "0 0 auto" }} />
          </span>
          <span className="t-small">{r.description ?? "No description yet."}</span>
          <span className="repo-foot">
            {r.language && (
              <span>
                <Code size={16} />
                {r.language}
              </span>
            )}
            <span>
              <Star size={16} />
              {r.stargazers_count}
            </span>
            <span>
              <Clock size={16} />
              {timeAgo(r.pushed_at)}
            </span>
          </span>
        </motion.a>
      ))}
    </div>
  );
}
