import { Platform } from "react-native";

export const Colors = {
  dark: {
    background: "#07090D",
    backgroundAlt: "#0B0E14",
    surface: "#0F131A",
    surfaceHover: "#141922",
    border: "rgba(255,255,255,0.08)",
    borderStrong: "rgba(255,255,255,0.16)",
    text: "#EDEFF3",
    textSecondary: "#A1A8B3",
    textMuted: "#6B7280",
    accent: "#2DD4BF",
    accentSoft: "rgba(45,212,191,0.10)",
    accentBorder: "rgba(45,212,191,0.28)",
    accentGlow: "rgba(45,212,191,0.18)",
    onAccent: "#04201C",
    success: "#22C55E",
    navBg: "rgba(7,9,13,0.78)",
    phoneFrame: "#1B2029",
  },
  light: {
    background: "#FAFAF9",
    backgroundAlt: "#F3F4F2",
    surface: "#FFFFFF",
    surfaceHover: "#F7F8F7",
    border: "rgba(15,23,42,0.09)",
    borderStrong: "rgba(15,23,42,0.18)",
    text: "#0B1220",
    textSecondary: "#475467",
    textMuted: "#7A8494",
    accent: "#0D9488",
    accentSoft: "rgba(13,148,136,0.08)",
    accentBorder: "rgba(13,148,136,0.28)",
    accentGlow: "rgba(13,148,136,0.14)",
    onAccent: "#FFFFFF",
    success: "#16A34A",
    navBg: "rgba(250,250,249,0.82)",
    phoneFrame: "#0B1220",
  },
};

export type ThemeColors = typeof Colors.dark;

const isWeb = Platform.OS === "web";

export const Fonts = {
  display: isWeb ? "'Space Grotesk', 'Inter', system-ui, sans-serif" : undefined,
  body: isWeb
    ? "'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    : undefined,
  mono: isWeb
    ? "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    : Platform.OS === "ios"
      ? "Menlo"
      : "monospace",
};

export const Layout = {
  maxWidth: 1120,
};
