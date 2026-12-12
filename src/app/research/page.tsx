import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Cpu, FlaskConical, Info } from "lucide-react";
import { researchDirections } from "@/data/research";
import { DomainBadge } from "@/components/DomainBadge";

export const metadata: Metadata = {
  title: "Proposed R&D Topics",
  description:
    "Five proposed undergraduate R&D exploration topics in embodied robotics, agricultural UAVs, adaptive prosthetics, and edge-AI autonomy (future study only, no published papers claimed).",
};

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <div className="border-b border-[#E2E8F0] pb-10">
        <p className="font-mono-tech text-xs font-medium uppercase tracking-widest text-[#0F766E]">
          PROPOSALS // FUTURE R&amp;D EXPLORATION TOPICS
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
          Proposed R&amp;D Topics (Future Study)
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#475569]">
          Structured R&amp;D exploration ideas outlining problem formulations,
          hardware-software architectures, and evaluation plans for future faculty
          supervision or lab collaboration.
        </p>

        <div
          role="note"
          className="mt-6 flex items-start gap-3 rounded border border-[#0F766E]/30 bg-[#F0FDFA] p-4 text-sm text-[#115E59]"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>
            <strong>Transparency Note (No Published Papers Claimed):</strong> I have
            not published research papers or participated in formal academic research
            publications. These 5 dossiers are proposed future R&amp;D topics
            (matching the &ldquo;Proposed Research Topics&rdquo; section of my CV)
            intended for future mentorship or lab projects.
          </p>
        </div>
      </div>

      {/* 5 Research Proposal Dossiers */}
      <div className="mt-10 space-y-8">
        {researchDirections.map((item) => (
          <article
            key={item.code}
            className="rounded border border-[#CBD5E1] bg-[#FFFFFF]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <FlaskConical
                  className="h-4 w-4 text-[#0F766E]"
                  aria-hidden="true"
                />
                <span className="font-mono-tech text-xs font-semibold text-[#0F766E]">
                  {item.code}
                </span>
              </div>
              <DomainBadge label="PROPOSED RESEARCH DIRECTION" tone="neutral" />
            </div>

            <div className="space-y-6 p-6">
              <h2 className="font-heading text-xl font-semibold text-[#0B1F3A] sm:text-2xl">
                {item.title}
              </h2>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                  <h3 className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#0F766E]">
                    Problem Formulation
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {item.problem}
                  </p>
                </div>

                <div className="rounded border border-[#E2E8F0] bg-[#FFFFFF] p-4">
                  <h3 className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#0B1F3A]">
                    Proposed Technical Approach
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {item.approach}
                  </p>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <h3 className="flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    <Cpu className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                    <span>Target Hardware Platform</span>
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {item.hardware.map((hw) => (
                      <span
                        key={hw}
                        className="rounded border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1 font-mono-tech text-xs text-[#0F172A]"
                      >
                        {hw}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    <Compass className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                    <span>AI / Algorithmic Components</span>
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {item.aiComponents.map((ai) => (
                      <span
                        key={ai}
                        className="rounded border border-[#0F766E]/30 bg-[#F0FDFA] px-2.5 py-1 font-mono-tech text-xs text-[#115E59]"
                      >
                        {ai}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid gap-5 border-t border-[#E2E8F0] pt-5 md:grid-cols-2">
                <div>
                  <h3 className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Prior Preparation &amp; Groundwork
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    {item.priorPreparation}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                    Experimental Evaluation Plan
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    {item.evaluationPlan}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Faculty & Lab Collaboration CTA */}
      <div className="mt-14 flex flex-col justify-between gap-6 rounded border border-[#0B1F3A] bg-[#0B1F3A] p-7 text-[#FFFFFF] md:flex-row md:items-center">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[#0D9488]">
            ACADEMIC &amp; R&amp;D COLLABORATION
          </p>
          <h2 className="font-heading text-2xl font-semibold text-[#FFFFFF]">
            Open to Faculty Supervision &amp; Lab Research Internships
          </h2>
          <p className="text-sm leading-relaxed text-[#CBD5E1]">
            Available for undergraduate research assistantships, joint
            hardware-AI prototyping, and funded laboratory collaborations in
            robotics, UAVs, and assistive systems.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center gap-2 rounded border border-[#0F766E] bg-[#0F766E] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#115E59]"
        >
          <span>Initiate Research Inquiry</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
