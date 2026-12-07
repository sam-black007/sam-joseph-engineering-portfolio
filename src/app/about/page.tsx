import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GraduationCap, MapPin } from "lucide-react";
import { profile as profileData } from "@/data/profile";
import { SectionHeader } from "@/components/SectionHeader";
import { DomainBadge } from "@/components/DomainBadge";
import { withBasePath } from "@/lib/assetPath";
import { PrintDossierButton } from "@/components/PrintDossierButton";

export const metadata: Metadata = {
  title: "About",
  description: `Academic background, engineering philosophy, and hardware-software integration approach of ${profileData.name}.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <div className="border-b border-[#E2E8F0] pb-10">
        <p className="font-mono-tech text-xs font-medium uppercase tracking-widest text-[#0F766E]">
          DOSSIER // PROFILE &amp; METHODOLOGY
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
          About {profileData.name}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#475569]">
          {profileData.tagline}
        </p>
        <div className="mt-4">
          <PrintDossierButton label="Print / Save Profile (PDF)" />
        </div>
      </div>

      {/* Academic & Profile Snapshot */}
      <section className="mt-10 grid gap-6 lg:grid-cols-12">
        <div className="rounded border border-[#CBD5E1] bg-[#0B1F3A] p-6 text-[#FFFFFF] lg:col-span-5">
          <div className="flex items-center justify-between border-b border-[#132D52] pb-3">
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[#0D9488]">
              ACADEMIC RECORD
            </span>
            <GraduationCap className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
          </div>

          <dl className="mt-5 space-y-4 text-sm">
            <div>
              <dt className="font-mono-tech text-[11px] uppercase text-[#64748B]">
                Degree Program
              </dt>
              <dd className="mt-0.5 font-heading text-base font-semibold text-[#FFFFFF]">
                {profileData.degree}
              </dd>
            </div>
            <div>
              <dt className="font-mono-tech text-[11px] uppercase text-[#64748B]">
                Institution
              </dt>
              <dd className="mt-0.5 text-[#CBD5E1]">
                {profileData.institution}
              </dd>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <dt className="font-mono-tech text-[11px] uppercase text-[#64748B]">
                  Cohort / Period
                </dt>
                <dd className="mt-0.5 font-mono-tech text-sm text-[#F0FDFA]">
                  {profileData.educationPeriod}
                </dd>
              </div>
              <div>
                <dt className="font-mono-tech text-[11px] uppercase text-[#64748B]">
                  Cumulative GPA
                </dt>
                <dd className="mt-0.5 font-mono-tech text-sm font-semibold text-[#0D9488]">
                  {profileData.cgpa}
                </dd>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <dt className="font-mono-tech text-[11px] uppercase text-[#64748B]">
                  Status
                </dt>
                <dd className="mt-0.5 text-xs text-[#CBD5E1]">
                  {profileData.academicStatus}
                </dd>
              </div>
              <div>
                <dt className="font-mono-tech text-[11px] uppercase text-[#64748B]">
                  Expected Graduation
                </dt>
                <dd className="mt-0.5 font-mono-tech text-xs text-[#CBD5E1]">
                  {profileData.expectedGraduation}
                </dd>
              </div>
            </div>
            <div className="border-t border-[#132D52] pt-3">
              <dt className="sr-only">Location</dt>
              <dd className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#CBD5E1]">
                <MapPin className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                <span>{profileData.location}</span>
              </dd>
            </div>
          </dl>
        </div>

        <div className="space-y-6 lg:col-span-7">
          <div className="grid gap-6 sm:grid-cols-12">
            <div className="overflow-hidden rounded border border-[#132D52] bg-[#081426] sm:col-span-5">
              <div className="border-b border-[#132D52] px-3 py-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#0D9488]">
                LAB // HARDWARE &amp; PROTOTYPING
              </div>
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#000000]">
                <Image
                  src={withBasePath("/images/about-hardware-lab.jpg")}
                  alt="Sam Joseph hands-on hardware prototyping and workshop lab"
                  fill
                  sizes="(max-width: 640px) 100vw, 320px"
                  className="object-cover object-top"
                />
              </div>
            </div>
            <div className="flex flex-col justify-between rounded border border-[#CBD5E1] bg-[#FFFFFF] p-6 sm:col-span-7">
              <div>
                <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#0F766E]">
                  EDUCATION // 2024–2028
                </p>
                <h2 className="mt-1 font-heading text-xl font-semibold text-[#0B1F3A]">
                  Academic Background
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  {profileData.aboutNarrative.academicBackground}
                </p>
              </div>

              <div className="mt-5 space-y-3 border-t border-[#E2E8F0] pt-4 text-xs text-[#475569]">
                <div>
                  <span className="font-mono-tech font-semibold text-[#0B1F3A]">
                    Core Focus Areas:
                  </span>{" "}
                  Artificial Intelligence &amp; Machine Learning, Robotics Kinematics &amp; Control,
                  Embedded Systems (ESP32 / Arduino / Raspberry Pi), Computer Vision, and CAD/CAM
                  Prototyping.
                </div>
                <div>
                  <span className="font-mono-tech font-semibold text-[#0B1F3A]">
                    Lab &amp; Workshop Involvement:
                  </span>{" "}
                  Supported robotics prototyping and fabrication workshops at AICTE IDEA Lab,
                  Sathyabama, alongside hands-on FDM 3D printing, CNC/VMC exposure, and UAV testing.
                </div>
                <div>
                  <span className="font-mono-tech font-semibold text-[#0B1F3A]">
                    Languages:
                  </span>{" "}
                  Tamil, English, French, and Hindi.
                </div>
              </div>
            </div>
          </div>

          <div className="rounded border border-[#CBD5E1] bg-[#F8FAFC] p-6">
            <h2 className="font-heading text-xl font-semibold text-[#0B1F3A]">
              Engineering Philosophy
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              {profileData.aboutNarrative.engineeringPhilosophy}
            </p>
          </div>
        </div>
      </section>

      {/* Hardware-Software Integration & Research Focus */}
      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded border border-[#CBD5E1] bg-[#FFFFFF] p-6">
          <p className="font-mono-tech text-xs font-medium uppercase tracking-wider text-[#0F766E]">
            METHODOLOGY // SYSTEMS INTEGRATION
          </p>
          <h2 className="mt-2 font-heading text-xl font-semibold text-[#0B1F3A]">
            Hardware–Software Co-Design
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#475569]">
            {profileData.aboutNarrative.integrationApproach}
          </p>
        </div>

        <div className="rounded border border-[#CBD5E1] bg-[#FFFFFF] p-6">
          <p className="font-mono-tech text-xs font-medium uppercase tracking-wider text-[#0F766E]">
            DIRECTION // APPLIED R&amp;D
          </p>
          <h2 className="mt-2 font-heading text-xl font-semibold text-[#0B1F3A]">
            Research &amp; Product Focus
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#475569]">
            {profileData.aboutNarrative.researchAndProductFocus}
          </p>
        </div>
      </section>

      {/* Engineering Domains Matrix */}
      <section className="mt-14 border-t border-[#E2E8F0] pt-12">
        <SectionHeader
          index="DOMAINS // TECHNICAL SCOPE"
          title="Active Engineering Capabilities"
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {profileData.engineeringDomains.map((domain) => (
            <div
              key={domain.code}
              className="rounded border border-[#CBD5E1] bg-[#F8FAFC] p-5"
            >
              <span className="font-mono-tech text-xs font-semibold text-[#0F766E]">
                {domain.code}
              </span>
              <h3 className="mt-1 font-heading text-base font-semibold text-[#0B1F3A]">
                {domain.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                {domain.summary}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {domain.capabilities.map((cap) => (
                  <DomainBadge key={cap} label={cap} tone="neutral" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded border border-[#CBD5E1] bg-[#F0FDFA] p-6">
        <div>
          <h2 className="font-heading text-lg font-semibold text-[#0B1F3A]">
            Inspect Documented Systems &amp; Industry Roles
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Review verified engineering case studies or explore internship and
            lab work.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded border border-[#0B1F3A] bg-[#0B1F3A] px-4 py-2 text-sm font-semibold text-[#FFFFFF] hover:bg-[#132D52]"
          >
            <span>Projects</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/experience"
            className="inline-flex items-center gap-2 rounded border border-[#0F766E] bg-[#FFFFFF] px-4 py-2 text-sm font-semibold text-[#0F766E] hover:bg-[#F8FAFC]"
          >
            <span>Experience</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
