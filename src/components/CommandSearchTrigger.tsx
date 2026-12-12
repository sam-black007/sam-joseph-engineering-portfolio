"use client";

import { Search } from "lucide-react";
import { projects } from "@/data/projects";

export function CommandSearchTrigger() {
  const openPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <button
      type="button"
      onClick={openPalette}
      aria-label="Open command palette to search projects, CAD, and research"
      className="group inline-flex min-h-[44px] w-full items-center justify-between gap-3 rounded border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2 text-left transition-colors duration-150 hover:border-[#0F766E] hover:bg-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] motion-reduce:transition-none sm:w-auto sm:min-w-[280px]"
    >
      <span className="flex items-center gap-2.5 text-xs text-[#475569] group-hover:text-[#0B1F3A]">
        <Search className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
        <span>Search {projects.length} systems, CAD, stack...</span>
      </span>
      <kbd className="rounded border border-[#CBD5E1] bg-[#FFFFFF] px-1.5 py-0.5 font-mono-tech text-[10px] font-medium text-[#475569] shadow-2xs">
        Ctrl+K
      </kbd>
    </button>
  );
}
