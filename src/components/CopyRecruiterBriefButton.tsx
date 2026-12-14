"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

const RECRUITER_BRIEF = `Sam Joseph Thimothy — B.E. CSE (AI & Robotics), 2024–2028 | CGPA: 7.36/10
Open to: Robotics, UAV, Embedded Systems & Applied AI Internships (Chennai / Bengaluru / Remote)

Experience: Edu-versity (ML Intern) · Symbionic Pvt. Ltd. (CAD & R&D Intern) · Skylume Visions (UAV Engineering & Manufacturing Intern) · RoboHatch (Product Design, Additive Mfg & Embedded IoT Intern)
Highlights: Smart India Hackathon (SIH) 2025 — Nominated for Finals (Second-Round Selection) · THREX Hackathon 6th Place (Team REX) · 16 Documented Systems & 27 Lab Artifacts

Portfolio: https://sam-black007.github.io/sam-joseph-engineering-portfolio/
CV (PDF): https://sam-black007.github.io/sam-joseph-engineering-portfolio/cv/Sam-Joseph-Engineering-CV.pdf
GitHub: https://github.com/sam-black007 | LinkedIn: https://www.linkedin.com/in/sam-josephtimothyh007
Contact: samjosephwb@gmail.com | +91 80562 73107`;

export function CopyRecruiterBriefButton() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(RECRUITER_BRIEF);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 rounded border border-[#CBD5E1] bg-[#FFFFFF] px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors hover:border-[#0F766E] hover:text-[#0F766E]"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
          <span>Copied Recruiter Brief</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" aria-hidden="true" />
          <span>Copy Recruiter Brief</span>
        </>
      )}
    </button>
  );
}
