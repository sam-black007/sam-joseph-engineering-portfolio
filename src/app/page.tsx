import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cpu, Download, FileText, Wrench } from "lucide-react";
import { profile as profileData } from "@/data/profile";
import { projects } from "@/data/projects";
import { experiences as experienceEntries } from "@/data/experience";
import { SectionHeader } from "@/components/SectionHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { DomainBadge } from "@/components/DomainBadge";
import { HeroTypewriter } from "@/components/HeroTypewriter";
import { HardwareReelCard } from "@/components/HardwareReelCard";
import { CommandSearchTrigger } from "@/components/CommandSearchTrigger";
import { LabTelemetryStrip } from "@/components/LabTelemetryStrip";
import { FlagshipMetricsStrip } from "@/components/FlagshipMetricsStrip";
import { EngineeringWorkflowPipeline } from "@/components/EngineeringWorkflowPipeline";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { SpotlightCard } from "@/components/SpotlightCard";
import { InteractiveTechRadar } from "@/components/InteractiveTechRadar";
import { InteractiveArchitectureShowcase } from "@/components/InteractiveArchitectureShowcase";
import { withBasePath } from "@/lib/assetPath";

const DOMAIN_CATEGORY_MAP: Record<string, string> = {
  "01 / AI & ML": "AI/ML",
  "02 / ROBOTICS": "Robotics",
  "03 / UAV & AERO": "UAV Engineering",
  "04 / EMBEDDED": "Embedded Systems",
  "05 / CAD & DFM": "Mechanical Design",
};

const MANUFACTURING_ROBOTICS_GALLERY = [
  {
    src: "/images/projects/rex-quadruped-robot/walking.gif",
    tag: "ROBOTICS // 3D PRINTING",
    title: "REX 12-DOF Quadruped Locomotion",
    href: "/projects/rex-quadruped-robot",
  },
  {
    src: "/images/linkedin/arator_v1_side.jpg",
    tag: "MECHATRONICS // FIELD ROVER",
    title: "ARATOR 6WD & 4-DOF Planting Arm",
    href: "/projects/arator-rover",
  },
  {
    src: "/images/linkedin/uav_800kmh_cad.jpg",
    tag: "CAD / CFD / FEA",
    title: "920 mm High-Speed UAV Airframe",
    href: "/manufacturing",
  },
  {
    src: "/images/linkedin/ros2_gazebo_lidar.jpg",
    tag: "ROS 2 // GAZEBO LIDAR",
    title: "Mobile Robot Teleop & LiDAR Scan",
    href: "/manufacturing",
  },
];

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div>
      {/* Hero Section */}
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
            <div className="space-y-6 lg:col-span-6">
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
                  href="/manufacturing"
                  className="inline-flex items-center gap-2 rounded border border-[#F59E0B]/60 bg-[#F59E0B]/15 px-5 py-2.5 text-sm font-semibold text-[#FDE68A] transition-colors hover:bg-[#F59E0B]/25"
                >
                  <Wrench className="h-4 w-4" aria-hidden="true" />
                  <span>Manufacturing &amp; CAD</span>
                </Link>
                <Link
                  href="/experience"
                  className="inline-flex items-center gap-2 rounded border border-[#334155] bg-[#0B1F3A]/85 px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#0D9488] hover:text-[#FFFFFF]"
                >
                  <span>Industry Experience</span>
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
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#0D9488] animate-pulse motion-reduce:animate-none"
                        aria-hidden="true"
                      />
                      <span className="truncate font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#5EEAD4]">
                        ENGINEER // CHENNAI, IN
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

      <LabTelemetryStrip />

      {/* 01 // Engineering Domains */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="01 // CORE CAPABILITIES"
            title="Six-Domain Engineering Matrix"
            subtitle="Integrated execution across mechanical CAD, physical fabrication, embedded avionics, and applied AI."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {profileData.engineeringDomains.map((domain) => {
              const mappedCategory = DOMAIN_CATEGORY_MAP[domain.code];
              const domainHref = mappedCategory
                ? `/projects?category=${encodeURIComponent(mappedCategory)}`
                : "/projects";

              return (
                <SpotlightCard
                  key={domain.code}
                  className="rounded border border-[#CBD5E1] border-t-2 border-t-transparent bg-[#FFFFFF] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#0F766E] hover:border-t-[#0F766E] hover:shadow-md motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <Link
                    href={domainHref}
                    className="group flex h-full flex-col justify-between p-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono-tech text-xs font-semibold text-[#0F766E]">
                          {domain.code}
                        </span>
                        <Cpu className="h-4 w-4 text-[#64748B] transition-colors group-hover:text-[#0F766E]" aria-hidden="true" />
                      </div>
                      <h3 className="font-heading text-lg font-semibold text-[#0B1F3A] group-hover:text-[#0F766E]">
                        {domain.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#475569]">
                        {domain.summary}
                      </p>
                    </div>

                    <div className="mt-4 space-y-3 border-t border-[#E2E8F0] pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {domain.capabilities.map((cap) => (
                          <span
                            key={cap}
                            className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono-tech text-[11px] text-[#0F172A]"
                          >
                            {cap}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between font-mono-tech text-[11px] font-medium text-[#0F766E]">
                        <span>Filter {mappedCategory ?? "All"} Systems</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none" />
                      </div>
                    </div>
                  </Link>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 01.5 // Flagship Metrics & Execution Pipeline */}
      <section className="bg-lab-grid border-b border-[#E2E8F0] bg-[#FFFFFF] py-16">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="EXECUTION // HARDWARE-TO-AI PIPELINE"
            title="From Parametric CAD to Field-Validated Autonomy"
            subtitle="Interactive breakdown of how mechanical design, fabrication, embedded control, and edge-AI converge across every build."
          />
          <FlagshipMetricsStrip />
          <RevealOnScroll delayMs={80}>
            <EngineeringWorkflowPipeline />
          </RevealOnScroll>
          <RevealOnScroll delayMs={140}>
            <InteractiveTechRadar />
          </RevealOnScroll>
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
      </section>

      {/* 04 // Manufacturing & Robotics Skills Showcase */}
      <section className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHeader
              index="04 // HANDS-ON FABRICATION & ROBOTICS"
              title="Manufacturing & Robotics Capabilities"
              subtitle="End-to-end physical realization from parametric CAD and additive manufacturing to multi-DOF robotic integration and simulation."
            />
            <Link
              href="/manufacturing"
              className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[#0F766E] hover:underline"
            >
              <span>Full Manufacturing Gallery</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Manufacturing & CAD Card */}
            <div className="rounded border border-[#CBD5E1] bg-[#F8FAFC] p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                  CAD &amp; MANUFACTURING
                </span>
                <DomainBadge label="Hands-On + Shop-Floor Exposure" tone="teal" />
              </div>
              <h3 className="mt-2 font-heading text-lg font-semibold text-[#0B1F3A]">
                Mechanical Design, 3D Printing &amp; Machining
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#475569]">
                <li className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-[#0B1F3A]">Personally Operated:</strong>{" "}
                    SolidWorks &amp; Fusion 360 parametric CAD, FDM 3D printing (STL prep &amp; tolerance tuning), mechatronic assembly, and component fit checks.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-[#0B1F3A]">Assisted / Observed Exposure:</strong>{" "}
                    CNC milling, CNC routing, VMC machining, CO₂ laser cutting, and 3D scanning at Skylume Visions.
                  </span>
                </li>
              </ul>
            </div>

            {/* Robotics & Embedded Control Card */}
            <div className="rounded border border-[#CBD5E1] bg-[#F8FAFC] p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                  ROBOTICS &amp; CONTROL
                </span>
                <DomainBadge label="Hardware + Simulation" tone="navy" />
              </div>
              <h3 className="mt-2 font-heading text-lg font-semibold text-[#0B1F3A]">
                Kinematics, Embedded Actuation &amp; Simulation
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#475569]">
                <li className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-[#0B1F3A]">Robotics Middleware &amp; Sim:</strong>{" "}
                    ROS 1 Noetic, ROS 2 Humble/Jazzy, MoveIt! 1.1 (IKFast, OMPL, Pilz), Gazebo 11, OctoMap, and PyBullet physics simulation.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-[#0B1F3A]">Physical Platforms:</strong>{" "}
                    12-DOF quadruped locomotion (REX), 6WD skid-steer &amp; 4-DOF arm (ARATOR), dual-ESP32 ESP-NOW wheelchair (INTENT), and 6-DOF arm architecture (PROMETHEUS).
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* 4-Card Visual Proof Strip */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MANUFACTURING_ROBOTICS_GALLERY.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group overflow-hidden rounded border border-[#CBD5E1] bg-[#FFFFFF] transition-colors hover:border-[#0F766E]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#081426]">
                  <Image
                    src={withBasePath(item.src)}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transform-none"
                  />
                </div>
                <div className="p-3.5">
                  <p className="font-mono-tech text-[10px] font-medium uppercase tracking-wider text-[#0F766E]">
                    {item.tag}
                  </p>
                  <p className="mt-1 font-heading text-sm font-semibold text-[#0B1F3A] group-hover:text-[#0F766E]">
                    {item.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 04.5 // Hardware in Motion — Bench & Field Reels */}
      <section className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="HARDWARE IN MOTION // BENCH & FLIGHT REELS"
            title="Physical Prototypes Under Test"
            subtitle="Direct hardware validation clips from UAV flight sessions, gesture-controlled wheelchair safety runs, and embedded ML segregation tests."
          />

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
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
            ].map((reel) => (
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
      </section>

      {/* 05 // Manufacturing & Research CTA */}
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
                      Manufacturing &amp; Prototyping Pipeline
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
                      <span>ENGINEER DOSSIER // CREDENTIALS &amp; STACK</span>
                    </div>
                    <h2 className="font-heading text-2xl font-semibold text-[#0B1F3A]">
                      Engineering CV &amp; Verified Skills
                    </h2>
                    <p className="text-sm leading-relaxed text-[#475569]">
                      Full curriculum vitae, academic credentials, and a
                      10-domain technical skills matrix covering robotics, UAV
                      systems, embedded firmware, CAD/FEA, and edge AI.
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
                      <span>Explore Skills Matrix</span>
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
