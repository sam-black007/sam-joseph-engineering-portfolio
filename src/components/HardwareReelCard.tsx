"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { withBasePath } from "@/lib/assetPath";

interface HardwareReelCardProps {
  src: string;
  tag: string;
  title: string;
  href: string;
}

export function HardwareReelCard({
  src,
  tag,
  title,
  href,
}: HardwareReelCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleHoverStart = () => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.muted = true;
    void video.play().catch(() => {
      // Ignore autoplay policy rejections
    });
  };

  const handleHoverEnd = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
  };

  return (
    <div
      onMouseEnter={handleHoverStart}
      onMouseLeave={handleHoverEnd}
      className="flex flex-col justify-between overflow-hidden rounded border border-[#CBD5E1] bg-[#FFFFFF] transition-colors hover:border-[#0F766E]"
    >
      <div className="bg-[#081426]">
        <video
          ref={videoRef}
          src={withBasePath(src)}
          controls
          muted
          loop
          playsInline
          preload="metadata"
          className="aspect-video w-full object-contain"
        />
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-[#E2E8F0] p-4">
        <div>
          <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#0F766E]">
            {tag}
          </p>
          <h3 className="mt-0.5 font-heading text-sm font-semibold text-[#0B1F3A]">
            {title}
          </h3>
        </div>
        <Link
          href={href}
          className="inline-flex shrink-0 items-center gap-1 font-mono-tech text-xs font-semibold text-[#0F766E] hover:underline"
        >
          <span>Dossier</span>
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}
