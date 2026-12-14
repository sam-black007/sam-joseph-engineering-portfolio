import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cpu, Download, FileText, Mail, Wrench } from "lucide-react";
import { profile as profileData } from "@/data/profile";
import { projects } from "@/data/projects";
import { experiences as experienceEntries } from "@/data/experience";
import { SectionHeader } from "@/components/SectionHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { HeroTypewriter } from "@/components/HeroTypewriter";
import { HardwareReelCard } from "@/components/HardwareReelCard";
import { CommandSearchTrigger } from "@/components/CommandSearchTrigger";
import { LabTelemetryStrip } from "@/components/LabTelemetryStrip";
import { FlagshipMetricsStrip } from "@/components/FlagshipMetricsStrip";
import { RoleFocusShowcase } from "@/components/RoleFocusShowcase";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { SpotlightCard } from "@/components/SpotlightCard";
import { InteractiveArchitectureShowcase } from "@/components/InteractiveArchitectureShowcase";
import { withBasePath } from "@/lib/assetPath";

const HARDWARE_REELS = [
  {
    src: "/videos/cargo-uav-demo.mp4",
    tag: "UAV // SKYLUME VISIONS",
    title: "Cargo-Transport Quadrotor Flight",
    href: "/projects/cargo-transport-uav",
  },
  {
    src: "/videos/intent-demo.mp4",
    tag: "ASSISTIVE ROBOTICS // ESP-NOW",
    title: "INTENT Gesture Wheelchair Test",
    href: "/projects/intent-assistive-wheelchair",
  },
  {
    src: "/videos/smart-dustbin-test.mp4",
    tag: "EMBEDDED + ML // ROBOHATCH",
    title: "Dry/Wet Waste Segregation Bench",
    href: "/projects/ai-ml-smart-dustbin",
  },
];

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div>
      {/* 1 // Editorial Hero + Dossier Card */}
      <section className="relative overflow-hidden border-b border-[#1E3A5F] bg-[#070B14] text-[#FFFFFF]">
        <Image
          src={withBasePath("/images/hero-bg.jpg")}
          alt=""
          fill
          priority
          sizes="100vw"
          className="pointer-events-none object-cover object-center opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070B14]/95 via-[#070B14]/82 to-[#070B14]/70"
        />
        <div
          aria-hidden="true"
          className="animate-blueprint-scan pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-[#0D9488]/12 to-transparent motion-reduce:hidden"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded border border-[#0D9488]/40 bg-[#0D9488]/15 px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[#5EEAD4]">
                    ROBOTICS · UAV · EMBEDDED · AI
                  </span>
                  <span className="inline-flex items-center rounded border border-[#334155] bg-[#0F172A]/80 px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[#CBD5E1]">
                    {profileData.educationPeriod}
                  </span>
                </div>

                <div className="space-y-3">
                  <h1 className="font-heading text-3xl font-bold tracking-tight text-[#FFFFFF] sm:text-4xl lg:text-5xl">
                    {profileData.name}
                  </h1>
                  <HeroTypewriter />
                  <p className="max-w-xl text-base leading-relaxed text-[#CBD5E1]">
                    {profileData.heroSummary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 rounded border border-[#0D9488] bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0D9488]"
                  >
                    <span>Explore Case Studies</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/cv"
                    className="inline-flex items-center gap-2 rounded border border-[#334155] bg-[#0B1F3A]/85 px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#F59E0B] hover:text-[#FDE68A]"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>View / Download CV</span>
                  </Link>
                </div>

                <div>
                  <CommandSearchTrigger />
                </div>
              </div>

              {/* Telemetry Quick-Read Bar */}
              <dl className="grid grid-cols-2 gap-3 border-t border-[#1E3A5F] pt-6 sm:grid-cols-3">
                <div className="rounded border border-[#1E3A5F] bg-[#081426]/85 p-3">
                  <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-[#94A3B8]">
                    ACADEMIC ({profileData.educationPeriod})
                  </dt>
                  <dd className="mt-1 font-heading text-sm font-semibold text-[#FFFFFF]">
                    Pursuing B.E. · CGPA {profileData.cgpa}
                  </dd>
                  <dd className="mt-0.5 font-mono-tech text-[11px] text-[#CBD5E1]">
                    Expected Graduation: {profileData.expectedGraduation}
                  </dd>
                </div>
                <div className="rounded border border-[#1E3A5F] bg-[#081426]/85 p-3">
                  <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-[#94A3B8]">
                    CASE STUDIES
                  </dt>
                  <dd className="mt-1 font-heading text-sm font-semibold text-[#FFFFFF]">
                    {projects.length} Systems
                  </dd>
                </div>
                <div className="col-span-2 rounded border border-[#1E3A5F] bg-[#081426]/85 p-3 sm:col-span-1">
                  <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-[#94A3B8]">
                    LOCATION
                  </dt>
                  <dd className="mt-1 font-heading text-sm font-semibold text-[#FFFFFF]">
                    {profileData.location}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex lg:col-span-6">
              {/* Prominent Engineer Dossier Feature Card */}
              <div className="flex h-full w-full flex-col justify-between rounded-lg border border-[#1E3A5F] bg-[#081426]/92 p-6 text-[#FFFFFF] shadow-2xl backdrop-blur-sm sm:p-8">
                <div className="flex flex-1 flex-col gap-6 sm:flex-row sm:items-stretch">
                  <div className="relative h-80 w-full shrink-0 overflow-hidden rounded-lg border-2 border-[#0D9488]/70 bg-[#000000] shadow-xl sm:h-auto sm:min-h-[320px] sm:w-60 lg:w-64">
                    <Image
                      src={withBasePath("/images/sam-joseph-profile.jpeg")}
                      alt="Sam Joseph — AI, Robotics & UAV Engineering Undergraduate"
                      fill
                      sizes="(max-width: 640px) 100vw, 260px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-center space-y-3.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#0D9488] animate-pulse motion-reduce:animate-none"
                        aria-hidden="true"
                      />
                      <span className="truncate font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#5EEAD4]">
                        OPEN TO 2026–2027 INTERNSHIPS
                      </span>
                    </div>
                    <h2 className="font-heading text-2xl font-bold tracking-tight text-[#FFFFFF] sm:text-3xl">
                      {profileData.name}
                    </h2>
                    <p className="font-mono-tech text-xs text-[#CBD5E1] sm:text-sm">
                      B.E. CSE (AI &amp; Robotics) · CGPA {profileData.cgpa} · Exp. 2028
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <span className="rounded border border-[#0D9488]/40 bg-[#0D9488]/15 px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[#5EEAD4]">
                        UAV &amp; Robotics
                      </span>
                      <span className="rounded border border-[#F59E0B]/40 bg-[#F59E0B]/15 px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[#FDE68A]">
                        4 Industry Internships
                      </span>
                      <span className="rounded border border-[#334155] bg-[#0F172A] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[#E2E8F0]">
                        SIH 2025 Finalist
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#1E3A5F] pt-5 sm:grid-cols-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center justify-center gap-2 rounded border border-[#0D9488] bg-[#0F766E] px-4 py-2.5 font-mono-tech text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0D9488]"
                  >
                    <span>Open Engineering Dossier</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={withBasePath("/cv/Sam-Joseph-Engineering-CV.pdf")}
                    download="Sam-Joseph-Engineering-CV.pdf"
                    className="inline-flex items-center justify-center gap-2 rounded border border-[#334155] bg-[#0B1F3A] px-4 py-2.5 font-mono-tech text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#F59E0B] hover:text-[#FDE68A]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download CV (PDF)</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 // Telemetry Strip + Role-Filter Showcase */}
      <LabTelemetryStrip />

      <section className="bg-lab-grid border-b border-[#E2E8F0] bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="01 // EXECUTION & ROLE LENS"
            title="Flagship Metrics & Track-Focused Capabilities"
            subtitle="Select an engineering track to inspect verified performance metrics, core stack, and matching flagship systems."
          />
          <FlagshipMetricsStrip />
          <RevealOnScroll delayMs={60}>
            <RoleFocusShowcase />
          </RevealOnScroll>
        </div>
      </section>

      {/* 3 // Selected Engineering Case Studies + Live Signal Architecture */}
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

          <RevealOnScroll delayMs={60}>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={120} className="mt-10">
            <InteractiveArchitectureShowcase />
          </RevealOnScroll>
        </div>
      </section>

      {/* 4 // Experience Rail + Manufacturing & Hardware Reel */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          {/* Experience Rail */}
          <div>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeader
                index="03 // INDUSTRY & HARDWARE VALIDATION"
                title="Engineering Experience & Hardware Reels"
                subtitle="Hands-on R&D, drone prototyping, assistive hardware, and bench-validated prototypes across four organizations."
              />
              <Link
                href="/experience"
                className="inline-flex shrink-0 items-center gap-1.5 font-mono-tech text-xs font-semibold text-[#0F766E] hover:text-[#115E59]"
              >
                <span>FULL TIMELINE</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <RevealOnScroll delayMs={60}>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {experienceEntries.map((entry, idx) => (
                  <SpotlightCard
                    key={entry.id}
                    className="rounded border border-[#CBD5E1] border-t-2 border-t-transparent bg-[#FFFFFF] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#0F766E] hover:border-t-[#0F766E] hover:shadow-md motion-reduce:transform-none motion-reduce:transition-none"
                  >
                    <Link
                      href={`/experience#${entry.id}`}
                      className="group flex h-full flex-col justify-between p-5"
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
                  </SpotlightCard>
                ))}
              </div>
            </RevealOnScroll>
          </div>

          {/* Hardware in Motion Reel */}
          <div className="border-t border-[#E2E8F0] pt-12">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#0F766E]">
                  HARDWARE IN MOTION // BENCH &amp; FLIGHT REELS
                </p>
                <h3 className="mt-1 font-heading text-2xl font-bold tracking-tight text-[#0B1F3A]">
                  Physical Prototypes Under Test
                </h3>
              </div>
              <Link
                href="/manufacturing"
                className="inline-flex shrink-0 items-center gap-1.5 font-mono-tech text-xs font-semibold text-[#0F766E] hover:underline"
              >
                <span>Manufacturing &amp; CAD Gallery</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {HARDWARE_REELS.map((reel) => (
                <HardwareReelCard
                  key={reel.src}
                  src={reel.src}
                  tag={reel.tag}
                  title={reel.title}
                  href={reel.href}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5 // Bottom CTA: Manufacturing & Prototyping + Engineering CV, Skills & Contact */}
      <section className="bg-[#FFFFFF] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll delayMs={60}>
            <div className="grid gap-6 md:grid-cols-2">
              <SpotlightCard className="rounded border border-[#CBD5E1] bg-[#0B1F3A] text-[#FFFFFF]">
                <div className="flex h-full flex-col justify-between p-7">
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#0D9488]">
                      <Wrench className="h-4 w-4" aria-hidden="true" />
                      <span>PHYSICAL REALIZATION</span>
                    </div>
                    <h2 className="font-heading text-2xl font-semibold text-[#FFFFFF]">
                      Manufacturing &amp; Prototyping
                    </h2>
                    <p className="text-sm leading-relaxed text-[#CBD5E1]">
                      From SolidWorks and Fusion 360 CAD to FDM 3D printing,
                      assisted CNC/VMC &amp; CO₂ laser exposure, mechatronic
                      assembly, and hardware validation.
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link
                      href="/manufacturing"
                      className="inline-flex items-center gap-2 rounded border border-[#0F766E] bg-[#0F766E] px-4 py-2 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#115E59]"
                    >
                      <span>Explore Manufacturing &amp; Gallery</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard className="rounded border border-[#CBD5E1] bg-[#F8FAFC]">
                <div className="flex h-full flex-col justify-between p-7">
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#0F766E]">
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      <span>ENGINEER DOSSIER // CREDENTIALS &amp; CONTACT</span>
                    </div>
                    <h2 className="font-heading text-2xl font-semibold text-[#0B1F3A]">
                      Engineering CV, Skills &amp; Contact
                    </h2>
                    <p className="text-sm leading-relaxed text-[#475569]">
                      Full curriculum vitae, 17-domain technical skills matrix
                      covering robotics, UAV systems, embedded firmware, and
                      direct contact for R&amp;D internships or collaborations.
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href="/cv"
                      className="inline-flex items-center gap-2 rounded border border-[#0B1F3A] bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#132D52]"
                    >
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      <span>View Engineering CV</span>
                    </Link>
                    <Link
                      href="/skills"
                      className="inline-flex items-center gap-2 rounded border border-[#CBD5E1] bg-[#FFFFFF] px-4 py-2 text-sm font-semibold text-[#0B1F3A] transition-colors hover:border-[#0F766E] hover:text-[#0F766E]"
                    >
                      <Cpu className="h-4 w-4" aria-hidden="true" />
                      <span>Skills Matrix</span>
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded border border-[#CBD5E1] bg-[#FFFFFF] px-4 py-2 text-sm font-semibold text-[#0B1F3A] transition-colors hover:border-[#0F766E] hover:text-[#0F766E]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Contact</span>
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
