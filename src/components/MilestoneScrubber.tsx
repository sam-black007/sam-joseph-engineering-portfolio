"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";

const MILESTONES = [
  {
    year: "2024",
    title: "B.E. CSE (AI & Robotics) — Foundations",
    org: "Sathyabama Institute of Science & Technology, Chennai",
    detail:
      "Started B.E. CSE (AI & Robotics) (2024–2028, CGPA 7.36/10) alongside hands-on Python, embedded C/C++, Arduino/ESP32 prototyping, and SolidWorks/Fusion 360 CAD.",
    href: "/about",
    cta: "View Academic Record",
  },
  {
    year: "2025",
    title: "SIH 2025 Finals Nomination & Technathon Top 4",
    org: "National Hackathons & AICTE IDEA Lab",
    detail:
      "Selected for Smart India Hackathon (SIH) 2025 Finals (Second-Round Selection), placed Top 4 at Technathon 2025, and supported robotics prototyping workshops at AICTE IDEA Lab.",
    href: "/achievements",
    cta: "View Achievements",
  },
  {
    year: "Jan–Jul 2026",
    title: "ML & CAD/R&D Industry Internships",
    org: "Edu-versity & Symbionic Pvt. Ltd.",
    detail:
      "Completed ML Internship at Edu-versity (predictive maintenance & defect detection) followed by dual CAD Designing & R&D Internships at Symbionic Pvt. Ltd.",
    href: "/experience#edu-versity",
    cta: "Read Role Details",
  },
  {
    year: "Aug–Oct 2026",
    title: "UAV Engineering, Manufacturing & THREX 6th Place",
    org: "Skylume Visions & Team REX",
    detail:
      "Worked on Cargo-Transport Quadrotor and LiDAR Multirotor UAVs with CNC/VMC, CO2 laser, FDM & 3D scanning exposure; placed 6th in THREX Hackathon Final Round with REX Quadruped.",
    href: "/projects/rex-quadruped-robot",
    cta: "Inspect REX & UAVs",
  },
  {
    year: "Sep 2026–Present",
    title: "Product Design, Additive Mfg & Embedded IoT",
    org: "RoboHatch",
    detail:
      "Building FDM enclosures, Seed-Dropping Dispenser actuation, and AI/ML Smart Dustbin (Raspberry Pi 4B + ESP32 + EfficientNetV2-S), plus TOPO-X5 AI-assisted 186K-element FEA.",
    href: "/projects/topo-x5-fpv-frame",
    cta: "Explore TOPO-X5",
  },
  {
    year: "2028 (Target)",
    title: "B.E. Graduation & Full-Time Robotics/UAV Roles",
    org: "Open to 2026–2027 Internships",
    detail:
      "Actively seeking robotics, UAV systems, embedded firmware, and applied edge-AI internships in Chennai, Bengaluru, or remote R&D teams.",
    href: "/contact",
    cta: "Get in Touch",
  },
] as const;

export function MilestoneScrubber() {
  const [activeIndex, setActiveIndex] = useState(4);
  const current = MILESTONES[activeIndex];

  return (
    <section
      aria-label="Interactive engineering timeline scrubber"
      className="mt-10 rounded border border-[#CBD5E1] bg-[#F8FAFC] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
          <Calendar className="h-4 w-4" aria-hidden="true" />
          <span>INTERACTIVE TIMELINE // 2024–2028 PROGRESSION</span>
        </div>
        <span className="font-mono-tech text-[11px] text-[#64748B]">
          Step {activeIndex + 1} of {MILESTONES.length}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {MILESTONES.map((m, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={m.year}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`rounded border px-3 py-2 text-left font-mono-tech text-xs transition-all duration-150 active:scale-[0.98] ${
                active
                  ? "border-[#0F766E] bg-[#0F766E] font-semibold text-[#FFFFFF] shadow-xs"
                  : "border-[#CBD5E1] bg-[#FFFFFF] text-[#475569] hover:border-[#0F766E] hover:text-[#0B1F3A]"
              }`}
            >
              {m.year}
            </button>
          );
        })}
      </div>

      <div className="mt-4">
        <input
          type="range"
          min={0}
          max={MILESTONES.length - 1}
          value={activeIndex}
          onChange={(e) => setActiveIndex(Number(e.target.value))}
          aria-label="Scrub engineering timeline milestone"
          className="h-2 w-full cursor-pointer accent-[#0F766E]"
        />
      </div>

      <div
        key={current.year}
        className="tab-panel-enter mt-4 flex flex-col justify-between gap-4 rounded border border-[#CBD5E1] bg-[#FFFFFF] p-5 sm:flex-row sm:items-center"
      >
        <div className="space-y-1.5">
          <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#0F766E]">
            {current.year} · {current.org}
          </p>
          <h2 className="font-heading text-lg font-semibold text-[#0B1F3A]">
            {current.title}
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-[#475569]">
            {current.detail}
          </p>
        </div>
        <Link
          href={current.href}
          className="inline-flex shrink-0 items-center gap-1.5 rounded border border-[#0B1F3A] bg-[#0B1F3A] px-4 py-2 font-mono-tech text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#132D52]"
        >
          <span>{current.cta}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
