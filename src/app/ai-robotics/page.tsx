import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, Cpu, Plane } from "lucide-react";
import { projects } from "@/data/projects";
import { AiRoboticsShowcase } from "@/components/AiRoboticsShowcase";

export const metadata: Metadata = {
  title: "AI & Robotics Projects",
  description:
    "Focused portfolio of autonomous robotics, UAV systems, embedded intelligence, computer vision, and applied machine learning projects by Sam Joseph.",
};

export default function AiRoboticsPage() {
  const aiRoboticsProjects = projects.filter((p) =>
    p.categories.some((c) =>
      [
        "Robotics",
        "UAV Engineering",
        "AI/ML",
        "Embedded Systems",
        "Assistive Technology",
      ].includes(c),
    ),
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="border-b border-[#E2E8F0] pb-10">
        <p className="font-mono-tech text-xs font-medium uppercase tracking-widest text-[#0F766E]">
          AUTONOMY // INTELLIGENT PHYSICAL SYSTEMS
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
          AI, Robotics &amp; UAV Engineering
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#475569]">
          Systems bridging ROS/ROS2 autonomy, embedded microcontroller loops,
          computer vision, and machine learning—evaluated across simulation and
          physical hardware prototypes.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded border border-[#CBD5E1] bg-[#F8FAFC] p-4">
            <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold text-[#0F766E]">
              <Bot className="h-4 w-4" aria-hidden="true" />
              <span>ROBOTICS &amp; ROS</span>
            </div>
            <p className="mt-1.5 text-xs text-[#475569]">
              Quadruped locomotion (ROS2), 6-DOF manipulation (ROS1/MoveIt),
              6WD agricultural rover, and assistive HMI mobility.
            </p>
          </div>
          <div className="rounded border border-[#CBD5E1] bg-[#F8FAFC] p-4">
            <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold text-[#0F766E]">
              <Plane className="h-4 w-4" aria-hidden="true" />
              <span>UAV &amp; AEROSPACE</span>
            </div>
            <p className="mt-1.5 text-xs text-[#475569]">
              Cargo-transport quadrotor CAD/assembly, LiDAR multirotor
              integration, and turbofan RUL predictive modeling.
            </p>
          </div>
          <div className="rounded border border-[#CBD5E1] bg-[#F8FAFC] p-4">
            <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold text-[#0F766E]">
              <Cpu className="h-4 w-4" aria-hidden="true" />
              <span>APPLIED AI &amp; VISION</span>
            </div>
            <p className="mt-1.5 text-xs text-[#475569]">
              MediaPipe/MobileNetV2 attention tracking, plant pathology vision,
              and calibrated clinical risk ensembles.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <AiRoboticsShowcase projects={aiRoboticsProjects} />
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded border border-[#CBD5E1] bg-[#F8FAFC] p-6">
        <div>
          <h2 className="font-heading text-lg font-semibold text-[#0B1F3A]">
            Explore Full 10-Domain Technical Skills Matrix
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Inspect verified languages, CAD tools, embedded protocols, and
            manufacturing capabilities.
          </p>
        </div>
        <Link
          href="/skills"
          className="inline-flex items-center gap-2 rounded border border-[#0B1F3A] bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-[#FFFFFF] hover:bg-[#132D52]"
        >
          <span>View Technical Skills</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
