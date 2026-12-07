"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, GitCompareArrows, Search, X } from "lucide-react";
import type { ArchiveRepoItem, DomainCategory, ProjectItem } from "@/data/types";
import { ProjectCard } from "./ProjectCard";
import { DomainBadge } from "./DomainBadge";

interface ProjectsGalleryProps {
  projects: ProjectItem[];
  archiveRepos: ArchiveRepoItem[];
}

const MAX_COMPARE_PROJECTS = 3;

const STATUS_TONE_MAP: Record<
  ProjectItem["statusTone"],
  "teal" | "navy" | "caution"
> = {
  verified: "teal",
  testing: "navy",
  caution: "caution",
};

export function ProjectsGallery({
  projects,
  archiveRepos,
}: ProjectsGalleryProps) {
  const searchParams = useSearchParams();
  const initialCategoryParam = searchParams.get("category");
  const [selectedCategory, setSelectedCategory] = useState<DomainCategory | "All">(() => {
    if (
      initialCategoryParam &&
      projects.some((p) => p.categories.includes(initialCategoryParam as DomainCategory))
    ) {
      return initialCategoryParam as DomainCategory;
    }
    return "All";
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [compareMode, setCompareMode] = useState(false);
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);

  const availableCategories = useMemo(() => {
    const set = new Set<DomainCategory>();
    projects.forEach((p) => p.categories.forEach((c) => set.add(c)));
    return Array.from(set);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" ||
        project.categories.includes(selectedCategory);

      if (!matchesCategory) return false;
      if (!q) return true;

      const haystack = [
        project.title,
        project.subtitle,
        project.summary,
        project.categories.join(" "),
        project.softwareAndAi.join(" "),
        project.hardwareAndElectronics.join(" "),
        project.mechanicalAndCad.join(" "),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [projects, selectedCategory, searchQuery]);

  const comparedProjects = useMemo(() => {
    return selectedSlugs
      .map((slug) => projects.find((p) => p.slug === slug))
      .filter((p): p is ProjectItem => p !== undefined);
  }, [projects, selectedSlugs]);

  const toggleProjectSelection = (slug: string) => {
    setSelectedSlugs((prev) => {
      if (prev.includes(slug)) {
        return prev.filter((item) => item !== slug);
      }
      if (prev.length >= MAX_COMPARE_PROJECTS) {
        return prev;
      }
      return [...prev, slug];
    });
  };

  return (
    <div className="space-y-12">
      {/* Filter, Search & Compare Toggle Bar */}
      <div className="space-y-4 rounded border border-[#CBD5E1] bg-[#F8FAFC] p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter projects by engineering domain"
          >
            <button
              type="button"
              aria-pressed={selectedCategory === "All"}
              onClick={() => setSelectedCategory("All")}
              className={`min-h-[44px] sm:min-h-0 rounded border px-3 py-1.5 font-mono-tech text-xs font-medium transition-colors ${
                selectedCategory === "All"
                  ? "border-[#0B1F3A] bg-[#0B1F3A] text-[#FFFFFF]"
                  : "border-[#CBD5E1] bg-[#FFFFFF] text-[#475569] hover:border-[#0F766E] hover:text-[#0B1F3A]"
              }`}
            >
              All ({projects.length})
            </button>
            {availableCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[44px] sm:min-h-0 rounded border px-3 py-1.5 font-mono-tech text-xs font-medium transition-colors ${
                    active
                      ? "border-[#0F766E] bg-[#0F766E] text-[#FFFFFF]"
                      : "border-[#CBD5E1] bg-[#FFFFFF] text-[#475569] hover:border-[#0F766E] hover:text-[#0B1F3A]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-64 lg:w-72">
              <label htmlFor="project-search" className="sr-only">
                Search engineering projects
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                aria-hidden="true"
              />
              <input
                id="project-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search systems, stack, CAD..."
                className="w-full rounded border border-[#CBD5E1] bg-[#FFFFFF] py-2 pl-9 pr-8 text-sm text-[#0F172A] placeholder:text-[#64748B]"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-[#64748B] hover:text-[#0B1F3A]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>

            <button
              type="button"
              aria-pressed={compareMode}
              onClick={() => setCompareMode((prev) => !prev)}
              className={`inline-flex min-h-[44px] sm:min-h-0 shrink-0 items-center justify-center gap-1.5 rounded border px-3 py-2 font-mono-tech text-xs font-semibold transition-colors ${
                compareMode
                  ? "border-[#0F766E] bg-[#0F766E] text-[#FFFFFF]"
                  : "border-[#CBD5E1] bg-[#FFFFFF] text-[#0B1F3A] hover:border-[#0F766E]"
              }`}
            >
              <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {compareMode
                  ? `Compare (${selectedSlugs.length}/${MAX_COMPARE_PROJECTS})`
                  : "Compare Projects"}
              </span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono-tech text-xs text-[#64748B]">
            DISPLAYING {filteredProjects.length} OF {projects.length} ENGINEERED
            CASE STUDIES
          </p>
          {compareMode ? (
            <p className="font-mono-tech text-xs text-[#0F766E]">
              Select 2–{MAX_COMPARE_PROJECTS} projects below for side-by-side
              comparison
            </p>
          ) : null}
        </div>
      </div>

      {/* Side-by-Side Comparison Drawer / Table */}
      {(compareMode || comparedProjects.length > 0) && (
        <section
          aria-label="Project comparison"
          className="rounded border border-[#0F766E]/40 bg-[#FFFFFF] p-4 shadow-sm sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3">
            <div className="flex items-center gap-2">
              <GitCompareArrows
                className="h-4 w-4 text-[#0F766E]"
                aria-hidden="true"
              />
              <h2 className="font-heading text-base font-semibold text-[#0B1F3A]">
                Side-by-Side System Comparison ({comparedProjects.length}/
                {MAX_COMPARE_PROJECTS})
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {comparedProjects.map((project) => (
                <span
                  key={project.slug}
                  className="inline-flex items-center gap-1.5 rounded border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1 font-mono-tech text-xs text-[#0B1F3A]"
                >
                  <span className="max-w-[140px] truncate">{project.title}</span>
                  <button
                    type="button"
                    onClick={() => toggleProjectSelection(project.slug)}
                    aria-label={`Remove ${project.title} from comparison`}
                    className="rounded text-[#64748B] hover:text-[#0B1F3A]"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
              {comparedProjects.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setSelectedSlugs([])}
                  className="rounded border border-[#CBD5E1] bg-[#FFFFFF] px-2.5 py-1 font-mono-tech text-xs text-[#475569] hover:border-[#0B1F3A] hover:text-[#0B1F3A]"
                >
                  Clear All
                </button>
              ) : null}
            </div>
          </div>

          {comparedProjects.length < 2 ? (
            <p className="mt-3 font-mono-tech text-xs text-[#64748B]">
              Select at least 2 projects ({2 - comparedProjects.length} more
              needed) to render the comparison matrix.
            </p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                    <th className="w-36 px-3 py-2.5 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                      Dimension
                    </th>
                    {comparedProjects.map((project) => (
                      <th
                        key={project.slug}
                        className="px-3 py-2.5 font-heading text-sm font-semibold text-[#0B1F3A]"
                      >
                        <Link
                          href={`/projects/${project.slug}`}
                          className="hover:text-[#0F766E] hover:underline"
                        >
                          {project.title}
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  <tr>
                    <td className="px-3 py-3 align-top font-mono-tech text-[11px] font-semibold uppercase text-[#475569]">
                      Status
                    </td>
                    {comparedProjects.map((project) => (
                      <td key={project.slug} className="px-3 py-3 align-top">
                        <DomainBadge
                          label={project.status}
                          tone={STATUS_TONE_MAP[project.statusTone]}
                        />
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="px-3 py-3 align-top font-mono-tech text-[11px] font-semibold uppercase text-[#475569]">
                      Ownership
                    </td>
                    {comparedProjects.map((project) => (
                      <td
                        key={project.slug}
                        className="px-3 py-3 align-top font-mono-tech text-xs text-[#0F172A]"
                      >
                        {project.roleAndContribution.ownershipType}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="px-3 py-3 align-top font-mono-tech text-[11px] font-semibold uppercase text-[#475569]">
                      Key Specs
                    </td>
                    {comparedProjects.map((project) => (
                      <td key={project.slug} className="px-3 py-3 align-top">
                        <ul className="space-y-1 text-[#475569]">
                          {project.specs.slice(0, 4).map((spec) => (
                            <li key={spec.label}>
                              <span className="font-medium text-[#0B1F3A]">
                                {spec.label}:
                              </span>{" "}
                              {spec.value}
                            </li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="px-3 py-3 align-top font-mono-tech text-[11px] font-semibold uppercase text-[#475569]">
                      Hardware
                    </td>
                    {comparedProjects.map((project) => (
                      <td key={project.slug} className="px-3 py-3 align-top">
                        {project.hardwareAndElectronics.length > 0 ? (
                          <ul className="space-y-1 text-[#475569]">
                            {project.hardwareAndElectronics
                              .slice(0, 4)
                              .map((hw) => (
                                <li key={hw} className="flex items-start gap-1.5">
                                  <span
                                    className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#0B1F3A]"
                                    aria-hidden="true"
                                  />
                                  <span>{hw}</span>
                                </li>
                              ))}
                          </ul>
                        ) : (
                          <span className="font-mono-tech text-[11px] text-[#64748B]">
                            Software / Simulation stack
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="px-3 py-3 align-top font-mono-tech text-[11px] font-semibold uppercase text-[#475569]">
                      AI / ML &amp; Software
                    </td>
                    {comparedProjects.map((project) => (
                      <td key={project.slug} className="px-3 py-3 align-top">
                        <ul className="space-y-1 text-[#475569]">
                          {project.softwareAndAi.slice(0, 4).map((sw) => (
                            <li key={sw} className="flex items-start gap-1.5">
                              <span
                                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#0F766E]"
                                aria-hidden="true"
                              />
                              <span>{sw}</span>
                            </li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="px-3 py-3 align-top font-mono-tech text-[11px] font-semibold uppercase text-[#475569]">
                      Dossier
                    </td>
                    {comparedProjects.map((project) => (
                      <td key={project.slug} className="px-3 py-3 align-top">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1 font-mono-tech text-xs font-semibold text-[#0F766E] hover:underline"
                        >
                          <span>Open Dossier</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* Main Project Grid — Flagship Tier on Default View */}
      {filteredProjects.length > 0 ? (
        selectedCategory === "All" && !searchQuery.trim() ? (
          <div className="space-y-12">
            {/* Flagship Hardware & Robotics Systems */}
            <div>
              <div className="mb-5 flex flex-wrap items-end justify-between gap-2 border-b border-[#E2E8F0] pb-3">
                <div>
                  <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[#0F766E]">
                    FLAGSHIP SYSTEMS // HARDWARE &amp; ROBOTICS
                  </p>
                  <h2 className="mt-1 font-heading text-xl font-semibold text-[#0B1F3A]">
                    Featured Physical Builds &amp; Field Platforms
                  </h2>
                </div>
                <span className="font-mono-tech text-xs text-[#64748B]">
                  {filteredProjects.filter((p) => p.featured).length} FLAGSHIP
                </span>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {filteredProjects
                  .filter((p) => p.featured)
                  .map((project) => {
                    const isSelected = selectedSlugs.includes(project.slug);
                    const atLimit =
                      !isSelected &&
                      selectedSlugs.length >= MAX_COMPARE_PROJECTS;

                    return (
                      <div key={project.slug} className="flex flex-col">
                        {compareMode ? (
                          <button
                            type="button"
                            disabled={atLimit}
                            aria-pressed={isSelected}
                            onClick={() => toggleProjectSelection(project.slug)}
                            className={`mb-2 flex min-h-[44px] sm:min-h-0 items-center justify-between rounded border px-3 py-1.5 font-mono-tech text-xs font-medium transition-colors ${
                              isSelected
                                ? "border-[#0F766E] bg-[#F0FDFA] text-[#115E59]"
                                : atLimit
                                  ? "cursor-not-allowed border-[#E2E8F0] bg-[#F8FAFC] text-[#94A3B8]"
                                  : "border-[#CBD5E1] bg-[#FFFFFF] text-[#475569] hover:border-[#0F766E] hover:text-[#0B1F3A]"
                            }`}
                          >
                            <span>
                              {isSelected
                                ? "Selected for Comparison"
                                : atLimit
                                  ? `Max ${MAX_COMPARE_PROJECTS} Selected`
                                  : "Select to Compare"}
                            </span>
                            {isSelected ? (
                              <Check className="h-3.5 w-3.5 text-[#0F766E]" />
                            ) : null}
                          </button>
                        ) : null}
                        <div className="flex-1">
                          <ProjectCard project={project} />
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* Additional Engineering, Internship & Software Systems */}
            <div>
              <div className="mb-5 flex flex-wrap items-end justify-between gap-2 border-b border-[#E2E8F0] pb-3">
                <div>
                  <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[#0F766E]">
                    ALL SYSTEMS // UAV, INTERNSHIP &amp; APPLIED AI
                  </p>
                  <h2 className="mt-1 font-heading text-xl font-semibold text-[#0B1F3A]">
                    Aerospace Simulation, Internship &amp; Software Builds
                  </h2>
                </div>
                <span className="font-mono-tech text-xs text-[#64748B]">
                  {filteredProjects.filter((p) => !p.featured).length} SYSTEMS
                </span>
              </div>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects
                  .filter((p) => !p.featured)
                  .map((project) => {
                    const isSelected = selectedSlugs.includes(project.slug);
                    const atLimit =
                      !isSelected &&
                      selectedSlugs.length >= MAX_COMPARE_PROJECTS;

                    return (
                      <div key={project.slug} className="flex flex-col">
                        {compareMode ? (
                          <button
                            type="button"
                            disabled={atLimit}
                            aria-pressed={isSelected}
                            onClick={() => toggleProjectSelection(project.slug)}
                            className={`mb-2 flex min-h-[44px] sm:min-h-0 items-center justify-between rounded border px-3 py-1.5 font-mono-tech text-xs font-medium transition-colors ${
                              isSelected
                                ? "border-[#0F766E] bg-[#F0FDFA] text-[#115E59]"
                                : atLimit
                                  ? "cursor-not-allowed border-[#E2E8F0] bg-[#F8FAFC] text-[#94A3B8]"
                                  : "border-[#CBD5E1] bg-[#FFFFFF] text-[#475569] hover:border-[#0F766E] hover:text-[#0B1F3A]"
                            }`}
                          >
                            <span>
                              {isSelected
                                ? "Selected for Comparison"
                                : atLimit
                                  ? `Max ${MAX_COMPARE_PROJECTS} Selected`
                                  : "Select to Compare"}
                            </span>
                            {isSelected ? (
                              <Check className="h-3.5 w-3.5 text-[#0F766E]" />
                            ) : null}
                          </button>
                        ) : null}
                        <div className="flex-1">
                          <ProjectCard project={project} />
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const isSelected = selectedSlugs.includes(project.slug);
              const atLimit =
                !isSelected && selectedSlugs.length >= MAX_COMPARE_PROJECTS;

              return (
                <div key={project.slug} className="flex flex-col">
                  {compareMode ? (
                    <button
                      type="button"
                      disabled={atLimit}
                      aria-pressed={isSelected}
                      onClick={() => toggleProjectSelection(project.slug)}
                      className={`mb-2 flex min-h-[44px] sm:min-h-0 items-center justify-between rounded border px-3 py-1.5 font-mono-tech text-xs font-medium transition-colors ${
                        isSelected
                          ? "border-[#0F766E] bg-[#F0FDFA] text-[#115E59]"
                          : atLimit
                            ? "cursor-not-allowed border-[#E2E8F0] bg-[#F8FAFC] text-[#94A3B8]"
                            : "border-[#CBD5E1] bg-[#FFFFFF] text-[#475569] hover:border-[#0F766E] hover:text-[#0B1F3A]"
                      }`}
                    >
                      <span>
                        {isSelected
                          ? "Selected for Comparison"
                          : atLimit
                            ? `Max ${MAX_COMPARE_PROJECTS} Selected`
                            : "Select to Compare"}
                      </span>
                      {isSelected ? (
                        <Check className="h-3.5 w-3.5 text-[#0F766E]" />
                      ) : null}
                    </button>
                  ) : null}
                  <div className="flex-1">
                    <ProjectCard project={project} />
                  </div>
                </div>
              );
            })}
          </div>
        )
      ) : (
        <div className="rounded border border-[#CBD5E1] bg-[#F8FAFC] p-10 text-center">
          <p className="font-heading text-base font-semibold text-[#0B1F3A]">
            No matching engineering case studies found
          </p>
          <p className="mt-1 text-sm text-[#475569]">
            Adjust the domain filter or clear your search query.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="mt-4 rounded border border-[#0F766E] bg-[#FFFFFF] px-4 py-2 font-mono-tech text-xs font-medium text-[#0F766E] hover:bg-[#F0FDFA]"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Compact Archive Repositories Section */}
      {archiveRepos.length > 0 ? (
        <section
          aria-labelledby="archive-repos-heading"
          className="border-t border-[#E2E8F0] pt-12"
        >
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-tech text-xs font-medium uppercase tracking-widest text-[#0F766E]">
                ARCHIVE // SUPPORTING REPOSITORIES
              </p>
              <h2
                id="archive-repos-heading"
                className="mt-1 text-xl font-semibold text-[#0B1F3A] sm:text-2xl"
              >
                Additional Software &amp; Technical Repositories
              </h2>
            </div>
            <span className="font-mono-tech text-xs text-[#64748B]">
              {archiveRepos.length} REPOSITORIES
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {archiveRepos.map((repo) => (
              <div
                key={repo.title}
                className="flex flex-col justify-between rounded border border-[#CBD5E1] bg-[#FFFFFF] p-5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-heading text-base font-semibold text-[#0B1F3A]">
                      {repo.title}
                    </h3>
                    <DomainBadge label={repo.status} tone="neutral" />
                  </div>
                  <p className="text-sm leading-relaxed text-[#475569]">
                    {repo.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {repo.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono-tech text-[11px] text-[#475569]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-4 border-t border-[#E2E8F0] pt-3">
                  <a
                    href={repo.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono-tech text-xs font-medium text-[#0F766E] hover:underline"
                  >
                    <span>Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  {repo.liveUrl ? (
                    <a
                      href={repo.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono-tech text-xs font-medium text-[#0B1F3A] hover:underline"
                    >
                      <span>Live Deployment</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
