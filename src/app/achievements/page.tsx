import type { Metadata } from "next";
import {
  AlertCircle,
  Award,
  ExternalLink,
  GraduationCap,
  ShieldCheck,
  Trophy,
  Wrench,
} from "lucide-react";
import { achievements } from "@/data/achievements";
import type { AchievementItem, CertificationDomain } from "@/data/types";
import { DomainBadge } from "@/components/DomainBadge";

export const metadata: Metadata = {
  title: "Achievements & Certifications",
  description:
    "Domain-organized engineering certifications, licensing, hackathons, robotics events (Robo Soccer, RoboSumo, Zoho, THREX, SIH), and workshop mentoring.",
};

const CERTIFICATION_DOMAINS: CertificationDomain[] = [
  "Robotics, Control & Simulation",
  "AI, Cloud & Data Science",
  "IoT & Embedded Systems",
  "Programming & Foundations",
];

function StatusPill({ status }: { status: AchievementItem["status"] }) {
  const isVerified = status === "Verified via LinkedIn";
  const isPending = status === "Pending Confirmation";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-0.5 font-mono-tech text-[11px] font-medium ${
        isVerified
          ? "border-[#166534]/30 bg-[#F0FDF4] text-[#166534]"
          : isPending
            ? "border-[#B45309]/30 bg-[#FFFBEB] text-[#92400E]"
            : "border-[#0F766E]/30 bg-[#F0FDFA] text-[#115E59]"
      }`}
    >
      {isVerified ? (
        <ShieldCheck className="h-3 w-3" aria-hidden="true" />
      ) : (
        <AlertCircle className="h-3 w-3" aria-hidden="true" />
      )}
      <span>{status}</span>
    </span>
  );
}

function EvidenceLinks({ links }: { links?: { label: string; url: string }[] }) {
  if (!links || links.length === 0) return null;
  return (
    <div className="mt-2.5 flex flex-wrap gap-2">
      {links.map((ev) => (
        <a
          key={ev.url}
          href={ev.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded border border-[#0F766E]/35 bg-[#F0FDFA] px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-[#115E59] transition-colors hover:bg-[#0F766E] hover:text-[#FFFFFF]"
        >
          <span>{ev.label}</span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

export default function AchievementsPage() {
  const events = achievements.filter(
    (a) => a.category === "Competition / Hackathon"
  );
  const workshops = achievements.filter(
    (a) => a.category === "Mentoring / Workshop"
  );
  const certifications = achievements.filter(
    (a) => a.category === "Certification / Training"
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <div className="border-b border-[#E2E8F0] pb-10">
        <p className="font-mono-tech text-xs font-medium uppercase tracking-widest text-[#0F766E]">
          LEDGER // EVENTS &amp; DOMAIN CERTIFICATIONS
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
          Achievements, Events &amp; Certifications
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#475569]">
          Verified record of robotics competitions, hackathons, technical
          workshops, and domain-organized education certifications—linked directly
          to issuing credentials and LinkedIn showcase records.
        </p>
      </div>

      {/* Verification Policy Banner */}
      <div className="mt-8 flex items-start gap-3 rounded border border-[#CBD5E1] bg-[#F8FAFC] p-4 text-sm text-[#475569]">
        <ShieldCheck
          className="mt-0.5 h-5 w-5 shrink-0 text-[#0F766E]"
          aria-hidden="true"
        />
        <p>
          <strong className="font-semibold text-[#0B1F3A]">
            Transparency Standard:
          </strong>{" "}
          Every competition placement and education certification below matches
          verified LinkedIn records, official issuer certificates (MathWorks,
          Unstop, HackerRank, NPTEL, Reliance Foundation, Technots), or
          documented CV entries.
        </p>
      </div>

      {/* SECTION 1: EXCLUSIVE EVENTS, HACKATHONS & ROBOTICS COMPETITIONS */}
      <section aria-labelledby="events-heading" className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
          <div className="flex items-center gap-2.5">
            <Trophy className="h-5 w-5 text-[#B45309]" aria-hidden="true" />
            <h2
              id="events-heading"
              className="font-heading text-2xl font-bold text-[#0B1F3A]"
            >
              Competitions, Hackathons &amp; Robotics Events
            </h2>
          </div>
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
            {events.length} EVENTS
          </span>
        </div>

        <div className="mt-6 overflow-hidden rounded border border-[#CBD5E1] bg-[#FFFFFF]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2E8F0] bg-[#0B1F3A] text-[#FFFFFF]">
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-wider"
                  >
                    Event / Competition
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-wider"
                  >
                    Organizer / Date
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-wider"
                  >
                    Verification Status
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-wider"
                  >
                    Outcome &amp; Evidence
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {events.map((item) => (
                  <tr key={item.title} className="hover:bg-[#F8FAFC]">
                    <td className="px-5 py-4 font-heading font-semibold text-[#0B1F3A]">
                      <div className="flex items-center gap-2">
                        <Award
                          className="h-4 w-4 shrink-0 text-[#B45309]"
                          aria-hidden="true"
                        />
                        <span>{item.title}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs text-[#475569]">
                      <p className="font-medium text-[#0B1F3A]">
                        {item.issuer ?? "Competition Organizer"}
                      </p>
                      {item.issued ? (
                        <p className="mt-0.5 font-mono-tech text-[11px] text-[#64748B]">
                          {item.issued}
                        </p>
                      ) : null}
                    </td>
                    <td className="px-5 py-4">
                      <StatusPill status={item.status} />
                    </td>
                    <td className="px-5 py-4 text-xs leading-relaxed text-[#475569]">
                      <p>{item.notes}</p>
                      <EvidenceLinks links={item.evidenceLinks} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 2: EDUCATION CERTIFICATIONS & LICENSING BY DOMAIN */}
      <section aria-labelledby="certs-heading" className="mt-14">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
          <div className="flex items-center gap-2.5">
            <GraduationCap
              className="h-5 w-5 text-[#0F766E]"
              aria-hidden="true"
            />
            <h2
              id="certs-heading"
              className="font-heading text-2xl font-bold text-[#0B1F3A]"
            >
              Education Certifications &amp; Licensing (By Domain)
            </h2>
          </div>
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
            {certifications.length} CREDENTIALS · {CERTIFICATION_DOMAINS.length} DOMAINS
          </span>
        </div>

        <div className="mt-6 space-y-8">
          {CERTIFICATION_DOMAINS.map((domain) => {
            const domainCerts = certifications.filter(
              (c) => c.domain === domain
            );
            if (domainCerts.length === 0) return null;

            return (
              <div
                key={domain}
                className="rounded border border-[#CBD5E1] bg-[#FFFFFF] p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
                  <h3 className="font-heading text-lg font-bold text-[#0B1F3A]">
                    {domain}
                  </h3>
                  <DomainBadge
                    label={`${domainCerts.length} ${
                      domainCerts.length === 1 ? "Credential" : "Credentials"
                    }`}
                    tone="teal"
                  />
                </div>

                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {domainCerts.map((cert) => (
                    <article
                      key={`${cert.issuer}-${cert.title}`}
                      className="flex flex-col justify-between rounded border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                    >
                      <div>
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#0F766E]">
                              {cert.issuer}
                              {cert.issued ? ` · ${cert.issued}` : ""}
                            </p>
                            <h4 className="mt-1 font-heading text-base font-bold text-[#0B1F3A]">
                              {cert.title}
                            </h4>
                          </div>
                          <StatusPill status={cert.status} />
                        </div>

                        {cert.credentialId ? (
                          <p className="mt-2 font-mono-tech text-[11px] text-[#475569]">
                            Credential ID:{" "}
                            <span className="font-semibold text-[#0B1F3A]">
                              {cert.credentialId}
                            </span>
                          </p>
                        ) : null}

                        <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                          {cert.notes}
                        </p>
                      </div>

                      <EvidenceLinks links={cert.evidenceLinks} />
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: WORKSHOPS & TECHNICAL MENTORING */}
      {workshops.length > 0 ? (
        <section aria-labelledby="workshops-heading" className="mt-14">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
            <div className="flex items-center gap-2.5">
              <Wrench
                className="h-5 w-5 text-[#0F766E]"
                aria-hidden="true"
              />
              <h2
                id="workshops-heading"
                className="font-heading text-2xl font-bold text-[#0B1F3A]"
              >
                Workshops &amp; Technical Mentoring
              </h2>
            </div>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
              {workshops.length} SESSION
            </span>
          </div>

          <div className="mt-6 grid gap-4">
            {workshops.map((item) => (
              <article
                key={item.title}
                className="rounded border border-[#CBD5E1] bg-[#FFFFFF] p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#0F766E]">
                      {item.issuer}
                    </p>
                    <h3 className="mt-1 font-heading text-lg font-bold text-[#0B1F3A]">
                      {item.title}
                    </h3>
                  </div>
                  <StatusPill status={item.status} />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  {item.notes}
                </p>
                <EvidenceLinks links={item.evidenceLinks} />
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
