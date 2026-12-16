import { useCallback, useEffect, useState } from "react";

export type Theme = "dark" | "light";

// Doit rester synchronisé avec le script inline de index.html (anti-flash).
const STORAGE_KEY = "eclat-site-theme";

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // Le stockage local peut être bloqué : le thème sombre reste le défaut.
  }
  return "dark";
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#08080b" : "#f4f2ee");
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Le thème reste appliqué jusqu'au rechargement.
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }, []);

  return { theme, toggleTheme };
}
