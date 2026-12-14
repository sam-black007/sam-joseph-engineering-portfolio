"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  Activity,
  Award,
  Bot,
  BrainCircuit,
  Briefcase,
  Cog,
  Compass,
  Factory,
  FileText,
  Gauge,
  Radio,
  Settings,
  Sprout,
  Sun,
  User,
} from "lucide-react";

type RouteTheme =
  | "skills"
  | "cv"
  | "drone"
  | "agriculture"
  | "robotics"
  | "solar"
  | "assistive"
  | "ai"
  | "projects"
  | "manufacturing"
  | "ai-robotics"
  | "experience"
  | "about"
  | "achievements"
  | "contact"
  | "home";

const OVERLAY_DURATION_MS = 2200;

function getRouteTheme(pathname: string): {
  theme: RouteTheme;
  label: string;
  sublabel: string;
} {
  const clean = pathname.replace(/\/+$/, "") || "/";

  // Specific Project Dossiers
  if (clean.includes("/projects/")) {
    const slug = clean.split("/projects/")[1]?.split("/")[0] ?? "";

    if (
      slug.includes("uav") ||
      slug.includes("topo-x5") ||
      slug.includes("lidar-multirotor")
    ) {
      return {
        theme: "drone",
        label: "AERIAL UAV SYSTEM // FLIGHT & FEA",
        sublabel: slug.replace(/-/g, " ").toUpperCase(),
      };
    }

    if (
      slug.includes("arator") ||
      slug.includes("synterra") ||
      slug.includes("seed-dropping")
    ) {
      return {
        theme: "agriculture",
        label: "AGRICULTURAL ROBOTICS // FIELD SYSTEMS",
        sublabel: slug.replace(/-/g, " ").toUpperCase(),
      };
    }

    if (slug.includes("helios")) {
      return {
        theme: "solar",
        label: "HELIOS MOTION // DUAL-AXIS SOLAR",
        sublabel: "TRACKING & DUAL-MCU TELEMETRY",
      };
    }

    if (slug.includes("intent")) {
      return {
        theme: "assistive",
        label: "ASSISTIVE MOBILITY // ESP-NOW + IMU",
        sublabel: "GESTURE CONTROL & WATCHDOG",
      };
    }

    if (slug.includes("rex") || slug.includes("prometheus")) {
      return {
        theme: "robotics",
        label: "ROBOTICS ACTUATION // KINEMATICS",
        sublabel: slug.replace(/-/g, " ").toUpperCase(),
      };
    }

    if (
      slug.includes("dustbin") ||
      slug.includes("diabetes") ||
      slug.includes("focus") ||
      slug.includes("thrustlab") ||
      slug.includes("careerbridge")
    ) {
      return {
        theme: "ai",
        label: "APPLIED AI // INFERENCE PIPELINE",
        sublabel: slug.replace(/-/g, " ").toUpperCase(),
      };
    }

    return {
      theme: "projects",
      label: "SYSTEM DOSSIER // HARDWARE & AI",
      sublabel: slug.replace(/-/g, " ").toUpperCase(),
    };
  }

  if (clean.startsWith("/skills")) {
    return {
      theme: "skills",
      label: "CAPABILITY MATRIX // 17 DOMAINS",
      sublabel: "AI · ROBOTICS · UAV · CAD · EMBEDDED",
    };
  }
  if (clean.startsWith("/cv")) {
    return {
      theme: "cv",
      label: "ENGINEERING CV // DOCUMENT READY",
      sublabel: "SAM JOSEPH THIMOTHY · 2024–2028",
    };
  }
  if (clean.startsWith("/projects")) {
    return {
      theme: "projects",
      label: "SYSTEM CASE STUDIES // 16 BUILDS",
      sublabel: "ROBOTICS · UAV · EMBEDDED · AI",
    };
  }
  if (clean.startsWith("/manufacturing")) {
    return {
      theme: "manufacturing",
      label: "FABRICATION & CAD LAB // 27 ARTIFACTS",
      sublabel: "CNC · CO2 LASER · FDM · FEA",
    };
  }
  if (clean.startsWith("/ai-robotics")) {
    return {
      theme: "ai-robotics",
      label: "AI & ROBOTICS // CONTROL STACK",
      sublabel: "ROS 2 · OPENCV · EDGE INFERENCE",
    };
  }
  if (clean.startsWith("/experience")) {
    return {
      theme: "experience",
      label: "INDUSTRY EXPERIENCE // 4 ORGS",
      sublabel: "SKYLUME · ROBOHATCH · SYMBIONIC · EDU-VERSITY",
    };
  }
  if (clean.startsWith("/about")) {
    return {
      theme: "about",
      label: "ENGINEER DOSSIER // PROFILE",
      sublabel: "B.E. CSE (AI & ROBOTICS) · CHENNAI",
    };
  }
  if (clean.startsWith("/achievements")) {
    return {
      theme: "achievements",
      label: "VERIFICATION LEDGER",
      sublabel: "SIH 2025 FINALS · THREX 6TH PLACE",
    };
  }
  if (clean.startsWith("/contact")) {
    return {
      theme: "contact",
      label: "DIRECT UPLINK // CONTACT",
      sublabel: "OPEN TO 2026–2027 INTERNSHIPS",
    };
  }
  return {
    theme: "home",
    label: "SAM JOSEPH THIMOTHY // LAB",
    sublabel: "ENGINEERING INTELLIGENT SYSTEMS",
  };
}

function DroneRotorSvg() {
  return (
    <svg
      viewBox="0 0 80 80"
      className="anim-uav-hover h-16 w-16 text-[#5EEAD4]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      aria-hidden="true"
    >
      {/* X-Frame arms */}
      <line x1="18" y1="18" x2="62" y2="62" stroke="#94A3B8" strokeWidth="2.5" />
      <line x1="62" y1="18" x2="18" y2="62" stroke="#94A3B8" strokeWidth="2.5" />
      {/* Center chassis */}
      <rect x="31" y="29" width="18" height="22" rx="4" fill="#0B1F3A" stroke="#5EEAD4" />
      {/* 4 Spinning Propellers */}
      <circle cx="18" cy="18" r="10" stroke="#F59E0B" strokeDasharray="8 5" className="anim-prop-spin origin-[18px_18px]" />
      <circle cx="62" cy="18" r="10" stroke="#F59E0B" strokeDasharray="8 5" className="anim-prop-spin-rev origin-[62px_18px]" />
      <circle cx="18" cy="62" r="10" stroke="#5EEAD4" strokeDasharray="8 5" className="anim-prop-spin-rev origin-[18px_62px]" />
      <circle cx="62" cy="62" r="10" stroke="#5EEAD4" strokeDasharray="8 5" className="anim-prop-spin origin-[62px_62px]" />
    </svg>
  );
}

function RouteAnimationVisual({ theme }: { theme: RouteTheme }) {
  if (theme === "skills") {
    return (
      <div className="relative flex h-24 w-32 items-center justify-center">
        <Cog className="anim-gear-cw h-12 w-12 text-[#0D9488]" aria-hidden="true" />
        <Settings
          className="anim-gear-ccw -ml-2 mt-6 h-8 w-8 text-[#F59E0B]"
          aria-hidden="true"
        />
        <Cog
          className="anim-gear-fly-tr absolute right-2 top-1 h-5 w-5 text-[#5EEAD4]"
          aria-hidden="true"
        />
        <Cog
          className="anim-gear-fly-bl absolute bottom-1 left-2 h-5 w-5 text-[#FDE68A]"
          aria-hidden="true"
        />
      </div>
    );
  }

  if (theme === "cv") {
    return (
      <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-lg border border-[#0D9488]/50 bg-[#0B1F3A]/90">
        <FileText className="h-11 w-11 text-[#F8FAFC]" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="anim-cv-scan absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#5EEAD4] to-transparent shadow-[0_0_12px_#5EEAD4]"
        />
      </div>
    );
  }

  if (theme === "drone") {
    return (
      <div className="relative flex h-24 w-28 items-center justify-center">
        <span
          aria-hidden="true"
          className="anim-radar-ping absolute h-20 w-20 rounded-full border border-[#0D9488]/60"
        />
        <DroneRotorSvg />
      </div>
    );
  }

  if (theme === "agriculture") {
    return (
      <div className="relative flex h-24 w-28 items-center justify-center">
        <span
          aria-hidden="true"
          className="anim-radar-ping absolute h-20 w-20 rounded-full border border-[#22C55E]/50"
        />
        <Sprout className="anim-sprout-grow h-12 w-12 text-[#4ADE80]" aria-hidden="true" />
        <Cog
          className="anim-gear-cw absolute bottom-2 right-4 h-6 w-6 text-[#F59E0B]"
          aria-hidden="true"
        />
      </div>
    );
  }

  if (theme === "solar") {
    return (
      <div className="relative flex h-24 w-24 items-center justify-center">
        <span
          aria-hidden="true"
          className="anim-radar-ping absolute h-20 w-20 rounded-full border border-[#F59E0B]/50"
        />
        <Sun className="anim-gear-cw h-12 w-12 text-[#F59E0B]" aria-hidden="true" />
      </div>
    );
  }

  if (theme === "assistive") {
    return (
      <div className="relative flex h-24 w-24 items-center justify-center">
        <span
          aria-hidden="true"
          className="anim-radar-ping absolute h-20 w-20 rounded-full border border-[#5EEAD4]/60"
        />
        <Activity className="h-11 w-11 text-[#5EEAD4]" aria-hidden="true" />
      </div>
    );
  }

  if (theme === "ai" || theme === "ai-robotics") {
    return (
      <div className="relative flex h-24 w-24 items-center justify-center">
        <span
          aria-hidden="true"
          className="anim-radar-ping absolute h-20 w-20 rounded-full border border-[#5EEAD4]/60"
        />
        {theme === "ai" ? (
          <BrainCircuit className="h-11 w-11 text-[#5EEAD4]" aria-hidden="true" />
        ) : (
          <Bot className="h-11 w-11 text-[#5EEAD4]" aria-hidden="true" />
        )}
      </div>
    );
  }

  if (theme === "robotics" || theme === "projects") {
    return (
      <div className="relative flex h-24 w-28 items-center justify-center">
        <Bot className="h-11 w-11 text-[#5EEAD4]" aria-hidden="true" />
        <Cog className="anim-gear-cw -ml-1 mt-6 h-7 w-7 text-[#F59E0B]" aria-hidden="true" />
      </div>
    );
  }

  if (theme === "manufacturing") {
    return (
      <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-lg border border-[#F59E0B]/40 bg-[#0B1F3A]/90">
        <Factory className="h-11 w-11 text-[#F59E0B]" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="anim-cv-scan absolute inset-x-0 h-0.5 bg-[#F59E0B] shadow-[0_0_12px_#F59E0B]"
        />
      </div>
    );
  }

  if (theme === "experience") {
    return (
      <div className="relative flex h-24 w-24 items-center justify-center">
        <span
          aria-hidden="true"
          className="anim-radar-ping absolute h-20 w-20 rounded-full border border-[#F59E0B]/50"
        />
        <Briefcase className="h-11 w-11 text-[#F59E0B]" aria-hidden="true" />
      </div>
    );
  }

  if (theme === "about") {
    return (
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#0D9488]/60">
        <User className="h-10 w-10 text-[#5EEAD4]" aria-hidden="true" />
      </div>
    );
  }

  if (theme === "achievements") {
    return (
      <div className="relative flex h-24 w-24 items-center justify-center">
        <span
          aria-hidden="true"
          className="anim-radar-ping absolute h-20 w-20 rounded-full border border-[#F59E0B]/60"
        />
        <Award className="h-11 w-11 text-[#F59E0B]" aria-hidden="true" />
      </div>
    );
  }

  if (theme === "contact") {
    return (
      <div className="relative flex h-24 w-24 items-center justify-center">
        <span
          aria-hidden="true"
          className="anim-radar-ping absolute h-20 w-20 rounded-full border border-[#0D9488]/70"
        />
        <Radio className="h-11 w-11 text-[#5EEAD4]" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className="relative flex h-24 w-24 items-center justify-center">
      {theme === "home" ? (
        <Compass className="anim-gear-cw h-11 w-11 text-[#5EEAD4]" aria-hidden="true" />
      ) : (
        <Gauge className="h-11 w-11 text-[#5EEAD4]" aria-hidden="true" />
      )}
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
      }, OVERLAY_DURATION_MS);

      return () => window.clearTimeout(timer);
    }
  }, [pathname]);

  const { theme, label, sublabel } = getRouteTheme(pathname);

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
          className="route-overlay-fade pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-[#06090F]/45 backdrop-blur-[2px] print:hidden"
        >
          <div className="flex min-w-[260px] max-w-xs flex-col items-center gap-3 rounded-xl border border-[#1E3A5F] bg-[#081426]/95 px-7 py-6 text-center text-[#FFFFFF] shadow-2xl">
            <RouteAnimationVisual theme={theme} />
            <div className="space-y-1">
              <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[#5EEAD4]">
                {label}
              </p>
              <p className="font-mono-tech text-[10px] tracking-wider text-[#94A3B8]">
                {sublabel}
              </p>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-[#132D52]">
              <div className="anim-loader-bar h-full rounded-full bg-gradient-to-r from-[#0D9488] via-[#F59E0B] to-[#5EEAD4]" />
            </div>
          </div>
        </div>
      ) : null}

      <div key={pathname} className="page-enter">
        {children}
      </div>
    </>
  );
}
