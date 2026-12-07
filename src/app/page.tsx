import Link from "next/link";
import { ArrowRight, Cpu, Layers, Microscope, Wrench } from "lucide-react";
import { profile as profileData } from "@/data/profile";
import { projects } from "@/data/projects";
import { experiences as experienceEntries } from "@/data/experience";
import { HeroSchematic } from "@/components/HeroSchematic";
import { SectionHeader } from "@/components/SectionHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { DomainBadge } from "@/components/DomainBadge";

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-lab-grid border-b border-[#E2E8F0] bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <DomainBadge label="ROBOTICS · UAV · EMBEDDED · AI" tone="teal" />
                <DomainBadge label={profileData.educationPeriod} tone="neutral" />
              </div>

              <div className="space-y-3">
                <h1 className="font-heading text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl lg:text-5xl">
                  {profileData.name}
                </h1>
                <p className="font-heading text-lg font-medium text-[#0F766E] sm:text-xl">
                  {profileData.headline}
                </p>
                <p className="max-w-xl text-base leading-relaxed text-[#475569]">
                  {profileData.heroSummary}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded border border-[#0B1F3A] bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#132D52]"
                >
                  <span>Explore Case Studies</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/experience"
                  className="inline-flex items-center gap-2 rounded border border-[#CBD5E1] bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:border-[#0F766E] hover:text-[#0F766E]"
                >
                  <span>Industry Experience</span>
                </Link>
              </div>

              {/* Telemetry Quick-Read Bar */}
              <dl className="grid grid-cols-2 gap-3 border-t border-[#E2E8F0] pt-6 sm:grid-cols-3">
                <div className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                  <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-[#64748B]">
                    ACADEMIC ({profileData.educationPeriod})
                  </dt>
                  <dd className="mt-1 font-heading text-sm font-semibold text-[#0B1F3A]">
                    Pursuing B.E. · CGPA {profileData.cgpa}
                  </dd>
                  <dd className="mt-0.5 font-mono-tech text-[11px] text-[#475569]">
                    Expected Graduation: {profileData.expectedGraduation}
                  </dd>
                </div>
                <div className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                  <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-[#64748B]">
                    CASE STUDIES
                  </dt>
                  <dd className="mt-1 font-heading text-sm font-semibold text-[#0B1F3A]">
                    {projects.length} Systems
                  </dd>
                </div>
                <div className="col-span-2 rounded border border-[#E2E8F0] bg-[#F8FAFC] p-3 sm:col-span-1">
                  <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-[#64748B]">
                    LOCATION
                  </dt>
                  <dd className="mt-1 font-heading text-sm font-semibold text-[#0B1F3A]">
                    {profileData.location}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6">
              <HeroSchematic />
            </div>
          </div>
        </div>
      </section>

      {/* 01 // Engineering Domains */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="01 // CORE CAPABILITIES"
            title="Six-Domain Engineering Matrix"
            subtitle="Integrated execution across mechanical CAD, physical fabrication, embedded avionics, and applied AI."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {profileData.engineeringDomains.map((domain) => (
              <div
                key={domain.code}
                className="flex flex-col justify-between rounded border border-[#CBD5E1] bg-[#FFFFFF] p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs font-semibold text-[#0F766E]">
                      {domain.code}
                    </span>
                    <Cpu className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-[#0B1F3A]">
                    {domain.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#475569]">
                    {domain.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#E2E8F0] pt-4">
                  {domain.capabilities.map((cap) => (
                    <span
                      key={cap}
                      className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono-tech text-[11px] text-[#0F172A]"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 02 // Featured Projects */}
      <section className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              index="02 // FEATURED SYSTEMS"
              title="Selected Engineering Case Studies"
              subtitle="Documented hardware prototypes, UAV platforms, embedded telemetry, and AI software systems."
            />
            <Link
              href="/projects"
              className="inline-flex shrink-0 items-center gap-1.5 font-mono-tech text-xs font-semibold text-[#0F766E] hover:text-[#115E59]"
            >
              <span>ALL CASE STUDIES ({projects.length})</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 03 // Experience Summary Rail */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              index="03 // INDUSTRY & LAB EXPOSURE"
              title="Engineering Experience"
              subtitle="Hands-on R&D, drone prototyping, assistive hardware, and manufacturing exposure across four organizations."
            />
            <Link
              href="/experience"
              className="inline-flex shrink-0 items-center gap-1.5 font-mono-tech text-xs font-semibold text-[#0F766E] hover:text-[#115E59]"
            >
              <span>FULL TIMELINE</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {experienceEntries.map((entry, idx) => (
              <Link
                key={entry.id}
                href={`/experience#${entry.id}`}
                className="group flex flex-col justify-between rounded border border-[#CBD5E1] bg-[#FFFFFF] p-5 transition-colors hover:border-[#0F766E]"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#0F766E]">
                    <span>EXP // 0{idx + 1}</span>
                    <span className="text-[#64748B]">{entry.period}</span>
                  </div>
                  <h3 className="font-heading text-base font-semibold text-[#0B1F3A] group-hover:text-[#0F766E]">
                    {entry.organization}
                  </h3>
                  <p className="text-xs font-medium text-[#475569]">
                    {entry.roles.map((r) => r.title).join(" · ")}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] pt-3 font-mono-tech text-[11px] text-[#64748B]">
                  <span>
                    {entry.projects.length}{" "}
                    {entry.projects.length === 1 ? "Project" : "Projects"}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#0F766E]" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 04 // Manufacturing & Research CTA */}
      <section className="bg-[#FFFFFF] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded border border-[#CBD5E1] bg-[#0B1F3A] p-7 text-[#FFFFFF]">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#0D9488]">
                  <Wrench className="h-4 w-4" aria-hidden="true" />
                  <span>PHYSICAL REALIZATION</span>
                </div>
                <h2 className="font-heading text-2xl font-semibold text-[#FFFFFF]">
                  Manufacturing &amp; Prototyping Pipeline
                </h2>
                <p className="text-sm leading-relaxed text-[#CBD5E1]">
                  From SolidWorks CAD and tolerance checks to FDM/SLA 3D
                  printing, CNC exposure, carbon-fiber composite fabrication,
                  and hardware bench validation.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/manufacturing"
                  className="inline-flex items-center gap-2 rounded border border-[#0F766E] bg-[#0F766E] px-4 py-2 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#115E59]"
                >
                  <span>Inspect 6-Stage Pipeline</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded border border-[#CBD5E1] bg-[#F8FAFC] p-7">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#0F766E]">
                  <Microscope className="h-4 w-4" aria-hidden="true" />
                  <span>FUTURE RESEARCH DIRECTIONS</span>
                </div>
                <h2 className="font-heading text-2xl font-semibold text-[#0B1F3A]">
                  Research Proposals &amp; Lab Collaboration
                </h2>
                <p className="text-sm leading-relaxed text-[#475569]">
                  Five structured research dossiers spanning embodied robotics,
                  agricultural UAVs, adaptive EMG prosthetics, and edge-AI
                  autonomy—prepared for faculty and R&amp;D lab collaboration.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/research"
                  className="inline-flex items-center gap-2 rounded border border-[#0B1F3A] bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#132D52]"
                >
                  <Layers className="h-4 w-4" />
                  <span>View Research Dossiers</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded border border-[#CBD5E1] bg-[#FFFFFF] px-4 py-2 text-sm font-semibold text-[#0B1F3A] transition-colors hover:border-[#0F766E] hover:text-[#0F766E]"
                >
                  <span>Collaborate</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
