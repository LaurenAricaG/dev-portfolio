"use client";

import { useEffect, useState } from "react";
import useTheme from "@/store/useTheme";
import { FiMoon, FiSun } from "react-icons/fi";

const ThemeToggle = () => {
  const theme = useTheme((state) => state.theme);
  const setTheme = useTheme((state) => state.setTheme);
  const toggleTheme = useTheme((state) => state.toggleTheme);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const raw = localStorage.getItem("lauren-theme-storage");
    if (!raw) {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
        .matches
        ? "dark"
        : "light";
      setTheme(systemTheme);
      return;
    }

    try {
      const parsed = JSON.parse(raw)?.state?.theme;
      if (parsed === "light" || parsed === "dark") {
        document.documentElement.classList.toggle("dark", parsed === "dark");
      }
    } catch {
      // Ignore malformed storage
    }
  }, [setTheme]);

  if (!mounted) {
    return (
      <div className="capsula-nav-flotante w-11 h-11 rounded-full shrink-0" />
    );
  }

  return (
    <button
      type="button"
      className="capsula-nav-flotante boton-interactivo w-11 h-11 rounded-full flex items-center justify-center cursor-pointer hover:border-status/50"
      onClick={toggleTheme}
      aria-label={
        theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
      }
      title={theme === "dark" ? "Modo claro" : "Modo oscuro"}
    >
      {theme === "light" ? (
        <FiMoon className="w-4 h-4 text-status" />
      ) : (
        <FiSun className="w-4 h-4 text-status" />
      )}
    </button>
  );
};

export default ThemeToggle;
