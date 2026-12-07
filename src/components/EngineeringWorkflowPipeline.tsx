"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Cpu, Layers, Microscope, Wrench } from "lucide-react";

interface PipelineStage {
  step: string;
  title: string;
  shortTitle: string;
  summary: string;
  deliverables: string[];
  tools: string[];
  href: string;
  ctaLabel: string;
}

const STAGES: PipelineStage[] = [
  {
    step: "01",
    title: "Parametric CAD & Structural Simulation",
    shortTitle: "CAD & FEA",
    summary:
      "Tolerance-aware multi-part assemblies, airframe lofting, and center-of-gravity balancing engineered for manufacturability before cutting metal or printing.",
    deliverables: [
      "Full assembly BOMs & exploded STEP/STL packages",
      "920 mm high-speed UAV airframe & payload mounts",
      "12-DOF quadruped & 6-DOF manipulator kinematics",
    ],
    tools: ["SolidWorks", "Fusion 360", "OpenSCAD", "CFD / FEA"],
    href: "/manufacturing",
    ctaLabel: "Inspect CAD & Manufacturing",
  },
  {
    step: "02",
    title: "Additive Fabrication & Shop-Floor Machining",
    shortTitle: "FDM & CNC/VMC",
    summary:
      "Rapid FDM prototyping with tolerance tuning paired with hands-on exposure to VMC machining, CNC routing, CO₂ laser cutting, and 3D scanning.",
    deliverables: [
      "Functional PETG / PLA+ / composite structural brackets",
      "Mechanical fit checks & sub-assembly integration",
      "Shop-floor CNC/VMC & laser-cut enclosure workflows",
    ],
    tools: ["FDM 3D Printing", "CNC / VMC", "CO₂ Laser", "3D Scanning"],
    href: "/manufacturing",
    ctaLabel: "View Fabrication Pipeline",
  },
  {
    step: "03",
    title: "Deterministic Embedded & ROS Middleware",
    shortTitle: "Embedded & ROS 2",
    summary:
      "Dual-MCU wireless telemetry links, hardware E-stop watchdogs, and ROS 1 / ROS 2 MoveIt! motion planning validated in Gazebo and PyBullet.",
    deliverables: [
      "Dual-ESP32 ESP-NOW low-latency control links",
      "IKFast / OMPL / Pilz trajectory planning pipelines",
      "Hardware safety interlocks & motor driver telemetry",
    ],
    tools: ["ROS 2 Humble/Jazzy", "MoveIt!", "ESP32 / ESP-NOW", "PyBullet"],
    href: "/ai-robotics",
    ctaLabel: "Explore AI & Robotics",
  },
  {
    step: "04",
    title: "Edge-AI Perception & Field Validation",
    shortTitle: "Edge-AI & Test",
    summary:
      "Computer vision, gesture/EMG intent classification, and real-time operator consoles tested under physical bench and flight-line constraints.",
    deliverables: [
      "Flight-line UAV payload & stability validation",
      "Assistive wheelchair gesture & safety bench runs",
      "Real-time WebSocket & telemetry decision consoles",
    ],
    tools: ["PyTorch", "OpenCV", "Next.js", "WebSockets"],
    href: "/projects",
    ctaLabel: "Browse All Case Studies",
  },
];

function StageIcon({ step }: { step: string }) {
  switch (step) {
    case "01":
      return <Layers className="h-4 w-4" aria-hidden="true" />;
    case "02":
      return <Wrench className="h-4 w-4" aria-hidden="true" />;
    case "03":
      return <Cpu className="h-4 w-4" aria-hidden="true" />;
    default:
      return <Microscope className="h-4 w-4" aria-hidden="true" />;
  }
}

export function EngineeringWorkflowPipeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = STAGES[activeIndex];

  return (
    <div className="rounded border border-[#CBD5E1] bg-[#FFFFFF] shadow-sm">
      {/* Stage Selector Bar */}
      <div
        role="tablist"
        aria-label="Engineering execution pipeline stages"
        className="grid grid-cols-2 border-b border-[#E2E8F0] bg-[#F8FAFC] sm:grid-cols-4"
      >
        {STAGES.map((stage, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={stage.step}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveIndex(idx)}
              className={`flex min-h-[56px] flex-col items-start justify-center border-b-2 px-4 py-3 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F766E] motion-reduce:transition-none sm:border-r sm:last:border-r-0 ${
                active
                  ? "border-b-[#0F766E] bg-[#FFFFFF] text-[#0B1F3A]"
                  : "border-b-transparent text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0B1F3A]"
              }`}
            >
              <span className="flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-[#0F766E]">
                <StageIcon step={stage.step} />
                <span>STAGE {stage.step}</span>
              </span>
              <span className="mt-1 font-heading text-xs font-semibold sm:text-sm">
                {stage.shortTitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail Panel */}
      <div
        role="tabpanel"
        aria-label={activeStage.title}
        className="grid gap-6 p-6 lg:grid-cols-12 lg:p-8"
      >
        <div className="space-y-4 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded border border-[#0F766E]/30 bg-[#F0FDFA] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[#115E59]">
            <span>PIPELINE // STAGE {activeStage.step}</span>
          </div>
          <h3 className="font-heading text-xl font-bold text-[#0B1F3A] sm:text-2xl">
            {activeStage.title}
          </h3>
          <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
            {activeStage.summary}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {activeStage.tools.map((tool) => (
              <span
                key={tool}
                className="rounded border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[#0B1F3A]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded border border-[#E2E8F0] bg-[#F8FAFC] p-5 lg:col-span-5">
          <div>
            <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-[#0F766E]">
              VERIFIED DELIVERABLES
            </p>
            <ul className="mt-3 space-y-2.5 text-sm text-[#475569]">
              {activeStage.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 border-t border-[#E2E8F0] pt-4">
            <Link
              href={activeStage.href}
              className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[#0F766E] hover:text-[#115E59]"
            >
              <span>{activeStage.ctaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
