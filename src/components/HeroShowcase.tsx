"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Box, Layers, Play } from "lucide-react";
import type { StlAssemblyPart } from "./StlModelViewer";
import { StlModelViewer } from "./StlModelViewer";
import { HeroSchematic } from "./HeroSchematic";
import { withBasePath } from "@/lib/assetPath";

interface HeroShowcaseProps {
  rexStl?: {
    url: string;
    label: string;
    repoPath: string;
    parts?: StlAssemblyPart[];
  };
}

const DEMO_CLIPS = [
  {
    id: "uav",
    label: "Cargo UAV",
    src: "/videos/cargo-uav-demo.mp4",
    title: "Cargo-Transport Quadrotor UAV",
    href: "/projects/cargo-transport-uav",
  },
  {
    id: "intent",
    label: "INTENT HMI",
    src: "/videos/intent-demo.mp4",
    title: "INTENT Gesture-Controlled Wheelchair",
    href: "/projects/intent-assistive-wheelchair",
  },
  {
    id: "dustbin",
    label: "Smart Dustbin",
    src: "/videos/smart-dustbin-test.mp4",
    title: "AI/ML Dry-Wet Waste Segregation",
    href: "/projects/ai-ml-smart-dustbin",
  },
] as const;

export function HeroShowcase({ rexStl }: HeroShowcaseProps) {
  const [activeTab, setActiveTab] = useState<"cad" | "video" | "stack">(
    rexStl ? "cad" : "stack",
  );
  const [activeClipId, setActiveClipId] = useState<string>(DEMO_CLIPS[0].id);

  const currentClip =
    DEMO_CLIPS.find((c) => c.id === activeClipId) ?? DEMO_CLIPS[0];

  return (
    <div className="rounded border border-[#CBD5E1] bg-[#FFFFFF] p-3 sm:p-4">
      {/* Instrument Mode Switcher */}
      <div
        role="tablist"
        aria-label="Hero technical showcase mode"
        className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2.5"
      >
        <div className="flex flex-wrap gap-1.5">
          {rexStl ? (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "cad"}
              onClick={() => setActiveTab("cad")}
              className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1.5 font-mono-tech text-[11px] font-medium transition-colors ${
                activeTab === "cad"
                  ? "border-[#0B1F3A] bg-[#0B1F3A] text-[#FFFFFF]"
                  : "border-[#CBD5E1] bg-[#F8FAFC] text-[#475569] hover:border-[#0F766E] hover:text-[#0B1F3A]"
              }`}
            >
              <Box className="h-3.5 w-3.5" aria-hidden="true" />
              <span>3D CAD (REX)</span>
            </button>
          ) : null}

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "video"}
            onClick={() => setActiveTab("video")}
            className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1.5 font-mono-tech text-[11px] font-medium transition-colors ${
              activeTab === "video"
                ? "border-[#0B1F3A] bg-[#0B1F3A] text-[#FFFFFF]"
                : "border-[#CBD5E1] bg-[#F8FAFC] text-[#475569] hover:border-[#0F766E] hover:text-[#0B1F3A]"
            }`}
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Hardware Reel</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "stack"}
            onClick={() => setActiveTab("stack")}
            className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1.5 font-mono-tech text-[11px] font-medium transition-colors ${
              activeTab === "stack"
                ? "border-[#0B1F3A] bg-[#0B1F3A] text-[#FFFFFF]"
                : "border-[#CBD5E1] bg-[#F8FAFC] text-[#475569] hover:border-[#0F766E] hover:text-[#0B1F3A]"
            }`}
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>System Stack</span>
          </button>
        </div>

        <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#0F766E]">
          LIVE LAB VIEW
        </span>
      </div>

      {/* Tab Content */}
      {activeTab === "cad" && rexStl ? (
        <div className="space-y-2">
          <StlModelViewer
            url={rexStl.url}
            label={rexStl.label}
            repoPath={rexStl.repoPath}
            parts={rexStl.parts}
          />
          <div className="flex items-center justify-between px-1 font-mono-tech text-[11px] text-[#475569]">
            <span>Real 23-part SolidWorks/URDF quadruped assembly</span>
            <Link
              href="/projects/rex-quadruped-robot"
              className="inline-flex items-center gap-1 font-semibold text-[#0F766E] hover:underline"
            >
              <span>REX Dossier</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      ) : null}

      {activeTab === "video" ? (
        <div className="space-y-2.5">
          <div className="flex flex-wrap gap-1.5">
            {DEMO_CLIPS.map((clip) => (
              <button
                key={clip.id}
                type="button"
                onClick={() => setActiveClipId(clip.id)}
                className={`rounded border px-2.5 py-1 font-mono-tech text-[11px] transition-colors ${
                  activeClipId === clip.id
                    ? "border-[#0F766E] bg-[#F0FDFA] font-semibold text-[#115E59]"
                    : "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:text-[#0B1F3A]"
                }`}
              >
                {clip.label}
              </button>
            ))}
          </div>

          <div className="overflow-hidden rounded border border-[#1E3A5F] bg-[#081426]">
            <video
              key={currentClip.src}
              src={withBasePath(currentClip.src)}
              controls
              muted
              loop
              playsInline
              preload="metadata"
              className="aspect-video w-full object-contain"
            />
          </div>

          <div className="flex items-center justify-between px-1 font-mono-tech text-[11px] text-[#475569]">
            <span>{currentClip.title}</span>
            <Link
              href={currentClip.href}
              className="inline-flex items-center gap-1 font-semibold text-[#0F766E] hover:underline"
            >
              <span>Case Study</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      ) : null}

      {activeTab === "stack" ? <HeroSchematic /> : null}
    </div>
  );
}
