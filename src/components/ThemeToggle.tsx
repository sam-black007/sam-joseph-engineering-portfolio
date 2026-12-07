"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "sj_portfolio_theme";
const THEME_EVENT = "sj-theme-change";

function subscribe(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): boolean {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved) return saved === "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function getServerSnapshot(): boolean {
  return false;
}

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const toggleTheme = () => {
    const nextDark = !isDark;
    window.localStorage.setItem(STORAGE_KEY, nextDark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", nextDark);
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={
        compact
          ? "inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded border border-[#CBD5E1] bg-[#FFFFFF] p-2 text-[#0B1F3A] transition-colors hover:bg-[#F8FAFC]"
          : "inline-flex items-center gap-1.5 rounded border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-medium text-[#475569] transition-colors hover:border-[#0F766E]/50 hover:text-[#0B1F3A]"
      }
    >
      {isDark ? (
        <Sun className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
      ) : (
        <Moon className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
      )}
    </button>
  );
}
