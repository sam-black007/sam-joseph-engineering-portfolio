import type { Metadata } from "next";
import { AlertCircle, Award, ShieldCheck } from "lucide-react";
import { achievements } from "@/data/achievements";
import { DomainBadge } from "@/components/DomainBadge";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Transparent verification ledger for engineering competitions, hackathons, mentoring workshops, and technical certifications.",
};

export default function AchievementsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <div className="border-b border-[#E2E8F0] pb-10">
        <p className="font-mono-tech text-xs font-medium uppercase tracking-widest text-[#0F766E]">
          LEDGER // VERIFICATION STATUS
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
          Achievements &amp; Verification Status
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#475569]">
          Honest record of competitions, mentoring, and technical training.
          Items pending formal certificate upload or date confirmation are
          explicitly flagged rather than overstated.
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
          Every credential listed below reflects its current documentation
          state. Verification artifacts (certificates, event IDs, or mentor
          letters) are linked as they are confirmed.
        </p>
      </div>

      {/* Responsive Table / Ledger */}
      <div className="mt-8 overflow-hidden rounded border border-[#CBD5E1] bg-[#FFFFFF]">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#0B1F3A] text-[#FFFFFF]">
                <th
                  scope="col"
                  className="px-5 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-wider"
                >
                  Achievement / Credential
                </th>
                <th
                  scope="col"
                  className="px-5 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-wider"
                >
                  Category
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
                  Notes &amp; Evidence Scope
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {achievements.map((item) => {
                const isVerified = item.status === "Verified via LinkedIn";
                const isPending = item.status === "Pending Confirmation";
                return (
                  <tr key={item.title} className="hover:bg-[#F8FAFC]">
                    <td className="px-5 py-4 font-heading font-semibold text-[#0B1F3A]">
                      <div className="flex items-center gap-2">
                        <Award
                          className="h-4 w-4 shrink-0 text-[#0F766E]"
                          aria-hidden="true"
                        />
                        <span>{item.title}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <DomainBadge label={item.category} tone="neutral" />
                    </td>
                    <td className="px-5 py-4">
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
                        <span>{item.status}</span>
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs leading-relaxed text-[#475569]">
                      {item.notes}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
