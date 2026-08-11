"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { ThemeMode, ColorMode } from "@/types";

interface ThemeContextType {
  theme: ThemeMode;
  colorMode: ColorMode;
  setTheme: (theme: ThemeMode) => void;
  setColorMode: (colorMode: ColorMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("light");
  const [colorMode, setColorModeState] = useState<ColorMode>("blue");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Read initial settings from localStorage
    const savedTheme = (localStorage.getItem("ablespace_theme") as ThemeMode) || "light";
    const savedColorMode = (localStorage.getItem("ablespace_color_mode") as ColorMode) || "blue";

    setThemeState(savedTheme);
    setColorModeState(savedColorMode);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const root = document.documentElement;

    // Apply dark class
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    // Apply color mode attribute
    root.setAttribute("data-color-mode", colorMode);

    // Save to localStorage
    localStorage.setItem("ablespace_theme", theme);
    localStorage.setItem("ablespace_color_mode", colorMode);
  }, [theme, colorMode, mounted]);

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
  };

  const setColorMode = (newColorMode: ColorMode) => {
    setColorModeState(newColorMode);
  };

  const toggleTheme = () => {
    setThemeState((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, colorMode, setTheme, setColorMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
