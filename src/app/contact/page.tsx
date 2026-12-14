import type { Metadata } from "next";
import {
  AlertTriangle,
  ArrowUpRight,
  Mail,
  MapPin,
} from "lucide-react";
import { profile as profileData } from "@/data/profile";
import { ContactComposer } from "@/components/ContactComposer";
import { CopyRecruiterBriefButton } from "@/components/CopyRecruiterBriefButton";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact channels, GitHub, LinkedIn, and structured inquiry composer for ${profileData.name}.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <div className="border-b border-[#E2E8F0] pb-10">
        <p className="font-mono-tech text-xs font-medium uppercase tracking-widest text-[#0F766E]">
          CHANNELS // DIRECT COMMUNICATION
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
          Contact &amp; Collaboration
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#475569]">
          Open to robotics and UAV engineering internships, R&amp;D lab
          collaborations, and embedded/AI hardware-software roles.
        </p>
        <div className="mt-5">
          <CopyRecruiterBriefButton />
        </div>
      </div>

      {/* Email Verification / Placeholder Banner */}
      {!profileData.emailConfirmed ? (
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
              EMAIL PLACEHOLDER NOTICE
            </p>
            <p className="mt-1">
              The email address{" "}
              <code className="rounded bg-[#FFFFFF] px-1.5 py-0.5 font-mono-tech text-xs">
                {profileData.emailPlaceholder}
              </code>{" "}
              is currently a placeholder pending final confirmation. For
              immediate verified contact, please reach out via LinkedIn or
              GitHub below.
            </p>
          </div>
        </div>
      ) : null}

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Direct Channels */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded border border-[#CBD5E1] bg-[#F8FAFC] p-6">
            <h2 className="font-heading text-lg font-semibold text-[#0B1F3A]">
              Verified Engineering Channels
            </h2>
            <dl className="mt-5 space-y-4 text-sm">
              <div className="rounded border border-[#E2E8F0] bg-[#FFFFFF] p-4">
                <dt className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase text-[#64748B]">
                  <Mail className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                  <span>
                    Email {!profileData.emailConfirmed ? "(Placeholder)" : ""}
                  </span>
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={`mailto:${profileData.emailPlaceholder}`}
                    className="font-mono-tech text-sm font-medium text-[#0F766E] hover:underline"
                  >
                    {profileData.emailPlaceholder}
                  </a>
                </dd>
              </div>

              <div className="rounded border border-[#E2E8F0] bg-[#FFFFFF] p-4">
                <dt className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase text-[#64748B]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5 text-[#0F766E]"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                  </svg>
                  <span>GitHub</span>
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={profileData.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono-tech text-sm font-medium text-[#0B1F3A] hover:text-[#0F766E]"
                  >
                    <span>{profileData.githubUrl}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </dd>
              </div>

              <div className="rounded border border-[#E2E8F0] bg-[#FFFFFF] p-4">
                <dt className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase text-[#64748B]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5 text-[#0F766E]"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                  </svg>
                  <span>LinkedIn</span>
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={profileData.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono-tech text-sm font-medium text-[#0B1F3A] hover:text-[#0F766E]"
                  >
                    <span>Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </dd>
              </div>

              <div className="rounded border border-[#E2E8F0] bg-[#FFFFFF] p-4">
                <dt className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase text-[#64748B]">
                  <MapPin className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                  <span>Location &amp; Availability</span>
                </dt>
                <dd className="mt-1.5 text-sm text-[#475569]">
                  {profileData.location} · {profileData.academicStatus} (
                  {profileData.educationPeriod})
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Mailto Inquiry Composer */}
        <div className="lg:col-span-7">
          <ContactComposer recipientEmail={profileData.emailPlaceholder} />
        </div>
      </div>
    </div>
  );
}
