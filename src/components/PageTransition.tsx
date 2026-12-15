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
  Gauge,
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
  | "home"
  // 16 distinct per-project themes (zero reuse across projects)
  | "proj-prometheus"
  | "proj-rex"
  | "proj-intent"
  | "proj-arator"
  | "proj-synterra"
  | "proj-seed"
  | "proj-helios"
  | "proj-cargo-uav"
  | "proj-lidar-uav"
  | "proj-highspeed-uav"
  | "proj-quadcopter-cfd"
  | "proj-topo-x5"
  | "proj-diabetes"
  | "proj-focus"
  | "proj-dustbin"
  | "proj-thrustlab"
  | "proj-careerbridge";

const OVERLAY_DURATION_MS = 2200;

function getRouteTheme(pathname: string): {
  theme: RouteTheme;
  label: string;
  sublabel: string;
} {
  const clean = pathname.replace(/\/+$/, "") || "/";

  if (clean.includes("/projects/")) {
    const slug = clean.split("/projects/")[1]?.split("/")[0] ?? "";

    switch (slug) {
      case "prometheus-arm":
        return {
          theme: "proj-prometheus",
          label: "PROMETHEUS // 6-DOF MANIPULATOR",
          sublabel: "MOVEIT! IKFAST · ROBOTIQ 2F-140 GRIPPER",
        };
      case "rex-quadruped-robot":
        return {
          theme: "proj-rex",
          label: "REX // 12-DOF QUADRUPED GAIT",
          sublabel: "RASPBERRY PI · 12-SERVO LOCOMOTION",
        };
      case "intent-assistive-wheelchair":
        return {
          theme: "proj-intent",
          label: "INTENT // GESTURE MOBILITY",
          sublabel: "ESP-NOW · MPU6050 IMU · E-STOP",
        };
      case "arator-rover":
        return {
          theme: "proj-arator",
          label: "ARATOR // 6WD FIELD ROVER",
          sublabel: "4-DOF ARM · ROTARY AUGER · PLOW",
        };
      case "synterra-precision-ag":
        return {
          theme: "proj-synterra",
          label: "SYNTERRA // AGRI IOT MONITOR",
          sublabel: "ESP32 TELEMETRY · SOIL & CLIMATE NODE",
        };
      case "seed-dropping-dispenser":
        return {
          theme: "proj-seed",
          label: "SEED DISPENSER // METERING CAD",
          sublabel: "ROTARY SEED DISC · PRECISION HOPPER",
        };
      case "helios-motion-solar-tracker":
        return {
          theme: "proj-helios",
          label: "HELIOS MOTION // SOLAR TRACKER",
          sublabel: "DUAL-AXIS LDR · DUAL-MCU UART",
        };
      case "cargo-transport-uav":
        return {
          theme: "proj-cargo-uav",
          label: "CARGO UAV // HEAVY-LIFT ROTOR",
          sublabel: "PAYLOAD SLING · PROPULSION SIZING",
        };
      case "lidar-multirotor-uav":
        return {
          theme: "proj-lidar-uav",
          label: "LIDAR UAV // AERIAL SCANNING",
          sublabel: "CUSTOM MULTIROTOR · RANGEFINDER",
        };
      case "high-speed-uav-cfd-fea":
        return {
          theme: "proj-highspeed-uav",
          label: "800 KM/H UAV // CFD STUDY",
          sublabel: "SIMSCALE MACH 0.653 · 142 KPA STAGNATION",
        };
      case "quadcopter-airframe-cfd-fea":
        return {
          theme: "proj-quadcopter-cfd",
          label: "QUADCOPTER // 186K FEA & CFD",
          sublabel: "ROTOR DOWNWASH · PROPELLER GUARDS",
        };
      case "topo-x5-fpv-frame":
        return {
          theme: "proj-topo-x5",
          label: "TOPO-X5 // TOPOLOGY FPV FRAME",
          sublabel: "CARBON LATTICE · STRUCTURAL FEA",
        };
      case "diabetes-risk-intelligence":
        return {
          theme: "proj-diabetes",
          label: "DIABETESRISK // CLINICAL ML",
          sublabel: "5-MODEL ENSEMBLE · TREE-SHAP",
        };
      case "ai-study-focus-analyzer":
        return {
          theme: "proj-focus",
          label: "FOCUS ANALYZER // VISION GAZE",
          sublabel: "MEDIAPIPE · ATTENTION TELEMETRY",
        };
      case "ai-ml-smart-dustbin":
        return {
          theme: "proj-dustbin",
          label: "SMART DUSTBIN // EDGE SORTING",
          sublabel: "RASPBERRY PI · ULTRASONIC + ML",
        };
      case "thrustlab-jet-engine-predictor":
        return {
          theme: "proj-thrustlab",
          label: "THRUSTLAB // TURBOFAN ML",
          sublabel: "PROPULSION CURVES · THRUST PREDICTOR",
        };
      case "careerbridge-ai":
        return {
          theme: "proj-careerbridge",
          label: "CAREERBRIDGE // SKILL GRAPH AI",
          sublabel: "RESUME PARSER · ROLE MATCHING",
        };
      default:
        return {
          theme: "projects",
          label: "SYSTEM DOSSIER // HARDWARE & AI",
          sublabel: slug.replace(/-/g, " ").toUpperCase(),
        };
    }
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

function ProjectMicroSvg({ theme }: { theme: RouteTheme }) {
  // 1. PROMETHEUS: 6-DOF Robotic Arm + Robotiq Gripper
  if (theme === "proj-prometheus") {
    return (
      <svg viewBox="0 0 88 80" className="h-20 w-24" fill="none" aria-hidden="true">
        {/* Base Pedestal */}
        <rect x="14" y="64" width="28" height="8" rx="2" fill="#0B1F3A" stroke="#5EEAD4" strokeWidth="2" />
        {/* Lower Arm */}
        <g className="anim-arm-swing origin-[28px_64px]">
          <line x1="28" y1="64" x2="42" y2="34" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
          <circle cx="28" cy="64" r="4" fill="#F59E0B" />
          {/* Forearm + Gripper */}
          <g className="anim-arm-forearm origin-[42px_34px]">
            <line x1="42" y1="34" x2="64" y2="28" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
            <circle cx="42" cy="34" r="4" fill="#0D9488" />
            <circle cx="64" cy="28" r="3" fill="#5EEAD4" />
            {/* 2-Finger Parallel Gripper */}
            <path d="M67 21 L77 21 L77 25" stroke="#5EEAD4" strokeWidth="2.2" className="anim-gripper-l" />
            <path d="M67 35 L77 35 L77 31" stroke="#5EEAD4" strokeWidth="2.2" className="anim-gripper-r" />
          </g>
        </g>
      </svg>
    );
  }

  // 2. REX: 12-DOF Quadruped Robot
  if (theme === "proj-rex") {
    return (
      <svg viewBox="0 0 88 80" className="h-20 w-24" fill="none" aria-hidden="true">
        {/* Chassis */}
        <rect x="20" y="28" width="46" height="14" rx="4" fill="#0B1F3A" stroke="#5EEAD4" strokeWidth="2.2" />
        {/* Head Sensor Pod */}
        <rect x="62" y="24" width="12" height="10" rx="2" fill="#0D9488" />
        <circle cx="70" cy="29" r="2" fill="#F59E0B" />
        {/* 4 Articulated Legs */}
        <path d="M26 42 L20 56 L24 68" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" className="anim-leg-a origin-[26px_42px]" />
        <path d="M34 42 L38 56 L34 68" stroke="#5EEAD4" strokeWidth="3" strokeLinecap="round" className="anim-leg-b origin-[34px_42px]" />
        <path d="M54 42 L50 56 L54 68" stroke="#5EEAD4" strokeWidth="3" strokeLinecap="round" className="anim-leg-b origin-[54px_42px]" />
        <path d="M60 42 L66 56 L62 68" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" className="anim-leg-a origin-[60px_42px]" />
      </svg>
    );
  }

  // 3. INTENT: Gesture-Controlled Assistive Wheelchair (NO thunder symbol)
  if (theme === "proj-intent") {
    return (
      <svg viewBox="0 0 88 80" className="h-20 w-24" fill="none" aria-hidden="true">
        {/* Wheelchair Frame */}
        <path d="M24 22 L28 46 L52 46 L56 60" stroke="#CBD5E1" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        {/* Big Drive Wheel + Rotating Spokes */}
        <g className="anim-gear-cw origin-[30px_54px]">
          <circle cx="30" cy="54" r="14" stroke="#5EEAD4" strokeWidth="2.5" />
          <line x1="30" y1="40" x2="30" y2="68" stroke="#0D9488" strokeWidth="1.5" />
          <line x1="16" y1="54" x2="44" y2="54" stroke="#0D9488" strokeWidth="1.5" />
        </g>
        {/* Front Caster */}
        <circle cx="58" cy="63" r="5" stroke="#94A3B8" strokeWidth="2" />
        {/* IMU Gesture Tilting Palm + ESP-NOW Arcs */}
        <g className="anim-arm-swing origin-[66px_30px]">
          <rect x="60" y="22" width="14" height="8" rx="3" fill="#F59E0B" />
        </g>
        <path d="M52 16 A12 12 0 0 1 64 16" stroke="#5EEAD4" strokeWidth="1.8" strokeDasharray="3 2" />
      </svg>
    );
  }

  // 4. ARATOR: 6WD Agricultural Field Rover + Auger
  if (theme === "proj-arator") {
    return (
      <svg viewBox="0 0 88 80" className="h-20 w-24" fill="none" aria-hidden="true">
        {/* Rover Deck */}
        <rect x="14" y="38" width="52" height="12" rx="3" fill="#0B1F3A" stroke="#4ADE80" strokeWidth="2" />
        {/* Front Plow */}
        <path d="M8 46 L14 40 L14 54 Z" fill="#F59E0B" />
        {/* Rear Vertical Rotary Auger */}
        <line x1="72" y1="22" x2="72" y2="62" stroke="#5EEAD4" strokeWidth="2.5" />
        <path d="M67 30 L77 34 L67 38 L77 42 L67 46 L77 50" stroke="#4ADE80" strokeWidth="2" className="anim-uav-hover" />
        {/* 6WD Wheels (3 visible side wheels) */}
        {[22, 40, 58].map((cx) => (
          <g key={cx} className="anim-gear-cw" style={{ transformOrigin: `${cx}px 56px` }}>
            <circle cx={cx} cy="56" r="7" fill="#0F172A" stroke="#CBD5E1" strokeWidth="2" />
            <line x1={cx - 4} y1="56" x2={cx + 4} y2="56" stroke="#4ADE80" strokeWidth="1.5" />
          </g>
        ))}
      </svg>
    );
  }

  // 5. SYNTERRA: Precision Agriculture IoT Sensor & Monitoring Node (distinct from ARATOR)
  if (theme === "proj-synterra") {
    return (
      <svg viewBox="0 0 88 80" className="h-20 w-24" fill="none" aria-hidden="true">
        {/* IoT Telemetry Screen */}
        <rect x="16" y="16" width="56" height="36" rx="4" fill="#0B1F3A" stroke="#22C55E" strokeWidth="2" />
        {/* Live Telemetry Wave */}
        <polyline
          points="22,38 30,38 35,28 41,42 47,26 53,36 64,36"
          stroke="#5EEAD4"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="anim-cfd-flow"
        />
        {/* Soil Moisture Dual Probe */}
        <line x1="36" y1="52" x2="36" y2="68" stroke="#F59E0B" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="52" y1="52" x2="52" y2="68" stroke="#F59E0B" strokeWidth="2.8" strokeLinecap="round" />
        {/* Wireless Node Arc */}
        <path d="M36 10 A12 12 0 0 1 52 10" stroke="#4ADE80" strokeWidth="2" className="anim-radar-ping origin-[44px_14px]" />
      </svg>
    );
  }

  // 6. SEED DISPENSER: Hopper + Rotary Slotted Metering Disc
  if (theme === "proj-seed") {
    return (
      <svg viewBox="0 0 88 80" className="h-20 w-24" fill="none" aria-hidden="true">
        {/* Conical Hopper */}
        <polygon points="22,14 66,14 52,36 36,36" fill="#0B1F3A" stroke="#F59E0B" strokeWidth="2" />
        {/* Rotary Metering Disc */}
        <g className="anim-gear-cw origin-[44px_46px]">
          <circle cx="44" cy="46" r="10" stroke="#5EEAD4" strokeWidth="2.2" strokeDasharray="5 3" />
          <circle cx="44" cy="46" r="3" fill="#F59E0B" />
        </g>
        {/* Falling Seeds */}
        <circle cx="40" cy="58" r="2.2" fill="#4ADE80" className="anim-drop-fall" />
        <circle cx="48" cy="56" r="2.2" fill="#4ADE80" className="anim-drop-fall" />
      </svg>
    );
  }

  // 7. HELIOS MOTION: Dual-Axis Solar Tracker
  if (theme === "proj-helios") {
    return (
      <svg viewBox="0 0 88 80" className="h-20 w-24" fill="none" aria-hidden="true">
        <circle cx="66" cy="18" r="7" fill="#F59E0B" className="anim-radar-ping origin-[66px_18px]" />
        <circle cx="66" cy="18" r="6" fill="#F59E0B" />
        {/* Tilting Solar Panel */}
        <g className="anim-arm-swing origin-[44px_46px]">
          <rect x="20" y="34" width="48" height="14" rx="2" fill="#0B1F3A" stroke="#5EEAD4" strokeWidth="2" />
          <line x1="36" y1="34" x2="36" y2="48" stroke="#0D9488" strokeWidth="1.2" />
          <line x1="52" y1="34" x2="52" y2="48" stroke="#0D9488" strokeWidth="1.2" />
        </g>
        {/* Gimbal Pedestal */}
        <line x1="44" y1="48" x2="44" y2="66" stroke="#94A3B8" strokeWidth="3" />
        <rect x="30" y="66" width="28" height="5" rx="2" fill="#94A3B8" />
      </svg>
    );
  }

  // 8. CARGO UAV: Quadcopter + Underslung Cargo Pod
  if (theme === "proj-cargo-uav") {
    return (
      <svg viewBox="0 0 88 80" className="h-20 w-24 anim-uav-hover" fill="none" aria-hidden="true">
        <line x1="18" y1="26" x2="70" y2="26" stroke="#94A3B8" strokeWidth="3" />
        <rect x="34" y="20" width="20" height="12" rx="3" fill="#0B1F3A" stroke="#5EEAD4" strokeWidth="2" />
        {/* Spinning Rotors */}
        <ellipse cx="18" cy="20" rx="12" ry="3" stroke="#F59E0B" strokeWidth="2" className="anim-prop-spin origin-[18px_20px]" />
        <ellipse cx="70" cy="20" rx="12" ry="3" stroke="#F59E0B" strokeWidth="2" className="anim-prop-spin-rev origin-[70px_20px]" />
        {/* Suspended Cargo Box */}
        <line x1="38" y1="32" x2="36" y2="46" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="50" y1="32" x2="52" y2="46" stroke="#94A3B8" strokeWidth="1.5" />
        <rect x="32" y="46" width="24" height="16" rx="2" fill="#F59E0B" fillOpacity="0.2" stroke="#F59E0B" strokeWidth="2" />
      </svg>
    );
  }

  // 9. LIDAR UAV: Multirotor + Downward Laser Scan Fan
  if (theme === "proj-lidar-uav") {
    return (
      <svg viewBox="0 0 88 80" className="h-20 w-24" fill="none" aria-hidden="true">
        <line x1="18" y1="22" x2="70" y2="22" stroke="#94A3B8" strokeWidth="2.5" />
        <rect x="36" y="16" width="16" height="10" rx="3" fill="#0B1F3A" stroke="#5EEAD4" strokeWidth="2" />
        <circle cx="18" cy="22" r="8" stroke="#5EEAD4" strokeDasharray="6 4" className="anim-prop-spin origin-[18px_22px]" />
        <circle cx="70" cy="22" r="8" stroke="#5EEAD4" strokeDasharray="6 4" className="anim-prop-spin-rev origin-[70px_22px]" />
        {/* Downward LiDAR Scan Cone */}
        <polygon points="44,28 20,66 68,66" fill="#0D9488" fillOpacity="0.18" stroke="#5EEAD4" strokeWidth="1.5" className="anim-cfd-flow" />
        <line x1="20" y1="66" x2="68" y2="66" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 3" />
      </svg>
    );
  }

  // 10. HIGH-SPEED UAV: Swept Delta Airframe + CFD Streamlines
  if (theme === "proj-highspeed-uav") {
    return (
      <svg viewBox="0 0 88 80" className="h-20 w-24" fill="none" aria-hidden="true">
        <path d="M12 24 Q44 18 76 24" stroke="#5EEAD4" strokeWidth="1.8" className="anim-cfd-flow" />
        <path d="M12 56 Q44 62 76 56" stroke="#F59E0B" strokeWidth="1.8" className="anim-cfd-flow" />
        {/* Sleek Delta Fixed-Wing Body */}
        <polygon points="74,40 24,26 32,40 24,54" fill="#0B1F3A" stroke="#5EEAD4" strokeWidth="2.2" strokeLinejoin="round" />
      </svg>
    );
  }

  // 10b. QUADCOPTER AIRFRAME FEA & DOWNWASH CFD
  if (theme === "proj-quadcopter-cfd") {
    return (
      <svg viewBox="0 0 88 80" className="h-20 w-24" fill="none" aria-hidden="true">
        <line x1="20" y1="24" x2="68" y2="24" stroke="#CBD5E1" strokeWidth="2.8" />
        <rect x="35" y="18" width="18" height="10" rx="3" fill="#0B1F3A" stroke="#5EEAD4" strokeWidth="2" />
        <ellipse cx="22" cy="18" rx="11" ry="3" stroke="#5EEAD4" strokeWidth="2" className="anim-prop-spin origin-[22px_18px]" />
        <ellipse cx="66" cy="18" rx="11" ry="3" stroke="#5EEAD4" strokeWidth="2" className="anim-prop-spin-rev origin-[66px_18px]" />
        {/* Downwash Ground-Effect Arrows */}
        <path d="M22 30 V58 M66 30 V58 M34 32 V56 M54 32 V56" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" className="anim-cfd-flow" />
        <line x1="12" y1="64" x2="76" y2="64" stroke="#0D9488" strokeWidth="2" />
      </svg>
    );
  }

  // 11. TOPO-X5 FPV: X5 Lattice Frame + High-KV Props
  if (theme === "proj-topo-x5") {
    return (
      <svg viewBox="0 0 88 80" className="h-20 w-24" fill="none" aria-hidden="true">
        <line x1="22" y1="18" x2="66" y2="62" stroke="#CBD5E1" strokeWidth="2.5" />
        <line x1="66" y1="18" x2="22" y2="62" stroke="#CBD5E1" strokeWidth="2.5" />
        <polygon points="44,26 56,40 44,54 32,40" fill="#0B1F3A" stroke="#F59E0B" strokeWidth="2" />
        <circle cx="22" cy="18" r="9" stroke="#F59E0B" strokeDasharray="7 4" className="anim-prop-spin origin-[22px_18px]" />
        <circle cx="66" cy="18" r="9" stroke="#5EEAD4" strokeDasharray="7 4" className="anim-prop-spin-rev origin-[66px_18px]" />
        <circle cx="22" cy="62" r="9" stroke="#5EEAD4" strokeDasharray="7 4" className="anim-prop-spin-rev origin-[22px_62px]" />
        <circle cx="66" cy="62" r="9" stroke="#F59E0B" strokeDasharray="7 4" className="anim-prop-spin origin-[66px_62px]" />
      </svg>
    );
  }

  // 12. DIABETESRISK: Calibrated Risk Gauge + SHAP Bars
  if (theme === "proj-diabetes") {
    return (
      <svg viewBox="0 0 88 80" className="h-20 w-24" fill="none" aria-hidden="true">
        <path d="M20 50 A24 24 0 0 1 68 50" stroke="#1E3A5F" strokeWidth="6" strokeLinecap="round" />
        <path d="M20 50 A24 24 0 0 1 56 29" stroke="#5EEAD4" strokeWidth="6" strokeLinecap="round" />
        <line x1="44" y1="50" x2="44" y2="26" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" className="anim-needle-sweep origin-[44px_50px]" />
        <circle cx="44" cy="50" r="4" fill="#F59E0B" />
        <rect x="22" y="60" width="18" height="4" rx="1" fill="#5EEAD4" />
        <rect x="44" y="60" width="22" height="4" rx="1" fill="#F59E0B" />
      </svg>
    );
  }

  // 13. FOCUS ANALYZER: Vision Gaze Reticle
  if (theme === "proj-focus") {
    return (
      <svg viewBox="0 0 88 80" className="h-20 w-24" fill="none" aria-hidden="true">
        {/* Corner Reticle Brackets */}
        <path d="M18 28 V18 H28 M60 18 H70 V28 M18 52 V62 H28 M60 62 H70 V52" stroke="#5EEAD4" strokeWidth="2.2" />
        {/* Eye Contour & Locking Iris */}
        <path d="M22 40 Q44 22 66 40 Q44 58 22 40 Z" stroke="#CBD5E1" strokeWidth="2" />
        <circle cx="44" cy="40" r="7" stroke="#F59E0B" strokeWidth="2" className="anim-radar-ping origin-[44px_40px]" />
        <circle cx="44" cy="40" r="3" fill="#5EEAD4" />
      </svg>
    );
  }

  // 14. SMART DUSTBIN: Automated Lid + Ultrasonic Waves
  if (theme === "proj-dustbin") {
    return (
      <svg viewBox="0 0 88 80" className="h-20 w-24" fill="none" aria-hidden="true">
        {/* Bin Body */}
        <polygon points="28,32 60,32 56,66 32,66" fill="#0B1F3A" stroke="#4ADE80" strokeWidth="2.2" />
        {/* Hinged Opening Lid */}
        <line x1="25" y1="28" x2="63" y2="28" stroke="#5EEAD4" strokeWidth="3.5" strokeLinecap="round" className="anim-lid-open origin-[25px_28px]" />
        {/* Ultrasonic Sensor Pulse */}
        <path d="M36 16 A10 10 0 0 1 52 16" stroke="#F59E0B" strokeWidth="2" className="anim-radar-ping origin-[44px_22px]" />
      </svg>
    );
  }

  // 15. THRUSTLAB: Turbofan Jet Engine + Thrust Plume
  if (theme === "proj-thrustlab") {
    return (
      <svg viewBox="0 0 88 80" className="h-20 w-24" fill="none" aria-hidden="true">
        {/* Nacelle Housing */}
        <rect x="20" y="24" width="38" height="32" rx="6" fill="#0B1F3A" stroke="#5EEAD4" strokeWidth="2.2" />
        {/* Spinning Compressor Blades */}
        <g className="anim-gear-cw origin-[28px_40px]">
          <circle cx="28" cy="40" r="9" stroke="#CBD5E1" strokeWidth="1.8" strokeDasharray="3 3" />
          <circle cx="28" cy="40" r="3" fill="#F59E0B" />
        </g>
        {/* Exhaust Thrust Plume */}
        <path d="M58 32 L78 36 M58 40 L82 40 M58 48 L78 44" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" className="anim-cfd-flow" />
      </svg>
    );
  }

  // 16. CAREERBRIDGE AI: Skill-Graph Matcher
  if (theme === "proj-careerbridge") {
    return (
      <svg viewBox="0 0 88 80" className="h-20 w-24" fill="none" aria-hidden="true">
        <line x1="22" y1="26" x2="44" y2="40" stroke="#5EEAD4" strokeWidth="2" className="anim-cfd-flow" />
        <line x1="22" y1="54" x2="44" y2="40" stroke="#5EEAD4" strokeWidth="2" className="anim-cfd-flow" />
        <line x1="44" y1="40" x2="66" y2="40" stroke="#F59E0B" strokeWidth="2.4" className="anim-cfd-flow" />
        <circle cx="22" cy="26" r="6" fill="#0B1F3A" stroke="#5EEAD4" strokeWidth="2" />
        <circle cx="22" cy="54" r="6" fill="#0B1F3A" stroke="#5EEAD4" strokeWidth="2" />
        <circle cx="44" cy="40" r="7" fill="#0D9488" stroke="#FFFFFF" strokeWidth="1.8" />
        <circle cx="66" cy="40" r="8" fill="#0B1F3A" stroke="#F59E0B" strokeWidth="2.2" />
      </svg>
    );
  }

  return null;
}

function RouteAnimationVisual({ theme }: { theme: RouteTheme }) {
  if (theme.startsWith("proj-")) {
    return (
      <div className="relative flex h-24 w-28 items-center justify-center">
        <ProjectMicroSvg theme={theme} />
      </div>
    );
  }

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

  if (theme === "ai-robotics") {
    return (
      <div className="relative flex h-24 w-24 items-center justify-center">
        <span
          aria-hidden="true"
          className="anim-radar-ping absolute h-20 w-20 rounded-full border border-[#5EEAD4]/60"
        />
        <Bot className="h-11 w-11 text-[#5EEAD4]" aria-hidden="true" />
      </div>
    );
  }

  if (theme === "projects") {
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
