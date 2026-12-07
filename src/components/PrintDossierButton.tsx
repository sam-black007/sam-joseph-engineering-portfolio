"use client";

import { Printer } from "lucide-react";

interface PrintDossierButtonProps {
  label?: string;
}

export function PrintDossierButton({
  label = "Print / Save Dossier (PDF)",
}: PrintDossierButtonProps) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-1.5 rounded border border-[#CBD5E1] bg-[#FFFFFF] px-3.5 py-2 font-mono-tech text-xs font-medium text-[#0B1F3A] transition-colors hover:border-[#0F766E] hover:text-[#0F766E]"
    >
      <Printer className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
