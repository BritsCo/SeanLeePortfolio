import { useState } from "react";
import { Image } from "react-native";

/** Resolves a require()'d image to a URL usable in a plain <img>. */
export function uri(src: any): string {
  if (!src) return "";
  if (typeof src === "string") return src;
  if (typeof src === "object") {
    if (typeof src.uri === "string") return src.uri;
    if (src.default) return uri(src.default);
  }
  return (Image as any).resolveAssetSource?.(src)?.uri ?? "";
}

export async function copyToClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/** Copies text and exposes a short-lived "copied" key for confirmation UI. */
export function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async (key: string, text: string) => {
    if (await copyToClipboard(text)) {
      setCopied(key);
      setTimeout(() => setCopied((c) => (c === key ? null : c)), 1800);
    }
  };
  return { copied, copy };
}

/** A closed, gently irregular contour ring (the survey-plan motif). */
export function ring(cx: number, cy: number, r: number, seed: number, sx = 1.3, sy = 0.82) {
  const n = 72;
  let d = "";
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + 0.13 * Math.sin(3 * a + seed) + 0.06 * Math.sin(5 * a + seed * 1.7) + 0.04 * Math.cos(2 * a + seed * 0.6);
    d += `${i ? "L" : "M"}${(cx + Math.cos(a) * r * k * sx).toFixed(1)} ${(cy + Math.sin(a) * r * k * sy).toFixed(1)}`;
  }
  return `${d}Z`;
}

export function contours(peaks: { cx: number; cy: number; rings: number; step: number; seed: number }[]) {
  const out: { d: string; major: boolean; i: number }[] = [];
  peaks.forEach((p) => {
    for (let i = 1; i <= p.rings; i++) {
      out.push({ d: ring(p.cx, p.cy, i * p.step, p.seed + i * 0.12), major: i % 5 === 0, i });
    }
  });
  return out;
}
