import { Suspense } from "react";
import type { Metadata } from "next";
import { archiveRepos, projects } from "@/data/projects";
import { ProjectsGallery } from "@/components/ProjectsGallery";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Interactive engineering portfolio of robotics, UAV, embedded systems, mechanical CAD, and AI/ML case studies.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="border-b border-[#E2E8F0] pb-10">
        <p className="font-mono-tech text-xs font-medium uppercase tracking-widest text-[#0F766E]">
          SYSTEMS // TECHNICAL CASE STUDIES
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
          Engineering Projects &amp; Case Studies
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#475569]">
          Documented hardware prototypes, autonomous UAVs, embedded telemetry,
          and AI software systems—with transparent separation between implemented
          functionality and planned/conceptual scope.
        </p>
      </div>

      <div className="mt-10">
        <Suspense
          fallback={
            <div className="rounded border border-[#CBD5E1] bg-[#F8FAFC] p-8 font-mono-tech text-xs text-[#64748B]">
              LOADING // ENGINEERING CASE STUDIES...
            </div>
          }
        >
          <ProjectsGallery projects={projects} archiveRepos={archiveRepos} />
        </Suspense>
      </div>
    </div>
  );
}
