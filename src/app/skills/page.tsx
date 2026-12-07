import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SkillsMatrix } from "@/components/SkillsMatrix";

export const metadata: Metadata = {
  title: "Technical Skills",
  description:
    "Ten-domain engineering capability matrix across AI/ML, Robotics, UAV Engineering, Mechanical CAD, Manufacturing, Additive Manufacturing, Embedded IoT, Computer Vision, Electronics, and Validation.",
};

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="border-b border-[#E2E8F0] pb-10">
        <p className="font-mono-tech text-xs font-medium uppercase tracking-widest text-[#0F766E]">
          CAPABILITIES // 10-DOMAIN ENGINEERING MATRIX
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
          Technical Skills &amp; Engineering Stack
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#475569]">
          Verified toolchains, firmware protocols, CAD/CAE platforms, and ML
          frameworks mapped directly to documented projects and industry
          exposure—with explicit separation between hands-on execution and
          observed/theoretical exposure.
        </p>
      </div>

      <div className="mt-10">
        <SkillsMatrix />
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded border border-[#CBD5E1] bg-[#0B1F3A] p-6 text-[#FFFFFF]">
        <div>
          <h2 className="font-heading text-lg font-semibold text-[#FFFFFF]">
            Verify Every Skill Against Real Hardware &amp; Code
          </h2>
          <p className="mt-1 text-sm text-[#CBD5E1]">
            Inspect CAD assemblies, circuit diagrams, and firmware architectures
            across all case studies.
          </p>
        </div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded border border-[#0F766E] bg-[#0F766E] px-4 py-2 text-sm font-semibold text-[#FFFFFF] hover:bg-[#115E59]"
        >
          <span>Browse Case Studies</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
