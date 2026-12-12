"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, Cpu, Eye, Layers, Wrench } from "lucide-react";

interface RoleProject {
  slug: string;
  title: string;
  metric: string;
  summary: string;
}

interface RoleProfile {
  id: string;
  label: string;
  code: string;
  headline: string;
  summary: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  projects: RoleProject[];
}

const ROLE_PROFILES: RoleProfile[] = [
  {
    id: "uav",
    label: "UAV & Aerospace",
    code: "TRACK // 01 · FLIGHT & AERO",
    headline: "Airframe Lofting, CFD/FEA & Autonomous Flight Control",
    summary:
      "End-to-end multirotor and high-speed UAV development spanning SolidWorks aerodynamic lofting, compressible CFD & structural FEA validation, Pixhawk/PX4 integration, and payload delivery.",
    metrics: [
      { label: "AIRFRAME SPAN", value: "920 mm" },
      { label: "MESH FIDELITY", value: "186K FEA" },
      { label: "FLIGHT STACK", value: "PX4 / ArduPilot" },
    ],
    stack: [
      "SolidWorks Flow & FEA",
      "Pixhawk / PX4",
      "ArduPilot / MAVLink",
      "LiDAR Altitude Hold",
      "Carbon / FDM Airframes",
    ],
    projects: [
      {
        slug: "cargo-transport-uav",
        title: "Cargo-Transport UAV",
        metric: "Skylume Visions · Field Tested",
        summary: "Heavy-lift quadrotor platform engineered for stable payload delivery and flight endurance.",
      },
      {
        slug: "lidar-multirotor-uav",
        title: "LiDAR-Integrated Multirotor UAV",
        metric: "Terrain & Obstacle Sensing",
        summary: "Autonomous multirotor integrating rangefinder/LiDAR telemetry for low-altitude stability.",
      },
      {
        slug: "high-speed-uav-cfd-fea",
        title: "High-Speed UAV & Quadcopter CFD / FEA",
        metric: "Aero Drag & Spar Load Study",
        summary: "Aerodynamic pressure distribution and structural stiffness verification prior to fabrication.",
      },
    ],
  },
  {
    id: "robotics",
    label: "Robotics & Embedded",
    code: "TRACK // 02 · KINEMATICS & CONTROL",
    headline: "Multi-DOF Actuation, ROS 2 Middleware & Real-Time Firmware",
    summary:
      "Design and bring-up of legged, wheeled, and assistive mechatronic systems combining inverse kinematics, Gazebo/PyBullet simulation, and deterministic ESP32/STM32 motor control.",
    metrics: [
      { label: "ACTUATION", value: "12-DOF Gait" },
      { label: "WIRELESS LINK", value: "<10 ms ESP-NOW" },
      { label: "MIDDLEWARE", value: "ROS 2 + MoveIt!" },
    ],
    stack: [
      "ROS 1 / ROS 2 Humble",
      "MoveIt! & PyBullet",
      "ESP32 / ESP-NOW",
      "STM32 / Arduino Mega",
      "MPU-6050 IMU + PWM",
    ],
    projects: [
      {
        slug: "rex-quadruped-robot",
        title: "REX: Quadruped Robot",
        metric: "12-DOF · Gait Simulation + Print",
        summary: "3D-printed quadruped robot with PyBullet IK validation and closed-loop servo actuation.",
      },
      {
        slug: "arator-rover",
        title: "ARATOR: Agricultural Field Robotics Rover",
        metric: "6WD Skid-Steer + 4-DOF Arm",
        summary: "Rugged terrain rover with onboard planting manipulator and soil sensing payload.",
      },
      {
        slug: "intent-assistive-wheelchair",
        title: "INTENT: Gesture-Controlled Assistive Wheelchair",
        metric: "Dual-ESP32 · Safety Watchdog",
        summary: "Low-latency IMU gesture control with dead-man interlock and differential traction drive.",
      },
    ],
  },
  {
    id: "ai-cv",
    label: "AI & Computer Vision",
    code: "TRACK // 03 · PERCEPTION & EDGE ML",
    headline: "Applied Computer Vision, Predictive Diagnostics & Edge Inference",
    summary:
      "Production-oriented machine learning pipelines for precision agriculture, turbofan predictive maintenance, clinical risk scoring, and embedded waste classification.",
    metrics: [
      { label: "EDGE TARGET", value: "ESP32 / RPi" },
      { label: "PIPELINES", value: "CV + Tabular ML" },
      { label: "DIAGNOSTICS", value: "RUL Forecasting" },
    ],
    stack: [
      "Python / PyTorch",
      "OpenCV & YOLO",
      "Scikit-Learn / XGBoost",
      "FastAPI / Streamlit",
      "Edge Camera Inference",
    ],
    projects: [
      {
        slug: "synterra-precision-ag",
        title: "SYNTERRA: Precision Agriculture Platform",
        metric: "Crop Vision + Telemetry",
        summary: "Multi-sensor agricultural intelligence combining field imagery with soil analytics.",
      },
      {
        slug: "thrustlab-jet-engine-predictor",
        title: "THRUSTLAB: Turbofan Engine Predictive Maintenance",
        metric: "NASA C-MAPSS · RUL Model",
        summary: "Remaining useful life estimation for jet engines from multi-channel sensor degradation.",
      },
      {
        slug: "ai-ml-smart-dustbin",
        title: "AI/ML Smart Dustbin",
        metric: "RoboHatch · Real-Time Sorting",
        summary: "Automated dry/wet waste segregation using embedded vision and servo actuation.",
      },
    ],
  },
  {
    id: "cad",
    label: "CAD & Manufacturing",
    code: "TRACK // 04 · DFM & FABRICATION",
    headline: "Parametric CAD, Topology Optimization & Shop-Floor Realization",
    summary:
      "From generative/topology-optimized SolidWorks and Fusion 360 assemblies to FDM additive manufacturing, tolerance fitment, and assisted CNC/VMC & laser fabrication.",
    metrics: [
      { label: "CAD SUITE", value: "SolidWorks / F360" },
      { label: "ADDITIVE", value: "FDM PETG / PLA+" },
      { label: "SHOP FLOOR", value: "CNC / VMC / Laser" },
    ],
    stack: [
      "SolidWorks Parametric",
      "Fusion 360 CAM/CAD",
      "ANSYS / SolidWorks FEA",
      "FDM 3D Printing",
      "CNC / VMC & CO₂ Laser",
    ],
    projects: [
      {
        slug: "topo-x5-fpv-frame",
        title: "TOPO-X5: AI-Assisted CAD & 186K-Element 3D FEA FPV Frame",
        metric: "186K-Element FEA Verified",
        summary: "Generative-inspired FPV drone chassis validated for impact stiffness and mass reduction.",
      },
      {
        slug: "prometheus-arm",
        title: "PROMETHEUS ARM: 6-DOF Robotic Manipulator",
        metric: "Full Kinematic CAD + DFM",
        summary: "Six-axis manipulator designed for 3D-printed structural links and harmonic/gear drive.",
      },
      {
        slug: "helios-motion-solar-tracker",
        title: "HELIOS MOTION: Dual-Axis Solar Tracker",
        metric: "Electro-Mechanical Gimbal",
        summary: "Dual-axis sun-tracking rig with LDR feedback and fabricated structural mount.",
      },
    ],
  },
];

function RoleIcon({ id }: { id: string }) {
  if (id === "uav") return <Compass className="h-4 w-4" aria-hidden="true" />;
  if (id === "robotics") return <Cpu className="h-4 w-4" aria-hidden="true" />;
  if (id === "ai-cv") return <Eye className="h-4 w-4" aria-hidden="true" />;
  return <Wrench className="h-4 w-4" aria-hidden="true" />;
}

export function RoleFocusShowcase() {
  const [activeId, setActiveId] = useState<string>(ROLE_PROFILES[0].id);
  const current = ROLE_PROFILES.find((r) => r.id === activeId) ?? ROLE_PROFILES[0];

  return (
    <div className="rounded border border-[#CBD5E1] bg-[#FFFFFF] shadow-sm">
      {/* Header + 4-Role Switcher */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] bg-[#F8FAFC] p-5 lg:flex-row lg:items-center">
        <div className="flex items-center gap-2.5">
          <Layers className="h-4 w-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
          <div>
            <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-[#0F766E]">
              RECRUITER LENS // INTERACTIVE ROLE FILTER
            </p>
            <h3 className="font-heading text-base font-semibold text-[#0B1F3A] sm:text-lg">
              Inspect Capabilities &amp; Flagship Systems by Track
            </h3>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter engineering capabilities by role"
          className="flex flex-wrap gap-2"
        >
          {ROLE_PROFILES.map((role) => {
            const active = role.id === current.id;
            return (
              <button
                key={role.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(role.id)}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded border px-3.5 py-2 font-mono-tech text-xs font-semibold transition-colors duration-150 motion-reduce:transition-none sm:min-h-0 ${
                  active
                    ? "border-[#0F766E] bg-[#0F766E] text-[#FFFFFF] shadow-sm"
                    : "border-[#CBD5E1] bg-[#FFFFFF] text-[#475569] hover:border-[#0F766E] hover:text-[#0B1F3A]"
                }`}
              >
                <RoleIcon id={role.id} />
                <span>{role.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Role Panel */}
      <div
        key={current.id}
        role="tabpanel"
        aria-label={current.label}
        className="tab-panel-enter p-5 sm:p-7"
      >
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Targeted Summary, Key Metrics & Stack */}
          <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <span className="inline-block font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#0F766E]">
                {current.code}
              </span>
              <h4 className="font-heading text-xl font-bold tracking-tight text-[#0B1F3A] sm:text-2xl">
                {current.headline}
              </h4>
              <p className="text-sm leading-relaxed text-[#475569]">
                {current.summary}
              </p>
            </div>

            <dl className="grid grid-cols-3 gap-2.5">
              {current.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-3"
                >
                  <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-[#64748B]">
                    {m.label}
                  </dt>
                  <dd className="mt-1 font-heading text-sm font-bold text-[#0B1F3A]">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="space-y-2 border-t border-[#E2E8F0] pt-4">
              <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                PRIMARY TOOLS &amp; STACK
              </p>
              <div className="flex flex-wrap gap-1.5">
                {current.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[#0F172A]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Top 3 Matching Flagship Systems */}
          <div className="space-y-3 lg:col-span-7">
            <div className="flex items-center justify-between">
              <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
                MATCHING FLAGSHIP SYSTEMS ({current.projects.length})
              </p>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1 font-mono-tech text-[11px] font-semibold text-[#0F766E] hover:underline"
              >
                <span>View All Systems</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="grid gap-3">
              {current.projects.map((proj, idx) => (
                <Link
                  key={proj.slug}
                  href={`/projects/${proj.slug}`}
                  className="group flex flex-col justify-between gap-3 rounded border border-[#CBD5E1] bg-[#F8FAFC] p-4 transition-colors duration-150 hover:border-[#0F766E] hover:bg-[#FFFFFF] sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-tech text-[10px] font-semibold text-[#0F766E]">
                        0{idx + 1} //
                      </span>
                      <span className="rounded border border-[#E2E8F0] bg-[#FFFFFF] px-2 py-0.5 font-mono-tech text-[10px] font-medium text-[#475569]">
                        {proj.metric}
                      </span>
                    </div>
                    <h5 className="font-heading text-base font-semibold text-[#0B1F3A] group-hover:text-[#0F766E]">
                      {proj.title}
                    </h5>
                    <p className="text-xs leading-relaxed text-[#475569]">
                      {proj.summary}
                    </p>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 font-mono-tech text-xs font-semibold text-[#0F766E]">
                    <span>Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
