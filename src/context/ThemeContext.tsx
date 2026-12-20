import React, { createContext, useContext, useState, useEffect } from "react";

interface ThemeContextType {
  isLightMode: boolean;
  theme: "light" | "dark";
  toggleTheme: () => void;
  setTheme: (theme: "light" | "dark") => void;
}

const ThemeContext = createContext<ThemeContextType>({
  isLightMode: true,
  theme: "light",
  toggleTheme: () => {},
  setTheme: () => {}
});

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<"light" | "dark">(() => {
    try {
      const saved = localStorage.getItem("hairvision_theme");
      if (saved === "dark") return "dark";
      return "light"; // Default to LIGHT as requested ("fond de plateforme en clair")
    } catch {
      return "light";
    }
  });

  const isLightMode = theme === "light";

  const setTheme = (newTheme: "light" | "dark") => {
    setThemeState(newTheme);
    try {
      localStorage.setItem("hairvision_theme", newTheme);
    } catch {}
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  useEffect(() => {
    try {
      localStorage.setItem("hairvision_theme", theme);
    } catch {}

    if (theme === "light") {
      document.documentElement.classList.add("theme-light");
      document.documentElement.classList.remove("theme-dark");
      document.body.style.backgroundColor = "#F8F9FA";
      document.body.style.color = "#18181B";
    } else {
      document.documentElement.classList.add("theme-dark");
      document.documentElement.classList.remove("theme-light");
      document.body.style.backgroundColor = "#050505";
      document.body.style.color = "#F4F4F5";
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ isLightMode, theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
