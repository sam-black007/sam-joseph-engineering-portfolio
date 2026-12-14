"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { withBasePath } from "@/lib/assetPath";

interface CadFeaComparisonSliderProps {
  beforeSrc: string;
  beforeLabel: string;
  afterSrc: string;
  afterLabel: string;
}

export function CadFeaComparisonSlider({
  beforeSrc,
  beforeLabel,
  afterSrc,
  afterLabel,
}: CadFeaComparisonSliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className="rounded border border-[#CBD5E1] bg-[#081426] p-4 text-[#FFFFFF]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          <span>INTERACTIVE COMPARISON // CAD GEOMETRY VS. FEA STRESS</span>
        </div>
        <span className="font-mono-tech text-[11px] text-[#94A3B8]">
          Drag slider ({position}%)
        </span>
      </div>

      <div className="relative aspect-[16/9] w-full overflow-hidden rounded border border-[#1E3A5F] bg-[#0B1F3A] select-none">
        {/* Base Layer: After (FEA Stress Contours) */}
        <img
          src={withBasePath(afterSrc)}
          alt={afterLabel}
          className="absolute inset-0 h-full w-full object-contain bg-[#111827]"
        />

        {/* Clipped Layer: Before (Parametric CAD) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={withBasePath(beforeSrc)}
            alt={beforeLabel}
            className="h-full w-full object-contain bg-[#111827]"
          />
        </div>

        {/* Divider Line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#0D9488] shadow-[0_0_8px_rgba(13,148,136,0.9)]"
          style={{ left: `${position}%` }}
        />

        {/* Corner Labels */}
        <span className="pointer-events-none absolute left-3 top-3 rounded bg-[#081426]/85 px-2 py-1 font-mono-tech text-[10px] font-semibold text-[#5EEAD4]">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded bg-[#081426]/85 px-2 py-1 font-mono-tech text-[10px] font-semibold text-[#FDE68A]">
          {afterLabel}
        </span>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <label htmlFor="cad-fea-slider" className="sr-only">
          Compare CAD geometry and FEA stress contours
        </label>
        <input
          id="cad-fea-slider"
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="h-2 w-full cursor-pointer accent-[#0D9488]"
        />
      </div>
    </div>
  );
}
