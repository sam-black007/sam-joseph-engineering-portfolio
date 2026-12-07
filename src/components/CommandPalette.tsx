"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Compass, Cpu, FlaskConical, Search, Wrench, X } from "lucide-react";
import { projects } from "@/data/projects";
import { manufacturingStages } from "@/data/manufacturing";
import { researchDirections } from "@/data/research";

export interface CommandPaletteProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

interface PaletteEntry {
  id: string;
  title: string;
  subtitle: string;
  group: "Pages" | "Projects" | "Manufacturing" | "Research";
  href: string;
  keywords: string;
}

const PAGE_ENTRIES: PaletteEntry[] = [
  {
    id: "page-home",
    title: "Home",
    subtitle: "Engineering overview & featured builds",
    group: "Pages",
    href: "/",
    keywords: "home landing portfolio overview",
  },
  {
    id: "page-about",
    title: "About",
    subtitle: "Academic background & engineering philosophy",
    group: "Pages",
    href: "/about",
    keywords: "about bio education cgpa philosophy",
  },
  {
    id: "page-experience",
    title: "Experience",
    subtitle: "Internships, robotics teams & industry roles",
    group: "Pages",
    href: "/experience",
    keywords: "experience internship skylume robohatch symbionic",
  },
  {
    id: "page-projects",
    title: "Projects",
    subtitle: "Full hardware, robotics, UAV & AI/ML catalog",
    group: "Pages",
    href: "/projects",
    keywords: "projects builds hardware software portfolio",
  },
  {
    id: "page-ai-robotics",
    title: "AI & Robotics",
    subtitle: "Autonomous robotics, UAVs, computer vision & ML",
    group: "Pages",
    href: "/ai-robotics",
    keywords: "ai robotics uav ros ros2 vision autonomy",
  },
  {
    id: "page-manufacturing",
    title: "Manufacturing",
    subtitle: "CAD, FDM, CNC/VMC, laser cutting & assembly",
    group: "Pages",
    href: "/manufacturing",
    keywords: "manufacturing cad fdm cnc vmc laser 3d scanning",
  },
  {
    id: "page-skills",
    title: "Technical Skills",
    subtitle: "10-domain engineering stack & verified tools",
    group: "Pages",
    href: "/skills",
    keywords: "skills solidworks fusion ros2 esp32 python c++",
  },
  {
    id: "page-research",
    title: "Research",
    subtitle: "Edge-AI UAVs, sim-to-real & precision agriculture",
    group: "Pages",
    href: "/research",
    keywords: "research directions edge ai sim to real",
  },
  {
    id: "page-achievements",
    title: "Achievements",
    subtitle: "Competitions, awards & engineering milestones",
    group: "Pages",
    href: "/achievements",
    keywords: "achievements awards competitions",
  },
  {
    id: "page-contact",
    title: "Contact",
    subtitle: "Direct collaboration & inquiry links",
    group: "Pages",
    href: "/contact",
    keywords: "contact email github linkedin",
  },
];

export function CommandPalette({ open: controlledOpen, onOpenChange }: CommandPaletteProps) {
  const router = useRouter();
  const [internalOpen, setInternalOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const setOpen = useCallback(
    (next: boolean) => {
      if (controlledOpen === undefined) {
        setInternalOpen(next);
      }
      onOpenChange?.(next);
    },
    [controlledOpen, onOpenChange]
  );

  const allEntries = useMemo<PaletteEntry[]>(() => {
    const projectEntries: PaletteEntry[] = projects.map((project) => ({
      id: `project-${project.slug}`,
      title: project.title,
      subtitle: `${project.categories.join(" · ")} — ${project.subtitle}`,
      group: "Projects",
      href: `/projects/${project.slug}`,
      keywords: [
        project.title,
        project.subtitle,
        ...project.categories,
        ...project.softwareAndAi,
        ...project.hardwareAndElectronics,
        ...project.mechanicalAndCad,
      ]
        .join(" ")
        .toLowerCase(),
    }));

    const mfgEntries: PaletteEntry[] = manufacturingStages.map((stage) => ({
      id: `mfg-${stage.code}`,
      title: `${stage.code}: ${stage.title}`,
      subtitle: stage.exposureLevel,
      group: "Manufacturing",
      href: "/manufacturing",
      keywords: [stage.code, stage.title, stage.scope, ...stage.processesAndTools]
        .join(" ")
        .toLowerCase(),
    }));

    const researchEntries: PaletteEntry[] = researchDirections.map((dir) => ({
      id: `res-${dir.code}`,
      title: `${dir.code}: ${dir.title}`,
      subtitle: dir.problem,
      group: "Research",
      href: "/research",
      keywords: [dir.code, dir.title, dir.problem, ...dir.hardware, ...dir.aiComponents]
        .join(" ")
        .toLowerCase(),
    }));

    return [...PAGE_ENTRIES, ...projectEntries, ...mfgEntries, ...researchEntries];
  }, []);

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries;
    return allEntries.filter(
      (entry) =>
        entry.title.toLowerCase().includes(q) ||
        entry.subtitle.toLowerCase().includes(q) ||
        entry.group.toLowerCase().includes(q) ||
        entry.keywords.includes(q)
    );
  }, [allEntries, query]);

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (!isOpen) {
          setQuery("");
          setSelectedIndex(0);
        }
        setOpen(!isOpen);
      }
    };

    const handleCustomOpen = () => {
      setQuery("");
      setSelectedIndex(0);
      setOpen(true);
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    window.addEventListener("open-command-palette", handleCustomOpen);
    return () => {
      window.removeEventListener("keydown", handleGlobalKeyDown);
      window.removeEventListener("open-command-palette", handleCustomOpen);
    };
  }, [isOpen, setOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 10);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !listRef.current) return;
    const activeEl = listRef.current.querySelector<HTMLElement>(
      `[data-index="${selectedIndex}"]`
    );
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [selectedIndex, isOpen]);

  const navigateTo = useCallback(
    (href: string) => {
      setOpen(false);
      router.push(href);
    },
    [router, setOpen]
  );

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((prev) =>
        filteredEntries.length === 0 ? 0 : (prev + 1) % filteredEntries.length
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex((prev) =>
        filteredEntries.length === 0
          ? 0
          : (prev - 1 + filteredEntries.length) % filteredEntries.length
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = filteredEntries[selectedIndex];
      if (target) {
        navigateTo(target.href);
      }
    }
  };

  if (!isOpen) return null;

  const activeEntry = filteredEntries[selectedIndex];
  const activeOptionId = activeEntry
    ? `command-palette-option-${activeEntry.id}`
    : undefined;

  const renderGroupIcon = (group: PaletteEntry["group"]) => {
    switch (group) {
      case "Pages":
        return <Compass className="h-4 w-4 text-[#0F766E]" />;
      case "Projects":
        return <Cpu className="h-4 w-4 text-[#0F766E]" />;
      case "Manufacturing":
        return <Wrench className="h-4 w-4 text-[#0F766E]" />;
      case "Research":
        return <FlaskConical className="h-4 w-4 text-[#0F766E]" />;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#081426]/70 px-4 pt-[12vh] backdrop-blur-xs"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-lg border border-[#CBD5E1] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-[#E2E8F0] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[#64748B]" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded={isOpen}
            aria-controls="command-palette-listbox"
            aria-activedescendant={activeOptionId}
            aria-autocomplete="list"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Search pages, projects, tech stack, manufacturing, research..."
            aria-label="Search navigation and engineering catalog"
            className="w-full bg-transparent text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close command palette"
            className="rounded p-1 text-[#64748B] transition-colors duration-100 motion-reduce:transition-none hover:bg-[#F1F5F9] hover:text-[#0B1F3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {filteredEntries.length === 1
            ? "1 result available"
            : `${filteredEntries.length} results available`}
        </div>

        <ul
          id="command-palette-listbox"
          ref={listRef}
          role="listbox"
          aria-label="Search results"
          className="max-h-[55vh] overflow-y-auto p-2"
        >
          {filteredEntries.length === 0 ? (
            <li className="px-3 py-8 text-center text-sm text-[#64748B]">
              No matching pages, projects, or topics found.
            </li>
          ) : (
            filteredEntries.map((entry, idx) => {
              const active = idx === selectedIndex;
              return (
                <li
                  key={entry.id}
                  id={`command-palette-option-${entry.id}`}
                  data-index={idx}
                  role="option"
                  aria-selected={active}
                >
                  <button
                    type="button"
                    tabIndex={-1}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={() => navigateTo(entry.href)}
                    className={`flex w-full items-center justify-between gap-3 rounded border-l-2 px-3 py-2.5 text-left transition-colors duration-100 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                      active
                        ? "border-[#0F766E] bg-[#F0FDFA] text-[#0B1F3A]"
                        : "border-transparent text-[#0F172A] hover:bg-[#F8FAFC]"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="shrink-0">{renderGroupIcon(entry.group)}</span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{entry.title}</p>
                        <p className="truncate text-xs text-[#64748B]">{entry.subtitle}</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 font-mono-tech text-[10px] text-[#475569]">
                        {entry.group}
                      </span>
                      {active ? <ArrowRight className="h-3.5 w-3.5 text-[#0F766E]" /> : null}
                    </div>
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 font-mono-tech text-[11px] text-[#64748B]">
          <span>↑↓ Navigate · ↵ Open · Esc Close</span>
          <span>Ctrl+K</span>
        </div>
      </div>
    </div>
  );
}
