import type { Metadata } from "next";
import { AlertCircle, Briefcase, CheckCircle2, Wrench } from "lucide-react";
import { experiences as experienceEntries } from "@/data/experience";
import { DomainBadge } from "@/components/DomainBadge";
import { MilestoneScrubber } from "@/components/MilestoneScrubber";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Engineering internships, R&D roles, prototyping, and manufacturing exposure across Edu-versity, Symbionic, Skylume Visions, and RoboHatch.",
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <div className="border-b border-[#E2E8F0] pb-10">
        <p className="font-mono-tech text-xs font-medium uppercase tracking-widest text-[#0F766E]">
          TIMELINE // INDUSTRY &amp; LAB WORK
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
          Engineering Experience
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#475569]">
          Chronological record of industry internships, assistive hardware R&amp;D,
          UAV development, and additive manufacturing exposure—with explicit
          separation between directly operated equipment and assisted/observed
          processes.
        </p>
      </div>

      <MilestoneScrubber />

      {/* Vertical Timeline */}
      <div className="relative mt-12 space-y-12 before:absolute before:bottom-0 before:left-4 before:top-2 before:hidden before:w-px before:bg-[#CBD5E1] md:before:block">
        {experienceEntries.map((entry, idx) => (
          <article
            key={entry.id}
            id={entry.id}
            className="relative md:pl-12"
          >
            {/* Timeline Node */}
            <div
              className="absolute left-2 top-6 hidden h-4 w-4 items-center justify-center rounded-full border-2 border-[#0F766E] bg-[#FFFFFF] md:flex"
              aria-hidden="true"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#0F766E]" />
            </div>

            <div className="rounded border border-[#CBD5E1] bg-[#FFFFFF]">
              {/* Entry Header */}
              <div className="flex flex-col justify-between gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:flex-row sm:items-center sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-tech text-xs font-semibold text-[#0F766E]">
                      ORG // 0{idx + 1}
                    </span>
                    {entry.department ? (
                      <DomainBadge label={entry.department} tone="neutral" />
                    ) : null}
                  </div>
                  <h2 className="mt-1 font-heading text-2xl font-bold text-[#0B1F3A]">
                    {entry.organization}
                  </h2>
                  {entry.location ? (
                    <p className="mt-0.5 font-mono-tech text-xs text-[#64748B]">
                      {entry.location}
                    </p>
                  ) : null}
                </div>

                <div className="shrink-0">
                  <span className="inline-flex items-center gap-1.5 rounded border border-[#0B1F3A]/20 bg-[#FFFFFF] px-3 py-1.5 font-mono-tech text-xs font-semibold text-[#0B1F3A]">
                    <Briefcase className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                    <span>{entry.period}</span>
                  </span>
                </div>
              </div>

              <div className="space-y-8 p-5 sm:p-6">
                {/* Distinct Roles */}
                <div className="grid gap-4 md:grid-cols-2">
                  {entry.roles.map((role) => (
                    <div
                      key={role.title}
                      className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                    >
                      <h3 className="font-heading text-base font-semibold text-[#0B1F3A]">
                        {role.title}
                      </h3>
                      <ul className="mt-2.5 space-y-1.5 text-sm text-[#475569]">
                        {role.responsibilities.map((resp) => (
                          <li key={resp} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]"
                              aria-hidden="true"
                            />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Company Projects */}
                {entry.projects.length > 0 ? (
                  <div className="space-y-4">
                    <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#0F766E]">
                      ENGINEERED SYSTEMS &amp; DELIVERABLES
                    </h3>
                    <div className="grid gap-4 lg:grid-cols-2">
                      {entry.projects.map((proj) => (
                        <div
                          key={proj.title}
                          className="flex flex-col justify-between rounded border border-[#CBD5E1] bg-[#FFFFFF] p-5"
                        >
                          <div className="space-y-3">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <h4 className="font-heading text-base font-semibold text-[#0B1F3A]">
                                {proj.title}
                              </h4>
                              {proj.context ? (
                                <DomainBadge label={proj.context} tone="teal" />
                              ) : null}
                            </div>

                            <p className="text-sm leading-relaxed text-[#475569]">
                              {proj.summary}
                            </p>

                            <ul className="space-y-1 text-xs leading-relaxed text-[#0F172A]">
                              {proj.highlights.map((hl) => (
                                <li key={hl} className="flex items-start gap-2">
                                  <CheckCircle2
                                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F766E]"
                                    aria-hidden="true"
                                  />
                                  <span>{hl}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-4 space-y-3 border-t border-[#E2E8F0] pt-3">
                            <div className="flex flex-wrap gap-1.5">
                              {proj.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono-tech text-[11px] text-[#475569]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>

                            {proj.verificationNote ? (
                              <div className="flex items-start gap-2 rounded border border-[#B45309]/30 bg-[#FFFBEB] p-2.5 text-xs text-[#92400E]">
                                <AlertCircle
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{proj.verificationNote}</span>
                              </div>
                            ) : null}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                {/* Manufacturing Exposure Distinction */}
                {entry.manufacturingExposure ? (
                  <div className="rounded border border-[#CBD5E1] bg-[#F0FDFA] p-5">
                    <div className="mb-3 flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#115E59]">
                      <Wrench className="h-4 w-4" aria-hidden="true" />
                      <span>MANUFACTURING EXPOSURE SCOPE</span>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded border border-[#0F766E]/25 bg-[#FFFFFF] p-4">
                        <p className="font-mono-tech text-[11px] font-semibold uppercase text-[#0F766E]">
                          Directly Operated
                        </p>
                        <ul className="mt-2 space-y-1.5 text-xs text-[#0F172A]">
                          {entry.manufacturingExposure.operated.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded border border-[#CBD5E1] bg-[#FFFFFF] p-4">
                        <p className="font-mono-tech text-[11px] font-semibold uppercase text-[#475569]">
                          Assisted / Observed
                        </p>
                        <ul className="mt-2 space-y-1.5 text-xs text-[#475569]">
                          {entry.manufacturingExposure.assistedOrObserved.map(
                            (item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span
                                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#64748B]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ),
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
