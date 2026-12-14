import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  Cpu,
  FlaskConical,
  Layers,
  ShieldAlert,
  UserCheck,
  Users,
  Wrench,
} from "lucide-react";
import { projects } from "@/data/projects";
import { DomainBadge } from "@/components/DomainBadge";
import { ProjectArchitectureDiagram } from "@/components/ProjectArchitectureDiagram";
import { MediaLightboxViewer, type MediaLightboxItem } from "@/components/MediaLightboxViewer";
import { DynamicStlViewer } from "@/components/DynamicStlViewer";
import { CadFeaComparisonSlider } from "@/components/CadFeaComparisonSlider";
import { DossierIndex } from "@/components/DossierIndex";
import { GitHubRepoBadge } from "@/components/GitHubRepoBadge";
import { PrintDossierButton } from "@/components/PrintDossierButton";
import { SignalTraceInspector } from "@/components/SignalTraceInspector";
import { withBasePath } from "@/lib/assetPath";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

const STATUS_TONE_MAP = {
  verified: "teal",
  testing: "navy",
  caution: "caution",
} as const;

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);

  if (index === -1) {
    notFound();
  }

  const project = projects[index];
  const prevProject = index > 0 ? projects[index - 1] : null;
  const nextProject = index < projects.length - 1 ? projects[index + 1] : null;

  const galleryItems: MediaLightboxItem[] =
    project.media.gallery && project.media.gallery.length > 0
      ? project.media.gallery.map((item) => ({
          url: item.url,
          caption: item.caption,
          category: item.category ?? "Prototype",
        }))
      : project.media.primaryImage
        ? [
            {
              url: project.media.primaryImage,
              caption: `${project.title} — Primary System View`,
              category: "Prototype",
            },
          ]
        : [];

  const hasManufacturingSequence =
    Boolean(project.manufacturingSequence) &&
    (project.manufacturingSequence?.length ?? 0) > 0;

  const tocItems = [
    { id: "introduction", label: "A. Introduction & Overview" },
    ...(galleryItems.length > 0
      ? [{ id: "media-viewer", label: "B. Photographs & Media" }]
      : []),
    { id: "mechanical-cad", label: "C. Mechanical & 3D CAD" },
    { id: "electronics-embedded", label: "D. Electronics & Embedded" },
    { id: "architecture", label: "E. System Architecture" },
    ...(hasManufacturingSequence
      ? [{ id: "manufacturing-sequence", label: "F. Manufacturing Sequence" }]
      : []),
    { id: "testing-validation", label: "G. Testing & Limitations" },
    { id: "contribution", label: "H. Contribution & Team" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-2 font-mono-tech text-xs text-[#64748B]">
          <li>
            <Link href="/" className="hover:text-[#0F766E]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/projects" className="hover:text-[#0F766E]">
              Projects
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="font-medium text-[#0B1F3A]" aria-current="page">
            {project.slug}
          </li>
        </ol>
      </nav>

      {/* A. Project Introduction & Telemetry Bar */}
      <header className="border-b border-[#E2E8F0] pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <DomainBadge
            label={project.status}
            tone={STATUS_TONE_MAP[project.statusTone]}
          />
          <DomainBadge
            label={
              project.statusTone === "caution"
                ? "Platform Exposure / Concept"
                : /fea|cfd|sim|gazebo|urdf/i.test(project.status)
                  ? "CAD & Simulation"
                  : /prototype/i.test(project.status)
                    ? "Prototype Developed"
                    : "Hardware & Software Build"
            }
            tone="neutral"
          />
          <DomainBadge
            label={project.roleAndContribution.ownershipType}
            tone="neutral"
          />
          {project.categories.map((cat) => (
            <DomainBadge key={cat} label={cat} tone="neutral" />
          ))}
        </div>

        {project.organizationContext ? (
          <div className="mt-3 inline-flex items-center gap-1.5 rounded border border-[#0F766E]/30 bg-[#F0FDFA] px-3 py-1 font-mono-tech text-xs font-medium text-[#115E59]">
            <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>INTERNSHIP CONTEXT // {project.organizationContext}</span>
          </div>
        ) : null}

        <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-2 max-w-3xl text-lg text-[#475569]">
          {project.subtitle}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          {project.repoUrl ? (
            <>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded border border-[#0B1F3A] bg-[#0B1F3A] px-4 py-2 font-mono-tech text-xs font-semibold text-[#FFFFFF] hover:bg-[#132D52]"
              >
                <span>Source Repository</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <GitHubRepoBadge repoUrl={project.repoUrl} />
            </>
          ) : null}
          <PrintDossierButton />
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-[#0F766E] bg-[#F0FDFA] px-4 py-2 font-mono-tech text-xs font-semibold text-[#115E59] hover:bg-[#0F766E] hover:text-[#FFFFFF]"
            >
              <span>
                {project.liveUrl.includes("linkedin.com")
                  ? "View LinkedIn Post"
                  : "Live Deployment"}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : null}
        </div>

        {/* Telemetry Spec Bar */}
        {project.specs.length > 0 ? (
          <dl className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {project.specs.slice(0, 4).map((spec) => (
              <div
                key={spec.label}
                className="rounded border border-[#CBD5E1] bg-[#F8FAFC] p-4"
              >
                <dt className="font-mono-tech text-[10px] font-medium uppercase tracking-wider text-[#64748B]">
                  {spec.label}
                </dt>
                <dd className="mt-1 font-heading text-sm font-semibold text-[#0B1F3A]">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}

        {/* Visual Evidence Quick-Jump Strip */}
        {(galleryItems.length > 0 || project.stlModel) ? (
          <div className="mt-5 flex flex-wrap items-center gap-2.5 rounded border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#0F766E]">
              EVIDENCE //
            </span>
            {galleryItems.length > 0 ? (
              <a
                href="#media-viewer"
                className="inline-flex items-center gap-1.5 rounded border border-[#0B1F3A]/20 bg-[#FFFFFF] px-3 py-1 font-mono-tech text-xs font-medium text-[#0B1F3A] transition-colors hover:border-[#0F766E] hover:text-[#0F766E]"
              >
                <span>Inspect {galleryItems.length} Hardware &amp; Diagram Assets</span>
                <ArrowRight className="h-3 w-3" />
              </a>
            ) : null}
            {project.slug === "topo-x5-fpv-frame" ? (
              <CadFeaComparisonSlider
                beforeSrc="/images/projects/topo-x5-fpv-frame/01-cad-isometric.jpg"
                beforeLabel="FUSION 360 CAD (V3)"
                afterSrc="/images/projects/topo-x5-fpv-frame/03-fusion-fea-stress.jpg"
                afterLabel="FEA STRESS (150N CRASH vs 60N THRUST)"
              />
            ) : null}

            {project.stlModel ? (
              <a
                href="#mechanical-cad"
                className="inline-flex items-center gap-1.5 rounded border border-[#0F766E]/30 bg-[#F0FDFA] px-3 py-1 font-mono-tech text-xs font-medium text-[#115E59] transition-colors hover:bg-[#0F766E] hover:text-[#FFFFFF]"
              >
                <span>Launch Interactive 3D CAD (.STL)</span>
                <ArrowRight className="h-3 w-3" />
              </a>
            ) : null}
          </div>
        ) : null}

        {/* 3-Bullet Executive Hook */}
        <dl className="mt-6 grid gap-3 rounded border border-[#CBD5E1] bg-[#FFFFFF] p-4 sm:grid-cols-3">
          <div className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-3">
            <dt className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#0F766E]">
              01 // PROBLEM &amp; CONSTRAINTS
            </dt>
            <dd className="mt-1.5 text-xs leading-relaxed text-[#475569]">
              {project.problemStatement}
            </dd>
          </div>
          <div className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-3">
            <dt className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#0F766E]">
              02 // MY CONTRIBUTION
            </dt>
            <dd className="mt-1.5 text-xs leading-relaxed text-[#475569]">
              {project.roleAndContribution.individualContribution}
            </dd>
          </div>
          <div className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-3">
            <dt className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#0F766E]">
              03 // VERIFIED OUTCOME
            </dt>
            <dd className="mt-1.5 text-xs leading-relaxed text-[#475569]">
              {project.testingAndValidation?.observedResults?.[0] ??
                project.implementedFeatures[0] ??
                project.status}
            </dd>
          </div>
        </dl>
      </header>

      {/* Disclaimer Banner if present */}
      {project.disclaimer ? (
        <div
          role="note"
          className="mt-8 flex items-start gap-3 rounded border border-[#B45309]/40 bg-[#FFFBEB] p-4 text-sm text-[#92400E]"
        >
          <AlertTriangle
            className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]"
            aria-hidden="true"
          />
          <div>
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider">
              VERIFICATION &amp; SCOPE NOTICE
            </p>
            <p className="mt-1 leading-relaxed">{project.disclaimer}</p>
          </div>
        </div>
      ) : null}

      {/* Main Content + Sticky TOC */}
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <DossierIndex items={tocItems} />

        {/* Case Study Sections */}
        <div className="space-y-12 lg:col-span-9">
          {/* A. Project Introduction & Overview */}
          <section id="introduction" className="scroll-mt-24 space-y-5">
            <h2 className="font-heading text-2xl font-semibold text-[#0B1F3A]">
              A. Project Introduction &amp; Problem Statement
            </h2>
            <div className="rounded border border-[#CBD5E1] bg-[#FFFFFF] p-5">
              <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                OBJECTIVE &amp; SUMMARY
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#0F172A]">
                {project.summary}
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded border border-[#CBD5E1] bg-[#F8FAFC] p-5">
                <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                  PROBLEM STATEMENT
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  {project.problemStatement}
                </p>
              </div>
              <div className="rounded border border-[#CBD5E1] bg-[#FFFFFF] p-5">
                <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0B1F3A]">
                  INTENDED APPLICATION &amp; SYSTEM OVERVIEW
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  {project.systemOverview}
                </p>
              </div>
            </div>
          </section>

          {/* B. Actual Project Photographs & Interactive Media Viewer */}
          {(galleryItems.length > 0 ||
            project.media.primaryVideo ||
            (project.media.videos && project.media.videos.length > 0)) ? (
            <section id="media-viewer" className="scroll-mt-24 space-y-4">
              <h2 className="font-heading text-2xl font-semibold text-[#0B1F3A]">
                B. Project Photographs &amp; Interactive Media Viewer
              </h2>
              {project.media.videos && project.media.videos.length > 0 ? (
                <div
                  className={`grid gap-4 ${
                    project.media.videos.length > 1 ? "md:grid-cols-2" : ""
                  }`}
                >
                  {project.media.videos.map((vid) => (
                    <div
                      key={vid.url}
                      className="overflow-hidden rounded border border-[#CBD5E1] bg-[#081426]"
                    >
                      <div className="flex items-center justify-between border-b border-[#132D52] px-4 py-2">
                        <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#0D9488]">
                          {vid.label ?? "VIDEO // DEMONSTRATION"}
                        </span>
                        <span className="font-mono-tech text-[11px] text-[#94A3B8]">
                          {vid.url.toLowerCase().endsWith(".mov")
                            ? "MOV PLAYBACK"
                            : "MP4 PLAYBACK"}
                        </span>
                      </div>
                      <video
                        src={withBasePath(vid.url)}
                        poster={
                          project.media.primaryImage
                            ? withBasePath(project.media.primaryImage)
                            : undefined
                        }
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="pointer-events-none aspect-video w-full bg-[#081426] object-contain"
                      />
                      <p className="border-t border-[#132D52] bg-[#0B1F3A] px-4 py-2.5 text-xs text-[#CBD5E1]">
                        {vid.caption}
                      </p>
                    </div>
                  ))}
                </div>
              ) : project.media.primaryVideo ? (
                <div className="overflow-hidden rounded border border-[#CBD5E1] bg-[#081426]">
                  <div className="flex items-center justify-between border-b border-[#132D52] px-4 py-2">
                    <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#0D9488]">
                      VIDEO // HARDWARE DEMONSTRATION
                    </span>
                    <span className="font-mono-tech text-[11px] text-[#94A3B8]">
                      MP4 PLAYBACK
                    </span>
                  </div>
                  <video
                    src={withBasePath(project.media.primaryVideo)}
                    poster={
                      project.media.primaryImage
                        ? withBasePath(project.media.primaryImage)
                        : undefined
                    }
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="pointer-events-none aspect-video w-full bg-[#081426] object-contain"
                  />
                </div>
              ) : null}
              {galleryItems.length > 0 ? (
                <MediaLightboxViewer items={galleryItems} />
              ) : null}
            </section>
          ) : null}

          {/* C. Mechanical Engineering & Interactive 3D CAD */}
          <section id="mechanical-cad" className="scroll-mt-24 space-y-4">
            <h2 className="font-heading text-2xl font-semibold text-[#0B1F3A]">
              C. Mechanical Engineering &amp; Interactive 3D CAD
            </h2>
            <div className="rounded border border-[#CBD5E1] bg-[#FFFFFF] p-5">
              <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                <Wrench className="h-4 w-4" aria-hidden="true" />
                <span>Mechanical Design &amp; CAD Artifacts</span>
              </div>
              {project.mechanicalAndCad.length > 0 ? (
                <ul className="mt-3 space-y-2 text-sm text-[#475569]">
                  {project.mechanicalAndCad.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 font-mono-tech text-xs text-[#64748B]">
                  Pure software / algorithmic system — no custom mechanical CAD
                  hardware.
                </p>
              )}
            </div>

            {project.slug === "topo-x5-fpv-frame" ? (
              <CadFeaComparisonSlider
                beforeSrc="/images/projects/topo-x5-fpv-frame/01-cad-isometric.jpg"
                beforeLabel="FUSION 360 CAD (V3)"
                afterSrc="/images/projects/topo-x5-fpv-frame/03-fusion-fea-stress.jpg"
                afterLabel="FEA STRESS (150N CRASH vs 60N THRUST)"
              />
            ) : null}

            {project.stlModel ? (
              <div className="space-y-3">
                <DynamicStlViewer
                  url={project.stlModel.url}
                  label={project.stlModel.label}
                  repoPath={project.stlModel.repoPath}
                  parts={project.stlModel.parts}
                />
                {project.slug === "prometheus-arm" ? (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5 text-xs text-[#475569]">
                    <span className="font-mono-tech">
                      Open-source URDF &amp; Xacro bundle: 7 collision STL links (`base_link` → `W3Eff_Link`)
                    </span>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={withBasePath("/models/prometheus/gazebo_owr_gripper.urdf")}
                        download="prometheus_owr_arm.urdf"
                        className="font-mono-tech font-semibold text-[#0F766E] hover:underline"
                      >
                        Download .URDF
                      </a>
                      <a
                        href={withBasePath("/models/prometheus/owr.urdf.xacro")}
                        download="owr.urdf.xacro"
                        className="font-mono-tech font-semibold text-[#0F766E] hover:underline"
                      >
                        Download .XACRO
                      </a>
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}
          </section>

          {/* D. Electronics & Embedded Systems */}
          <section id="electronics-embedded" className="scroll-mt-24 space-y-4">
            <h2 className="font-heading text-2xl font-semibold text-[#0B1F3A]">
              D. Electronics &amp; Embedded Systems
            </h2>
            <div className="rounded border border-[#CBD5E1] bg-[#FFFFFF] p-5">
              <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0B1F3A]">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                <span>
                  Hardware, Sensors, Actuators, Drivers, Power &amp; Comms
                </span>
              </div>
              {project.hardwareAndElectronics.length > 0 ? (
                <ul className="mt-3 grid gap-2.5 text-sm text-[#475569] sm:grid-cols-2">
                  {project.hardwareAndElectronics.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 rounded border border-[#E2E8F0] bg-[#F8FAFC] p-3"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B1F3A]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 font-mono-tech text-xs text-[#64748B]">
                  Software / web / ML execution environment without custom
                  embedded hardware.
                </p>
              )}
            </div>

            <SignalTraceInspector slug={project.slug} />
          </section>

          {/* E. System Architecture & Software/AI Stack */}
          <section id="architecture" className="scroll-mt-24 space-y-5">
            <h2 className="font-heading text-2xl font-semibold text-[#0B1F3A]">
              E. System Architecture &amp; Software / AI Stack
            </h2>
            <ProjectArchitectureDiagram
              title={`${project.title} — Layered Stack`}
              nodes={project.architectureNodes}
              diagramNote={project.media.diagramNote}
            />
            <div className="rounded border border-[#CBD5E1] bg-[#F8FAFC] p-5">
              <p className="mb-3 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                EMBEDDED FIRMWARE, SOFTWARE &amp; AI/ML STACK
              </p>
              <ul className="grid gap-2.5 text-sm text-[#0F172A] sm:grid-cols-2">
                {project.softwareAndAi.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 rounded border border-[#E2E8F0] bg-[#FFFFFF] p-3"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* F. Manufacturing & Assembly Sequence */}
          {hasManufacturingSequence && project.manufacturingSequence ? (
            <section
              id="manufacturing-sequence"
              className="scroll-mt-24 space-y-4"
            >
              <h2 className="font-heading text-2xl font-semibold text-[#0B1F3A]">
                F. Manufacturing &amp; Assembly Sequence
              </h2>
              <div className="rounded border border-[#CBD5E1] bg-[#0B1F3A] p-5 text-[#FFFFFF]">
                <div className="flex items-center gap-2 font-mono-tech text-xs text-[#0D9488]">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  <span>
                    REALIZATION PIPELINE // CAD → FABRICATION → PREP → ASSEMBLY
                    → INTEGRATION → TESTING
                  </span>
                </div>
                <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {project.manufacturingSequence.map((step, idx) => (
                    <li
                      key={`${step.stage}-${idx}`}
                      className="rounded border border-[#132D52] bg-[#081426] p-4"
                    >
                      <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#0D9488]">
                        STEP {String(idx + 1).padStart(2, "0")} {"//"} {step.stage}
                      </span>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#E2E8F0]">
                        {step.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          ) : null}

          {/* G. Testing, Validation & Limitations */}
          <section id="testing-validation" className="scroll-mt-24 space-y-5">
            <h2 className="font-heading text-2xl font-semibold text-[#0B1F3A]">
              G. Testing, Validation &amp; Limitations
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded border border-[#0F766E]/30 bg-[#F0FDFA] p-5">
                <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#115E59]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Implemented &amp; Verified</span>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-[#0F172A]">
                  {project.implementedFeatures.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded border border-[#CBD5E1] bg-[#F8FAFC] p-5">
                <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#475569]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>Planned / Future Roadmap</span>
                </div>
                {project.plannedOrConceptual.length > 0 ? (
                  <ul className="mt-3 space-y-2 text-sm text-[#475569]">
                    {project.plannedOrConceptual.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#64748B]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 font-mono-tech text-xs text-[#64748B]">
                    No additional planned items listed beyond current scope.
                  </p>
                )}
              </div>
            </div>

            {project.testingAndValidation ? (
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded border border-[#CBD5E1] bg-[#FFFFFF] p-4">
                  <div className="flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#0F766E]">
                    <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Observed Results</span>
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#475569]">
                    {project.testingAndValidation.observedResults.map((res) => (
                      <li key={res} className="flex items-start gap-1.5">
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#0F766E]"
                          aria-hidden="true"
                        />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded border border-[#CBD5E1] bg-[#FFFFFF] p-4">
                  <div className="flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#0B1F3A]">
                    <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Engineering Challenges</span>
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#475569]">
                    {project.testingAndValidation.challenges.map(
                      (challenge) => (
                        <li
                          key={challenge}
                          className="flex items-start gap-1.5"
                        >
                          <span
                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#0B1F3A]"
                            aria-hidden="true"
                          />
                          <span>{challenge}</span>
                        </li>
                      ),
                    )}
                  </ul>
                </div>

                <div className="rounded border border-[#B45309]/30 bg-[#FFFBEB] p-4">
                  <div className="flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#92400E]">
                    <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Known Limitations</span>
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#92400E]">
                    {project.testingAndValidation.limitations.map((limit) => (
                      <li key={limit} className="flex items-start gap-1.5">
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#B45309]"
                          aria-hidden="true"
                        />
                        <span>{limit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}

            {/* Design Trade-Offs & Failure Modes */}
            {project.engineeringTradeoffs && project.engineeringTradeoffs.length > 0 ? (
              <div className="space-y-3 rounded border border-[#CBD5E1] bg-[#FFFFFF] p-5">
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                  FAILURE ANALYSIS, DEBUGGING &amp; ENGINEERING TRADE-OFFS
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                  {project.engineeringTradeoffs.map((item) => (
                    <div
                      key={item.challenge}
                      className="space-y-1.5 rounded border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs"
                    >
                      <h3 className="font-heading text-sm font-semibold text-[#0B1F3A]">
                        {item.challenge}
                      </h3>
                      <p className="text-[#475569]">
                        <strong className="text-[#0F172A]">Root Cause:</strong>{" "}
                        {item.rootCause}
                      </p>
                      <p className="text-[#0F172A]">
                        <strong className="text-[#0F766E]">Resolution:</strong>{" "}
                        {item.resolution}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Power & Subsystem BOM Table */}
            {project.powerAndBom && project.powerAndBom.length > 0 ? (
              <div className="overflow-hidden rounded border border-[#CBD5E1] bg-[#FFFFFF]">
                <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3">
                  <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0B1F3A]">
                    SUBSYSTEM BOM &amp; POWER / INTERFACE BUDGET
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E2E8F0] bg-[#FFFFFF] font-mono-tech text-[11px] uppercase text-[#64748B]">
                        <th scope="col" className="px-4 py-2.5">Subsystem</th>
                        <th scope="col" className="px-4 py-2.5">Component</th>
                        <th scope="col" className="px-4 py-2.5">Rail / Spec</th>
                        <th scope="col" className="px-4 py-2.5">Engineering Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {project.powerAndBom.map((row) => (
                        <tr key={`${row.subsystem}-${row.component}`}>
                          <td className="px-4 py-2.5 font-mono-tech font-semibold text-[#0F766E]">
                            {row.subsystem}
                          </td>
                          <td className="px-4 py-2.5 font-medium text-[#0B1F3A]">
                            {row.component}
                          </td>
                          <td className="px-4 py-2.5 font-mono-tech text-[#0F172A]">
                            {row.railOrSpec}
                          </td>
                          <td className="px-4 py-2.5 text-[#475569]">
                            {row.notes}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : null}
          </section>

          {/* H. Individual Contribution vs. Team Attribution */}
          <section id="contribution" className="scroll-mt-24 space-y-4">
            <h2 className="font-heading text-2xl font-semibold text-[#0B1F3A]">
              H. Individual Contribution vs. Team Attribution
            </h2>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded border border-[#0F766E]/30 bg-[#F0FDFA] p-5">
                <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#115E59]">
                  <UserCheck className="h-4 w-4" aria-hidden="true" />
                  <span>
                    Individual Contribution //{" "}
                    {project.roleAndContribution.ownershipType}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#0F172A]">
                  {project.roleAndContribution.individualContribution}
                </p>
              </div>

              <div className="rounded border border-[#CBD5E1] bg-[#FFFFFF] p-5">
                <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0B1F3A]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  <span>Team &amp; Organization Attribution</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  {project.roleAndContribution.teamOrAttribution
                    ? project.roleAndContribution.teamOrAttribution
                    : project.roleAndContribution.ownershipType === "Individual"
                      ? "Sole author and hardware/software integrator for all documented modules in this project."
                      : "Joint engineering execution; individual scope explicitly documented on the left."}
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Prev / Next Navigation */}
      <nav
        aria-label="Case study pagination"
        className="mt-16 grid gap-4 border-t border-[#E2E8F0] pt-8 sm:grid-cols-2"
      >
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group flex items-center gap-3 rounded border border-[#CBD5E1] bg-[#FFFFFF] p-4 transition-colors hover:border-[#0F766E]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-[#0F766E]" />
            <div className="min-w-0">
              <p className="font-mono-tech text-[10px] uppercase text-[#64748B]">
                Previous Case Study
              </p>
              <p className="truncate font-heading text-sm font-semibold text-[#0B1F3A] group-hover:text-[#0F766E]">
                {prevProject.title}
              </p>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextProject ? (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex items-center justify-end gap-3 rounded border border-[#CBD5E1] bg-[#FFFFFF] p-4 text-right transition-colors hover:border-[#0F766E]"
          >
            <div className="min-w-0">
              <p className="font-mono-tech text-[10px] uppercase text-[#64748B]">
                Next Case Study
              </p>
              <p className="truncate font-heading text-sm font-semibold text-[#0B1F3A] group-hover:text-[#0F766E]">
                {nextProject.title}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#0F766E]" />
          </Link>
        ) : null}
      </nav>
    </div>
  );
}
