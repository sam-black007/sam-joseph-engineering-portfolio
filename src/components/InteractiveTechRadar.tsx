"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Cpu, Layers, Terminal, Wrench } from "lucide-react";

interface TechItem {
  name: string;
  role: string;
  usage: string;
}

interface TechCategory {
  id: string;
  label: string;
  code: string;
  items: TechItem[];
  href: string;
}

const TECH_CATEGORIES: TechCategory[] = [
  {
    id: "ai-vision",
    label: "AI & Computer Vision",
    code: "01 // AI-ML",
    href: "/projects?category=AI%2FML",
    items: [
      { name: "Python", role: "Core ML & Automation", usage: "PyTorch pipelines, kinematics & tooling" },
      { name: "OpenCV", role: "Real-Time Vision", usage: "Waste classification, camera tracking & contour HUD" },
      { name: "TensorFlow / PyTorch", role: "Edge Inference", usage: "Lightweight CNN & sensor fusion models" },
      { name: "Scikit-Learn", role: "Signal Analytics", usage: "Sensor calibration & classification baselines" },
    ],
  },
  {
    id: "robotics-sim",
    label: "Robotics & Simulation",
    code: "02 // ROS-SIM",
    href: "/projects?category=Robotics",
    items: [
      { name: "ROS 1 & ROS 2", role: "Middleware", usage: "Noetic, Humble & Jazzy node graphs + tf2" },
      { name: "MoveIt! 1.1", role: "Motion Planning", usage: "IKFast, OMPL & Pilz industrial trajectory solvers" },
      { name: "Gazebo & PyBullet", role: "Physics Sim", usage: "12-DOF quadruped gait & LiDAR SLAM testing" },
      { name: "URDF / Xacro", role: "Kinematic Models", usage: "6-DOF arm & mobile manipulator descriptions" },
    ],
  },
  {
    id: "cad-fab",
    label: "CAD & Manufacturing",
    code: "03 // CAD-FAB",
    href: "/manufacturing",
    items: [
      { name: "SolidWorks", role: "Parametric CAD", usage: "920 mm UAV airframes, rover chassis & BOMs" },
      { name: "Fusion 360", role: "DFM & Assemblies", usage: "Enclosures, tolerances & STEP/STL export" },
      { name: "FDM 3D Printing", role: "Rapid Prototyping", usage: "PETG/PLA+ brackets, mounts & fit checks" },
      { name: "CNC / VMC / Laser", role: "Shop-Floor Exposure", usage: "Assisted machining & CO₂ laser workflows" },
    ],
  },
  {
    id: "embedded-web",
    label: "Embedded & Consoles",
    code: "04 // MCU-WEB",
    href: "/projects?category=Embedded%20Systems",
    items: [
      { name: "ESP32 / ESP-NOW", role: "Dual-MCU Wireless", usage: "Low-latency wheelchair HMI & E-stop watchdogs" },
      { name: "Arduino Mega / UNO", role: "Deterministic I/O", usage: "Motor drivers, relays, UART & I2C sensors" },
      { name: "Next.js & TypeScript", role: "Operator Consoles", usage: "Telemetry dashboards & WebSocket UIs" },
      { name: "Git & GitHub", role: "Version Control", usage: "Reproducible firmware, CAD & ML repositories" },
    ],
  },
];

function CategoryIcon({ id }: { id: string }) {
  switch (id) {
    case "ai-vision":
      return <Terminal className="h-3.5 w-3.5" aria-hidden="true" />;
    case "robotics-sim":
      return <Cpu className="h-3.5 w-3.5" aria-hidden="true" />;
    case "cad-fab":
      return <Wrench className="h-3.5 w-3.5" aria-hidden="true" />;
    default:
      return <Layers className="h-3.5 w-3.5" aria-hidden="true" />;
  }
}

export function InteractiveTechRadar() {
  const [activeId, setActiveId] = useState(TECH_CATEGORIES[0].id);
  const activeCategory =
    TECH_CATEGORIES.find((cat) => cat.id === activeId) ?? TECH_CATEGORIES[0];

  return (
    <div className="rounded border border-[#CBD5E1] bg-[#FFFFFF] shadow-sm">
      <div className="flex flex-col justify-between gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-[#0F766E]">
            TOOLS &amp; TECHNOLOGIES // VERIFIED STACK
          </p>
          <h3 className="mt-0.5 font-heading text-lg font-semibold text-[#0B1F3A]">
            Interactive Engineering Stack Matrix
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Engineering technology categories"
          className="flex flex-wrap gap-1.5"
        >
          {TECH_CATEGORIES.map((cat) => {
            const active = cat.id === activeId;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(cat.id)}
                className={`inline-flex min-h-[40px] sm:min-h-0 items-center gap-1.5 rounded border px-3 py-1.5 font-mono-tech text-xs font-medium transition-colors duration-150 motion-reduce:transition-none ${
                  active
                    ? "border-[#0F766E] bg-[#0F766E] text-[#FFFFFF]"
                    : "border-[#CBD5E1] bg-[#FFFFFF] text-[#475569] hover:border-[#0F766E] hover:text-[#0B1F3A]"
                }`}
              >
                <CategoryIcon id={cat.id} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div role="tabpanel" aria-label={activeCategory.label} className="p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {activeCategory.items.map((item) => (
            <div
              key={item.name}
              className="group rounded border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#0F766E] motion-reduce:transform-none motion-reduce:transition-none"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-heading text-sm font-bold text-[#0B1F3A] group-hover:text-[#0F766E]">
                  {item.name}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#0F766E]" aria-hidden="true" />
              </div>
              <p className="mt-1 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#0F766E]">
                {item.role}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                {item.usage}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4">
          <span className="font-mono-tech text-[11px] text-[#64748B]">
            {activeCategory.code} · {activeCategory.items.length} CORE TOOLS
          </span>
          <Link
            href={activeCategory.href}
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[#0F766E] hover:underline"
          >
            <span>Explore {activeCategory.label}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
