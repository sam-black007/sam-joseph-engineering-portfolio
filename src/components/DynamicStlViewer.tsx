"use client";

import dynamic from "next/dynamic";
import type { StlModelViewerProps } from "./StlModelViewer";

export const DynamicStlViewer = dynamic<StlModelViewerProps>(
  () => import("./StlModelViewer").then((m) => m.StlModelViewer),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-72 items-center justify-center rounded border border-[#CBD5E1] bg-[#081426] font-mono-tech text-xs text-[#94A3B8]">
        Loading interactive 3D CAD viewer...
      </div>
    ),
  },
);
