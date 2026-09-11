import React, { createContext, useContext, useEffect, useState } from "react";
import { Platform } from "react-native";
import { Colors, ThemeColors } from "../constants/theme";

type ThemeContextType = {
  isDark: boolean;
  toggle: () => void;
  colors: ThemeColors;
};

const STORAGE_KEY = "portfolio-theme";

const ThemeContext = createContext<ThemeContextType>({
  isDark: true,
  toggle: () => {},
  colors: Colors.dark,
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(true);

  // Restore the saved preference after hydration so static HTML matches.
  useEffect(() => {
    if (Platform.OS !== "web") return;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setIsDark(saved === "dark");
    } catch {}
  }, []);

  useEffect(() => {
    if (Platform.OS !== "web" || typeof document === "undefined") return;
    document.body.style.backgroundColor = (isDark ? Colors.dark : Colors.light).background;
  }, [isDark]);

  const toggle = () =>
    setIsDark((v) => {
      if (Platform.OS === "web") {
        try {
          window.localStorage.setItem(STORAGE_KEY, v ? "light" : "dark");
        } catch {}
      }
      return !v;
    });

  return (
    <ThemeContext.Provider
      value={{ isDark, toggle, colors: isDark ? Colors.dark : Colors.light }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
