import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { profile as profileData } from "@/data/profile";
import { PrintDossierButton } from "@/components/PrintDossierButton";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/ai-robotics", label: "AI & Robotics" },
  { href: "/manufacturing", label: "Manufacturing" },
  { href: "/skills", label: "Skills" },
  { href: "/research", label: "R&D Ideas" },
  { href: "/achievements", label: "Achievements" },
  { href: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-[#132D52] bg-[#081426] text-[#CBD5E1]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="font-heading text-lg font-bold tracking-tight text-[#FFFFFF]">
                {profileData.name.toUpperCase()}
              </span>
              <span className="rounded border border-[#0F766E] bg-[#0B1F3A] px-2 py-0.5 font-mono-tech text-[11px] font-medium text-[#F0FDFA]">
                ENG // LAB
              </span>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#CBD5E1]">
              {profileData.degree} ({profileData.educationPeriod}) at{" "}
              {profileData.institution}. {profileData.tagline}
            </p>
            <p className="font-mono-tech text-xs text-[#94A3B8]">
              LOC // {profileData.location}
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#5EEAD4]">
              Dossier Index
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#CBD5E1] transition-colors hover:text-[#FFFFFF]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#5EEAD4]">
              Channels
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={profileData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#CBD5E1] transition-colors hover:text-[#FFFFFF]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 text-[#0D9488]"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                  </svg>
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" />
                </a>
              </li>
              <li>
                <a
                  href={profileData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#CBD5E1] transition-colors hover:text-[#FFFFFF]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 text-[#0D9488]"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                  </svg>
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" />
                </a>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-[#CBD5E1] transition-colors hover:text-[#FFFFFF]"
                >
                  <Mail className="h-4 w-4 text-[#0D9488]" />
                  <span>Contact &amp; Inquiry</span>
                </Link>
              </li>
              <li className="pt-2">
                <PrintDossierButton label="Save / Print Dossier (PDF)" />
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#132D52] pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <p className="font-mono-tech">
            PRECISION ENGINEERING DOSSIER // HARDWARE · EMBEDDED · AI
          </p>
          <p>
            &copy; {new Date().getFullYear()} {profileData.name}. All technical
            claims transparently scoped.
          </p>
        </div>
      </div>
    </footer>
  );
}
