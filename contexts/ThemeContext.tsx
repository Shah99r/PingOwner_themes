"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Theme = "original" | "glassy" | "morphism" | "neomorphism";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("original");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Read theme from localStorage after mount to avoid hydration mismatch
    try {
      const savedTheme = localStorage.getItem("pingowner-theme") as Theme | null;
      if (savedTheme === "original" || savedTheme === "glassy" || savedTheme === "morphism" || savedTheme === "neomorphism") {
        setThemeState(savedTheme);
      }
    } catch (e) {
      // localStorage not available
    }
  }, []);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    try {
      localStorage.setItem("pingowner-theme", newTheme);
    } catch (e) {
      // localStorage not available
    }
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute("data-theme", newTheme);
    }
  };

  useEffect(() => {
    if (mounted && typeof document !== 'undefined') {
      document.documentElement.setAttribute("data-theme", theme);
    }
  }, [theme, mounted]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    // Return default values for SSR
    return {
      theme: "original" as Theme,
      setTheme: () => {},
    };
  }
  return context;
}
