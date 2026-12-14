"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  Award,
  Bot,
  Briefcase,
  Cog,
  Compass,
  Factory,
  FileText,
  Plane,
  Radio,
  Settings,
  User,
} from "lucide-react";

type RouteTheme =
  | "skills"
  | "cv"
  | "projects"
  | "manufacturing"
  | "ai-robotics"
  | "experience"
  | "about"
  | "achievements"
  | "contact"
  | "home";

function getRouteTheme(pathname: string): { theme: RouteTheme; label: string } {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean.startsWith("/skills")) {
    return { theme: "skills", label: "CAPABILITY MATRIX // 17 DOMAINS" };
  }
  if (clean.startsWith("/cv")) {
    return { theme: "cv", label: "ENGINEERING CV // DOCUMENT READY" };
  }
  if (clean.startsWith("/projects")) {
    return { theme: "projects", label: "SYSTEM DOSSIER // HARDWARE & AI" };
  }
  if (clean.startsWith("/manufacturing")) {
    return { theme: "manufacturing", label: "FABRICATION & CAD LAB" };
  }
  if (clean.startsWith("/ai-robotics")) {
    return { theme: "ai-robotics", label: "AI & ROBOTICS // CONTROL STACK" };
  }
  if (clean.startsWith("/experience")) {
    return { theme: "experience", label: "INDUSTRY RECORD // 4 ORGS" };
  }
  if (clean.startsWith("/about")) {
    return { theme: "about", label: "ENGINEER DOSSIER // PROFILE" };
  }
  if (clean.startsWith("/achievements")) {
    return { theme: "achievements", label: "VERIFICATION LEDGER" };
  }
  if (clean.startsWith("/contact")) {
    return { theme: "contact", label: "DIRECT UPLINK // CONTACT" };
  }
  return { theme: "home", label: "SAM JOSEPH THIMOTHY // LAB" };
}

function RouteAnimationVisual({ theme }: { theme: RouteTheme }) {
  if (theme === "skills") {
    return (
      <div className="relative flex h-20 w-28 items-center justify-center">
        <Cog className="anim-gear-cw h-11 w-11 text-[#0D9488]" aria-hidden="true" />
        <Settings
          className="anim-gear-ccw -ml-2 mt-5 h-7 w-7 text-[#F59E0B]"
          aria-hidden="true"
        />
        <Cog
          className="anim-gear-fly-tr absolute right-1 top-1 h-5 w-5 text-[#5EEAD4]"
          aria-hidden="true"
        />
        <Cog
          className="anim-gear-fly-bl absolute bottom-1 left-1 h-4 w-4 text-[#FDE68A]"
          aria-hidden="true"
        />
      </div>
    );
  }

  if (theme === "cv") {
    return (
      <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-lg border border-[#0D9488]/50 bg-[#081426]/90">
        <FileText className="h-10 w-10 text-[#F8FAFC]" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="anim-cv-scan absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#5EEAD4] to-transparent shadow-[0_0_10px_#5EEAD4]"
        />
      </div>
    );
  }

  if (theme === "projects") {
    return (
      <div className="relative flex h-20 w-24 items-center justify-center">
        <div
          aria-hidden="true"
          className="anim-radar-ping absolute h-16 w-16 rounded-full border border-[#0D9488]/60"
        />
        <Plane
          className="anim-uav-fly h-9 w-9 text-[#5EEAD4]"
          aria-hidden="true"
        />
      </div>
    );
  }

  if (theme === "manufacturing") {
    return (
      <div className="relative flex h-20 w-24 items-center justify-center">
        <Factory className="h-10 w-10 text-[#F59E0B]" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="anim-cv-scan absolute inset-x-2 h-0.5 bg-[#F59E0B] shadow-[0_0_10px_#F59E0B]"
        />
      </div>
    );
  }

  if (theme === "ai-robotics") {
    return (
      <div className="relative flex h-20 w-20 items-center justify-center">
        <span
          aria-hidden="true"
          className="anim-radar-ping absolute h-16 w-16 rounded-full border border-[#5EEAD4]/60"
        />
        <Bot className="h-10 w-10 text-[#5EEAD4]" aria-hidden="true" />
      </div>
    );
  }

  if (theme === "experience") {
    return (
      <div className="relative flex h-20 w-20 items-center justify-center">
        <Briefcase className="h-10 w-10 text-[#F59E0B]" aria-hidden="true" />
      </div>
    );
  }

  if (theme === "about") {
    return (
      <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#0D9488]/50">
        <User className="h-9 w-9 text-[#5EEAD4]" aria-hidden="true" />
      </div>
    );
  }

  if (theme === "achievements") {
    return (
      <div className="relative flex h-20 w-20 items-center justify-center">
        <span
          aria-hidden="true"
          className="anim-radar-ping absolute h-16 w-16 rounded-full border border-[#F59E0B]/60"
        />
        <Award className="h-10 w-10 text-[#F59E0B]" aria-hidden="true" />
      </div>
    );
  }

  if (theme === "contact") {
    return (
      <div className="relative flex h-20 w-20 items-center justify-center">
        <span
          aria-hidden="true"
          className="anim-radar-ping absolute h-16 w-16 rounded-full border border-[#0D9488]/70"
        />
        <Radio className="h-10 w-10 text-[#5EEAD4]" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className="relative flex h-20 w-20 items-center justify-center">
      <Compass className="anim-gear-cw h-10 w-10 text-[#5EEAD4]" aria-hidden="true" />
    </div>
  );
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prevPathRef = useRef<string | null>(null);
  const [transitionKey, setTransitionKey] = useState<string | null>(null);

  useEffect(() => {
    if (prevPathRef.current === null) {
      prevPathRef.current = pathname;
      return;
    }

    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      setTransitionKey(`${pathname}-${Date.now()}`);
      const timer = window.setTimeout(() => {
        setTransitionKey(null);
      }, 560);

      return () => window.clearTimeout(timer);
    }
  }, [pathname]);

  const { theme, label } = getRouteTheme(pathname);

  return (
    <>
      <div
        key={`sweep-${pathname}`}
        aria-hidden="true"
        className="route-sweep pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-gradient-to-r from-[#0F766E] via-[#F59E0B] to-[#0F766E] print:hidden"
      />

      {transitionKey ? (
        <div
          key={transitionKey}
          aria-hidden="true"
          className="route-overlay-fade pointer-events-none fixed inset-0 z-50 flex items-center justify-center print:hidden"
        >
          <div className="flex flex-col items-center gap-2.5 rounded-xl border border-[#1E3A5F] bg-[#081426]/92 px-7 py-5 text-[#FFFFFF] shadow-2xl backdrop-blur-md">
            <RouteAnimationVisual theme={theme} />
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[#CBD5E1]">
              {label}
            </span>
          </div>
        </div>
      ) : null}

      <div key={pathname} className="page-enter">
        {children}
      </div>
    </>
  );
}
