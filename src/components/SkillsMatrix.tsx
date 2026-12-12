"use client";

import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Bot,
  BrainCircuit,
  Compass,
  Cpu,
  Factory,
  Layers,
  LayoutGrid,
  Plane,
  Radio,
  Ruler,
  ScanEye,
  ShieldCheck,
  Sigma,
  Sparkles,
  Terminal,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { TechnicalTabs, type TechnicalTabItem } from "./TechnicalTabs";

interface SkillDomain {
  code: string;
  group: "ai-software" | "robotics-uav" | "hardware-mfg";
  icon: LucideIcon;
  title: string;
  exposure: string;
  summary: string;
  tools: string[];
  proofLinks: { label: string; href: string }[];
}

const SKILL_DOMAINS: SkillDomain[] = [
  {
    code: "SK-01",
    group: "ai-software",
    icon: BrainCircuit,
    title: "Artificial Intelligence & Machine Learning",
    exposure: "Applied Models & Evaluation",
    summary:
      "Supervised classification/regression pipelines, probability calibration, SHAP explainability, and industrial predictive maintenance modeling.",
    tools: [
      "Python",
      "YOLO (Object Detection)",
      "TensorFlow / Keras",
      "EfficientNetV2-S",
      "Scikit-Learn & XGBoost",
      "SHAP Explainability",
      "Pandas & NumPy",
    ],
    proofLinks: [
      { label: "DiabetesRisk Intelligence", href: "/projects/diabetes-risk-intelligence" },
      { label: "Edu-versity ML Internship", href: "/experience#edu-versity" },
    ],
  },
  {
    code: "SK-02",
    group: "robotics-uav",
    icon: Bot,
    title: "Robotics & Autonomous Systems",
    exposure: "ROS / ROS2 & Kinematics",
    summary:
      "12-DOF quadruped locomotion, 6-DOF manipulator motion planning (MoveIt, IKFast, OMPL), OctoMap occupancy, and differential rover kinematics.",
    tools: [
      "ROS2 Humble (Docker)",
      "ROS 1 Noetic & MoveIt",
      "PyBullet & Gazebo",
      "URDF / Xacro",
      "IKFast / OMPL / Pilz",
      "Inverse Kinematics & SLAM",
    ],
    proofLinks: [
      { label: "REX Quadruped", href: "/projects/rex-quadruped-robot" },
      { label: "PROMETHEUS ARM", href: "/projects/prometheus-arm" },
      { label: "ARATOR Rover", href: "/projects/arator-rover" },
    ],
  },
  {
    code: "SK-03",
    group: "robotics-uav",
    icon: Plane,
    title: "UAV Engineering & Aerospace Systems",
    exposure: "Airframe CAD, Assembly & Fit Checks",
    summary:
      "Cargo-transport quadrotor structural design, multirotor airframe integration, component fit checks, and LiDAR platform assembly support.",
    tools: [
      "Multirotor Airframe CAD",
      "Flight Controller Integration",
      "LiDAR Payload Integration",
      "Propeller Guard & Impact Design",
      "Payload & Center-of-Gravity Layout",
      "Pre-Flight Fit Verification",
    ],
    proofLinks: [
      { label: "Cargo-Transport UAV", href: "/projects/cargo-transport-uav" },
      { label: "LiDAR Multirotor UAV", href: "/projects/lidar-multirotor-uav" },
      { label: "Skylume Visions", href: "/experience#skylume-visions" },
    ],
  },
  {
    code: "SK-04",
    group: "hardware-mfg",
    icon: Compass,
    title: "Mechanical Design & CAD",
    exposure: "Part Modeling & Assemblies",
    summary:
      "Parametric 3D mechanical part modeling, multi-part assembly mates, tolerance clearance design, and DFM preparation.",
    tools: [
      "SolidWorks",
      "Autodesk Fusion 360",
      "OpenSCAD",
      "Assembly & Interference Checks",
      "STL / STEP Export",
    ],
    proofLinks: [
      { label: "Symbionic CAD Role", href: "/experience#symbionic" },
      { label: "Manufacturing Pipeline", href: "/manufacturing" },
    ],
  },
  {
    code: "SK-05",
    group: "hardware-mfg",
    icon: Factory,
    title: "Manufacturing & Production Engineering",
    exposure: "Operated + Observed Exposure",
    summary:
      "Direct assembly/inspection combined with industrial exposure to CNC milling, CNC routing, VMC machining, CO₂ laser cutting, and 3D scanning.",
    tools: [
      "CNC Milling (Observed/Assisted)",
      "CNC Routing & VMC (Exposure)",
      "CO₂ Laser Cutting (Exposure)",
      "3D Scanning (Exposure)",
      "Mechanical Fit & QA Inspection",
    ],
    proofLinks: [
      { label: "Manufacturing & Prototyping", href: "/manufacturing" },
      { label: "Skylume Visions", href: "/experience#skylume-visions" },
    ],
  },
  {
    code: "SK-06",
    group: "hardware-mfg",
    icon: Layers,
    title: "Additive Manufacturing & 3D Printing",
    exposure: "Direct Operator",
    summary:
      "Hands-on FDM slicing, layer/infill optimization for structural brackets and enclosures, print-bed calibration, and post-processing.",
    tools: [
      "FDM 3D Printing",
      "Cura / PrusaSlicer",
      "PLA / PETG / Structural Prints",
      "Support & Orientation Tuning",
      "Prototype Iteration",
    ],
    proofLinks: [
      { label: "RoboHatch Internship", href: "/experience#robohatch" },
      { label: "Manufacturing Pipeline", href: "/manufacturing" },
    ],
  },
  {
    code: "SK-07",
    group: "ai-software",
    icon: Cpu,
    title: "Embedded Systems & IoT",
    exposure: "Firmware & Wireless Telemetry",
    summary:
      "Dual-MCU embedded control, ESP-NOW peer-to-peer links, UART/I2C/PWM loops, hardware watchdog timers, and telemetry dashboards.",
    tools: [
      "ESP32 / ESP32-S3",
      "Arduino Mega 2560 / Uno",
      "Raspberry Pi 4/5",
      "ESP-NOW & UART",
      "I2C / SPI / LEDC PWM",
      "C / C++ (Arduino)",
    ],
    proofLinks: [
      { label: "INTENT Wheelchair", href: "/projects/intent-assistive-wheelchair" },
      { label: "SYNTERRA Precision Ag", href: "/projects/synterra-precision-ag" },
      { label: "HELIOS Solar Tracker", href: "/projects/helios-motion-solar-tracker" },
    ],
  },
  {
    code: "SK-08",
    group: "ai-software",
    icon: ScanEye,
    title: "Computer Vision & Intelligent Sensing",
    exposure: "Real-Time Inference & Pipelines",
    summary:
      "Webcam pose/gaze tracking, screen-content classification, plant pathology image diagnostics, and industrial visual defect detection.",
    tools: [
      "OpenCV",
      "MediaPipe",
      "MobileNetV2",
      "OCR Extraction",
      "Sensor Fusion (IMU + Ultrasonic)",
    ],
    proofLinks: [
      { label: "AI Study Focus Analyzer", href: "/projects/ai-study-focus-analyzer" },
      { label: "SYNTERRA Pathology", href: "/projects/synterra-precision-ag" },
    ],
  },
  {
    code: "SK-09",
    group: "hardware-mfg",
    icon: Zap,
    title: "Electronics & Hardware Integration",
    exposure: "Power, Drivers & Safety Interlocks",
    summary:
      "High-current H-bridge motor driver wiring, buck regulation, PCA9685 servo multiplexing, E-stop safety interlocks, and schematic documentation.",
    tools: [
      "BTS7960 (43A) & L298N",
      "PCA9685 16-Ch PWM",
      "MPU6050 6-Axis IMU",
      "Hardware E-Stop & Watchdogs",
      "LM2596 Buck & Fuse Protection",
    ],
    proofLinks: [
      { label: "ARATOR Rover", href: "/projects/arator-rover" },
      { label: "INTENT Safety Rig", href: "/projects/intent-assistive-wheelchair" },
    ],
  },
  {
    code: "SK-10",
    group: "robotics-uav",
    icon: ShieldCheck,
    title: "Research, Prototyping, Testing & Validation",
    exposure: "Bench Verification & Documentation",
    summary:
      "Structured separation of implemented vs. planned scope, bench fail-safe validation, simulation-to-hardware verification, and technical dossiers.",
    tools: [
      "Bench Fail-Safe Testing",
      "Simulation Validation (Gazebo)",
      "Technical Dossier Writing",
      "Full-Stack Dashboards (Next.js / React)",
      "Git & CI/CD Workflows",
    ],
    proofLinks: [
      { label: "Engineering Experience", href: "/experience" },
      { label: "Case Studies", href: "/projects" },
    ],
  },
  {
    code: "SK-11",
    group: "robotics-uav",
    icon: Sigma,
    title: "Computational Simulation, FEA & CFD",
    exposure: "Gmsh, scikit-fem & SimScale",
    summary:
      "3D tetrahedral structural FEA (~186,000 elements), high-subsonic aerodynamic CFD, rotor downwash modeling, and CAD-to-FEA design loops.",
    tools: [
      "Gmsh (3D Tetrahedral Meshing)",
      "scikit-fem (Linear Elastic FEA)",
      "SimScale CFD & FEA",
      "Fusion 360 Simulation",
      "Von Mises Stress & Strain Mapping",
      "MATLAB / Simulink",
    ],
    proofLinks: [
      { label: "TOPO-X5 FPV Frame", href: "/projects/topo-x5-fpv-frame" },
      { label: "High-Speed UAV CFD/FEA", href: "/projects/high-speed-uav-cfd-fea" },
    ],
  },
  {
    code: "SK-12",
    group: "ai-software",
    icon: Sparkles,
    title: "AI-Assisted CAD & MCP Automation",
    exposure: "Parametric Automation & Agentic Workflows",
    summary:
      "Connecting LLMs and Model Context Protocol (MCP) with Fusion 360 and Python FEA solvers for rapid iterative structural optimization.",
    tools: [
      "Google Antigravity",
      "Model Context Protocol (MCP)",
      "Fusion 360 Python API",
      "Automated FEA Post-Processing",
      "Matplotlib Engineering Plots",
      "Go Programming",
    ],
    proofLinks: [
      { label: "TOPO-X5 FPV Frame", href: "/projects/topo-x5-fpv-frame" },
      { label: "Curriculum Vitae", href: "/cv" },
    ],
  },
  {
    code: "SK-13",
    group: "robotics-uav",
    icon: Radio,
    title: "Autonomous Navigation, Telemetry & Comms",
    exposure: "Protocol Links & State Machines",
    summary:
      "Deterministic wireless telemetry links, low-latency peer-to-peer MCU messaging, WebSocket dashboards, and closed-loop state machine control.",
    tools: [
      "MAVLink",
      "ESP-NOW",
      "UART / I2C / SPI",
      "Real-Time Telemetry Dashboards",
      "WebSockets / AsyncWebServer",
      "State Machine Control",
    ],
    proofLinks: [
      { label: "HELIOS Solar Tracker", href: "/projects/helios-motion-solar-tracker" },
      { label: "INTENT Wheelchair", href: "/projects/intent-assistive-wheelchair" },
    ],
  },
  {
    code: "SK-14",
    group: "ai-software",
    icon: Activity,
    title: "Industrial Defect Inspection & Predictive Maintenance",
    exposure: "Anomaly Detection & Calibration",
    summary:
      "Automated visual defect classification, time-series vibration and thermal feature extraction, calibrated confidence scoring, and dataset curation.",
    tools: [
      "Visual Defect Classification",
      "Time-Series Sensor Preprocessing",
      "Vibration & Thermal Anomaly Features",
      "Precision / Recall & Calibration",
      "Dataset Curation",
    ],
    proofLinks: [
      { label: "Edu-versity ML Internship", href: "/experience#edu-versity" },
      { label: "AI/ML Smart Dustbin", href: "/projects/ai-ml-smart-dustbin" },
    ],
  },
  {
    code: "SK-15",
    group: "hardware-mfg",
    icon: Ruler,
    title: "Systems Architecture, DFM & Engineering Drawings",
    exposure: "Drawings, BOM & Safety Budgets",
    summary:
      "End-to-end hardware architecture, multi-view 2D engineering drawings, power rail & BOM budgeting, failure mode tradeoffs, and safety interlocks.",
    tools: [
      "Design for Manufacturability (DFM)",
      "2D Multi-View Drawings (TOPO-X5-001)",
      "Power Rail & BOM Budgeting",
      "Failure Mode & Tradeoff Analysis",
      "Hardware Safety Interlocks",
    ],
    proofLinks: [
      { label: "TOPO-X5 FPV Frame", href: "/projects/topo-x5-fpv-frame" },
      { label: "Manufacturing Pipeline", href: "/manufacturing" },
    ],
  },
  {
    code: "SK-16",
    group: "ai-software",
    icon: Terminal,
    title: "Edge Compute, Linux & Containerized Robotics",
    exposure: "Embedded Linux & DevOps",
    summary:
      "Headless Linux deployment on Raspberry Pi and Ubuntu, containerized ROS 2 environments, Python backend services, and CI/CD hardware workflows.",
    tools: [
      "Raspberry Pi OS / Ubuntu",
      "Docker for ROS 2",
      "Python CLI & Flask Services",
      "Git & GitHub Actions CI/CD",
      "Cross-Platform Hardware Tooling",
    ],
    proofLinks: [
      { label: "REX Quadruped", href: "/projects/rex-quadruped-robot" },
      { label: "SYNTERRA Precision Ag", href: "/projects/synterra-precision-ag" },
    ],
  },
  {
    code: "SK-17",
    group: "ai-software",
    icon: LayoutGrid,
    title: "UI/UX Design & Interactive Web Dashboards",
    exposure: "Design Systems & Telemetry UI",
    summary:
      "Designing responsive engineering dashboards, accessible component systems, micro-interaction motion, and real-time hardware monitoring UIs.",
    tools: [
      "Next.js & React (TypeScript)",
      "Tailwind CSS & Design Tokens",
      "Component Systems (shadcn / 21st.dev)",
      "Motion & Page Transitions",
      "WCAG 2.2 AA Accessibility",
      "Real-Time Sensor Dashboards",
    ],
    proofLinks: [
      { label: "SYNTERRA Precision Ag", href: "/projects/synterra-precision-ag" },
      { label: "HELIOS Solar Tracker", href: "/projects/helios-motion-solar-tracker" },
    ],
  },
];

const TABS: TechnicalTabItem[] = [
  { id: "all", label: `All ${SKILL_DOMAINS.length} Domains`, count: SKILL_DOMAINS.length },
  {
    id: "robotics-uav",
    label: "Robotics, UAV & Simulation",
    count: SKILL_DOMAINS.filter((d) => d.group === "robotics-uav").length,
  },
  {
    id: "hardware-mfg",
    label: "CAD, Electronics & Mfg",
    count: SKILL_DOMAINS.filter((d) => d.group === "hardware-mfg").length,
  },
  {
    id: "ai-software",
    label: "AI, Vision & Embedded",
    count: SKILL_DOMAINS.filter((d) => d.group === "ai-software").length,
  },
];

export function SkillsMatrix() {
  return (
    <TechnicalTabs tabs={TABS} defaultTabId="all" ariaLabel="Filter technical skill domains">
      {(activeTabId) => {
        const visible =
          activeTabId === "all"
            ? SKILL_DOMAINS
            : SKILL_DOMAINS.filter((d) => d.group === activeTabId);

        return (
          <div className="grid gap-6 md:grid-cols-2">
            {visible.map((domain) => {
              const Icon = domain.icon;
              return (
                <article
                  key={domain.code}
                  className="flex flex-col justify-between rounded border border-[#CBD5E1] bg-[#FFFFFF] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F766E] hover:shadow-md"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="rounded border border-[#CBD5E1] bg-[#F8FAFC] p-2 text-[#0F766E]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="font-mono-tech text-xs font-semibold text-[#0F766E]">
                          {domain.code}
                        </span>
                      </div>
                      <span className="rounded border border-[#0F766E]/30 bg-[#F0FDFA] px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[#115E59]">
                        {domain.exposure}
                      </span>
                    </div>

                  <div>
                    <h2 className="font-heading text-xl font-semibold text-[#0B1F3A]">
                      {domain.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {domain.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {domain.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono-tech text-xs text-[#0F172A]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-[#E2E8F0] pt-4">
                  {domain.proofLinks.map((link) => (
                    <Link
                      key={link.href + link.label}
                      href={link.href}
                      className="inline-flex items-center gap-1 font-mono-tech text-xs font-semibold text-[#0F766E] hover:text-[#115E59]"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  ))}
                </div>
                </article>
              );
            })}
          </div>
        );
      }}
    </TechnicalTabs>
  );
}
