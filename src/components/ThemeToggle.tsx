"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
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
  return true;
}

function getServerSnapshot(): boolean {
  return true;
}

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const applyTheme = (nextDark: boolean) => {
    window.localStorage.setItem(STORAGE_KEY, nextDark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", nextDark);
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  const toggleTheme = () => {
    const nextDark = !isDark;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!prefersReduced && typeof doc.startViewTransition === "function") {
      const rect = buttonRef.current?.getBoundingClientRect();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 40;
      const y = rect ? rect.top + rect.height / 2 : 32;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      const transition = doc.startViewTransition(() => {
        applyTheme(nextDark);
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 520,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {
          // Ignore view-transition abort errors on rapid double-clicks
        });
      return;
    }

    applyTheme(nextDark);
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      role="switch"
      aria-checked={isDark}
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`group relative inline-flex shrink-0 items-center rounded-full border p-1 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
        compact ? "h-9 w-16" : "h-8 w-14"
      } ${
        isDark
          ? "border-[#F59E0B]/50 bg-[#0B1220] shadow-[inset_0_1px_3px_rgba(0,0,0,0.6),0_0_12px_rgba(245,158,11,0.18)]"
          : "border-[#CBD5E1] bg-[#E0F2FE] shadow-[inset_0_1px_2px_rgba(15,23,42,0.08)]"
      }`}
    >
      {/* Twinkling sky accents */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-2 top-2 h-1 w-1 rounded-full bg-[#FDE68A] transition-all duration-300 ${
          isDark ? "scale-100 opacity-90" : "scale-0 opacity-0"
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-3.5 bottom-2 h-0.5 w-0.5 rounded-full bg-[#5EEAD4] transition-all duration-500 ${
          isDark ? "scale-100 opacity-80" : "scale-0 opacity-0"
        }`}
      />

      {/* Sliding Spring Thumb */}
      <span
        aria-hidden="true"
        className={`relative flex items-center justify-center rounded-full shadow-sm transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none ${
          compact ? "h-6.5 w-6.5" : "h-5.5 w-5.5"
        } ${
          isDark
            ? `${compact ? "translate-x-7" : "translate-x-6"} bg-[#F59E0B] text-[#081426]`
            : "translate-x-0 bg-[#FFFFFF] text-[#D97706]"
        }`}
      >
        <Sun
          className={`absolute h-3.5 w-3.5 transition-all duration-300 ${
            isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
          }`}
        />
        <Moon
          className={`absolute h-3.5 w-3.5 transition-all duration-300 ${
            isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
          }`}
        />
      </span>
    </button>
  );
}
