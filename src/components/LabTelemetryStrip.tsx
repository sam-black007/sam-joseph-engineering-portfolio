"use client";

import { useState } from "react";
import Link from "next/link";
import { Pause, Play, Radio } from "lucide-react";

interface TelemetryItem {
  code: string;
  label: string;
  metric: string;
  href: string;
}

const TELEMETRY_ITEMS: TelemetryItem[] = [
  {
    code: "SYS-01",
    label: "REX Quadruped",
    metric: "12-DOF · ROS 2 + PyBullet",
    href: "/projects/rex-quadruped-robot",
  },
  {
    code: "SYS-02",
    label: "ARATOR Rover",
    metric: "6WD Skid-Steer · 4-DOF Arm",
    href: "/projects/arator-rover",
  },
  {
    code: "SYS-03",
    label: "INTENT HMI",
    metric: "Dual-ESP32 · ESP-NOW",
    href: "/projects/intent-assistive-wheelchair",
  },
  {
    code: "SYS-04",
    label: "High-Speed UAV",
    metric: "920mm Span · CFD/FEA",
    href: "/manufacturing",
  },
  {
    code: "SYS-05",
    label: "PROMETHEUS Arm",
    metric: "6-DOF · MoveIt! IKFast",
    href: "/projects/prometheus-6dof-arm",
  },
  {
    code: "SYS-06",
    label: "Fabrication Lab",
    metric: "SolidWorks · VMC/CNC · FDM",
    href: "/manufacturing",
  },
];

export function LabTelemetryStrip() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Active engineering systems telemetry"
      className="border-b border-[#132D52] bg-[#081426] text-[#F8FAFC]"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="flex shrink-0 items-center gap-2 border-r border-[#132D52] pr-3">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0D9488] opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0D9488]" />
          </span>
          <Radio className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
          <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-[#94A3B8]">
            TELEMETRY
          </span>
        </div>

        <div className="relative min-w-0 flex-1 overflow-hidden">
          <div
            className={`flex w-max items-center gap-4 ${
              paused ? "" : "animate-lab-ticker hover:[animation-play-state:paused]"
            } motion-reduce:animate-none`}
          >
            {[...TELEMETRY_ITEMS, ...TELEMETRY_ITEMS].map((item, idx) => (
              <Link
                key={`${item.code}-${idx}`}
                href={item.href}
                tabIndex={idx >= TELEMETRY_ITEMS.length ? -1 : undefined}
                aria-hidden={idx >= TELEMETRY_ITEMS.length ? true : undefined}
                className="inline-flex shrink-0 items-center gap-2 rounded border border-[#132D52] bg-[#0B1F3A]/80 px-2.5 py-1 font-mono-tech text-[11px] transition-colors hover:border-[#0D9488] hover:bg-[#132D52]"
              >
                <span className="text-[#0D9488]">{item.code}</span>
                <span className="font-medium text-[#FFFFFF]">{item.label}</span>
                <span className="text-[#94A3B8]">· {item.metric}</span>
              </Link>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-pressed={paused}
          aria-label={paused ? "Resume telemetry ticker" : "Pause telemetry ticker"}
          className="inline-flex shrink-0 items-center justify-center rounded border border-[#132D52] bg-[#0B1F3A] p-1.5 text-[#94A3B8] transition-colors hover:border-[#0D9488] hover:text-[#FFFFFF]"
        >
          {paused ? (
            <Play className="h-3 w-3" aria-hidden="true" />
          ) : (
            <Pause className="h-3 w-3" aria-hidden="true" />
          )}
        </button>
      </div>
    </section>
  );
}
