"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "sj_portfolio_theme";

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialDark = saved ? saved === "dark" : prefersDark;
    root.classList.toggle("dark", initialDark);
    setIsDark(initialDark);
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    document.documentElement.classList.toggle("dark", nextDark);
    window.localStorage.setItem(STORAGE_KEY, nextDark ? "dark" : "light");
    setIsDark(nextDark);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={mounted ? isDark : false}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={
        compact
          ? "inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded border border-[#CBD5E1] bg-[#FFFFFF] p-2 text-[#0B1F3A] transition-colors hover:bg-[#F8FAFC]"
          : "inline-flex items-center gap-1.5 rounded border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-medium text-[#475569] transition-colors hover:border-[#0F766E]/50 hover:text-[#0B1F3A]"
      }
    >
      {mounted && isDark ? (
        <Sun className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
      ) : (
        <Moon className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
      )}
      {!compact ? (
        <span className="font-mono-tech text-[11px]">
          {mounted && isDark ? "Light" : "Dark"}
        </span>
      ) : null}
    </button>
  );
}
