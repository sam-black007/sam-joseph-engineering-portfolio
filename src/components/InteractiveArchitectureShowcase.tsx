"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Cpu, Layers, Radio, Wrench } from "lucide-react";

interface SystemFlow {
  id: string;
  code: string;
  name: string;
  href: string;
  layers: {
    stage: string;
    title: string;
    nodes: string[];
  }[];
}

const SYSTEM_FLOWS: SystemFlow[] = [
  {
    id: "rex",
    code: "SYS // REX-12",
    name: "REX 12-DOF Quadruped",
    href: "/projects/rex-quadruped-robot",
    layers: [
      {
        stage: "01 // KINEMATICS & SIM",
        title: "URDF & Gait Planner",
        nodes: ["ROS 2 Humble", "PyBullet Physics", "12-DOF Inverse Kinematics"],
      },
      {
        stage: "02 // EMBEDDED CONTROL",
        title: "Joint Actuation Loop",
        nodes: ["ESP32 / PWM Bus", "Servo Torque Limits", "IMU Attitude Feedback"],
      },
      {
        stage: "03 // STRUCTURE & FAB",
        title: "3D-Printed Airframe",
        nodes: ["SolidWorks CAD", "FDM PETG Links", "Modular Leg Assembly"],
      },
    ],
  },
  {
    id: "arator",
    code: "SYS // ARATOR-6WD",
    name: "ARATOR Field Rover",
    href: "/projects/arator-rover",
    layers: [
      {
        stage: "01 // VISION & PERCEPTION",
        title: "Crop & Soil Sensing",
        nodes: ["OpenCV Pipeline", "Moisture & NPK Probes", "Operator Telemetry"],
      },
      {
        stage: "02 // DRIVE & ARM",
        title: "6WD + 4-DOF Control",
        nodes: ["Skid-Steer Mixing", "4-DOF Planting Arm", "Arduino Mega + Relays"],
      },
      {
        stage: "03 // CHASSIS & DFM",
        title: "Rugged Field Frame",
        nodes: ["Fusion 360 Assembly", "Rocker-Bogie Geometry", "Weather-Sealed Bay"],
      },
    ],
  },
  {
    id: "intent",
    code: "SYS // INTENT-HMI",
    name: "INTENT Assistive Wheelchair",
    href: "/projects/intent-assistive-wheelchair",
    layers: [
      {
        stage: "01 // HUMAN INTENT",
        title: "Gesture & Safety Input",
        nodes: ["MPU-6050 IMU", "Threshold Filtering", "Dead-Man Safety Lock"],
      },
      {
        stage: "02 // WIRELESS LINK",
        title: "Dual-ESP32 ESP-NOW",
        nodes: ["<10 ms Packet Link", "Watchdog Timeout", "Hardware E-Stop"],
      },
      {
        stage: "03 // POWER DRIVE",
        title: "Differential Traction",
        nodes: ["High-Current Drivers", "Ramp Velocity Curve", "Chair Frame Mounts"],
      },
    ],
  },
  {
    id: "uav",
    code: "SYS // UAV-920",
    name: "920 mm High-Speed UAV",
    href: "/manufacturing",
    layers: [
      {
        stage: "01 // AERO & CFD",
        title: "Airframe Lofting",
        nodes: ["920 mm Wingspan", "Drag & Lift Sizing", "CG Envelope Balance"],
      },
      {
        stage: "02 // STRUCTURAL FEA",
        title: "Load Path Validation",
        nodes: ["Spar & Rib Stiffness", "Payload Bay Mount", "Vibration Isolation"],
      },
      {
        stage: "03 // FABRICATION",
        title: "Shop-Floor Integration",
        nodes: ["SolidWorks Assemblies", "FDM & Composite Prep", "Fit & Flight Checks"],
      },
    ],
  },
];

function LayerIcon({ index }: { index: number }) {
  if (index === 0) return <Radio className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />;
  if (index === 1) return <Cpu className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />;
  return <Wrench className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />;
}

export function InteractiveArchitectureShowcase() {
  const [selectedId, setSelectedId] = useState(SYSTEM_FLOWS[0].id);
  const current = SYSTEM_FLOWS.find((s) => s.id === selectedId) ?? SYSTEM_FLOWS[0];

  return (
    <div className="rounded border border-[#CBD5E1] bg-[#FFFFFF] shadow-sm">
      <div className="flex flex-col justify-between gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <Layers className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
          <div>
            <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-[#0F766E]">
              SIGNAL FLOW // SYSTEM ARCHITECTURE EXPLORER
            </p>
            <h3 className="font-heading text-base font-semibold text-[#0B1F3A] sm:text-lg">
              Live Hardware-to-Software Signal Chain
            </h3>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Select system architecture"
          className="flex flex-wrap gap-1.5"
        >
          {SYSTEM_FLOWS.map((flow) => {
            const active = flow.id === selectedId;
            return (
              <button
                key={flow.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(flow.id)}
                className={`min-h-[40px] sm:min-h-0 rounded border px-3 py-1.5 font-mono-tech text-xs font-medium transition-colors duration-150 motion-reduce:transition-none ${
                  active
                    ? "border-[#0F766E] bg-[#0F766E] text-[#FFFFFF]"
                    : "border-[#CBD5E1] bg-[#FFFFFF] text-[#475569] hover:border-[#0F766E] hover:text-[#0B1F3A]"
                }`}
              >
                {flow.name}
              </button>
            );
          })}
        </div>
      </div>

      <div
        key={current.id}
        role="tabpanel"
        aria-label={current.name}
        className="tab-panel-enter p-5 sm:p-6"
      >
        {/* Animated Signal Flow Bus Indicator */}
        <div
          aria-hidden="true"
          className="mb-4 hidden items-center justify-between gap-2 px-6 md:flex"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#0F766E]" />
          <div className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-[#CBD5E1]">
            <span className="anim-signal-packet absolute top-1/2 h-2 w-6 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#0F766E] to-[#F59E0B] shadow-[0_0_8px_rgba(13,148,136,0.8)]" />
          </div>
          <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
          <div className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-[#CBD5E1]">
            <span className="anim-signal-packet-delayed absolute top-1/2 h-2 w-6 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#0F766E] shadow-[0_0_8px_rgba(245,158,11,0.8)]" />
          </div>
          <span className="h-2.5 w-2.5 rounded-full bg-[#0F766E]" />
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {current.layers.map((layer, idx) => (
            <div
              key={layer.stage}
              className="relative flex flex-col justify-between rounded border border-[#E2E8F0] bg-[#F8FAFC] p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#0F766E]">
                    {layer.stage}
                  </span>
                  <LayerIcon index={idx} />
                </div>
                <h4 className="mt-1.5 font-heading text-base font-semibold text-[#0B1F3A]">
                  {layer.title}
                </h4>
                <ul className="mt-3 space-y-2">
                  {layer.nodes.map((node) => (
                    <li
                      key={node}
                      className="flex items-center gap-2 rounded border border-[#CBD5E1] bg-[#FFFFFF] px-2.5 py-1.5 font-mono-tech text-xs text-[#0F172A]"
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E] animate-pulse motion-reduce:animate-none"
                        aria-hidden="true"
                      />
                      <span>{node}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-4">
          <span className="font-mono-tech text-[11px] text-[#64748B]">
            {current.code} · 3-STAGE DETERMINISTIC ARCHITECTURE
          </span>
          <Link
            href={current.href}
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[#0F766E] hover:underline"
          >
            <span>Open {current.name} Dossier</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
