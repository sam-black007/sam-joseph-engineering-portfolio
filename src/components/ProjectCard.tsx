"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProjectItem } from "@/data/types";
import { DomainBadge } from "./DomainBadge";
import { withBasePath } from "@/lib/assetPath";

interface ProjectCardProps {
  project: ProjectItem;
}

const STATUS_TONE_MAP: Record<
  ProjectItem["statusTone"],
  "teal" | "navy" | "caution"
> = {
  verified: "teal",
  testing: "navy",
  caution: "caution",
};

export function ProjectCard({ project }: ProjectCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const topSpecs = project.specs.slice(0, 3);
  const topCategories = project.categories.slice(0, 2);
  const mediaCount =
    project.media.gallery?.length ?? (project.media.primaryImage ? 1 : 0);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: Number((-y * 5).toFixed(2)), ry: Number((x * 5).toFixed(2)) });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      className="group flex flex-col justify-between rounded border border-[#CBD5E1] bg-[#FFFFFF] transition-[transform,border-color,box-shadow] duration-200 hover:border-[#0F766E] hover:shadow-md motion-reduce:transform-none motion-reduce:transition-none"
    >
      <div>
        {/* 16:10 Media Slot */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t border-b border-[#E2E8F0] bg-[#0B1F3A]">
          {mediaCount > 0 ? (
            <span className="absolute right-2.5 top-2.5 z-10 rounded border border-[#132D52] bg-[#081426]/85 px-2 py-0.5 font-mono-tech text-[10px] font-medium text-[#F8FAFC]">
              {project.liveUrl?.includes("linkedin.com")
                ? "VIDEO POST"
                : `${mediaCount} MEDIA`}
            </span>
          ) : null}
          {project.media.primaryVideo ? (
            <video
              src={withBasePath(project.media.primaryVideo)}
              poster={
                project.media.primaryImage
                  ? withBasePath(project.media.primaryImage)
                  : undefined
              }
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            />
          ) : project.media.primaryImage && !imgFailed ? (
            <Image
              src={withBasePath(project.media.primaryImage)}
              alt={`${project.title} system preview`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transform-none"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between p-4 text-[#FFFFFF]">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#0D9488]">
                  SCHEMATIC // {project.slug}
                </span>
                <span className="rounded border border-[#0F766E] bg-[#132D52] px-1.5 py-0.5 font-mono-tech text-[10px] text-[#F0FDFA]">
                  {project.roleAndContribution.ownershipType.toUpperCase()}
                </span>
              </div>

              <div className="my-auto space-y-1.5 py-2">
                {project.architectureNodes.slice(0, 3).map((node, idx) => (
                  <div
                    key={`${node.layer}-${idx}`}
                    className="flex items-center justify-between rounded border border-[#132D52] bg-[#081426] px-2.5 py-1.5"
                  >
                    <span className="font-mono-tech text-[10px] text-[#0D9488]">
                      L{idx + 1}
                    </span>
                    <span className="truncate px-2 text-xs font-medium text-[#F8FAFC]">
                      {node.layer}
                    </span>
                    <span className="font-mono-tech text-[10px] text-[#64748B]">
                      {node.components.length}N
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-[#132D52] pt-2 font-mono-tech text-[10px] text-[#64748B]">
                <span>DOSSIER SPECIFICATION</span>
                <span>16:10 CAD/SYS</span>
              </div>
            </div>
          )}
        </div>

        {/* Card Body */}
        <div className="space-y-3 p-5">
          <div className="flex flex-wrap items-center gap-1.5">
            <DomainBadge
              label={project.status}
              tone={STATUS_TONE_MAP[project.statusTone]}
            />
            {topCategories.map((cat) => (
              <DomainBadge key={cat} label={cat} tone="neutral" />
            ))}
          </div>

          <div>
            <h3 className="font-heading text-lg font-semibold leading-snug text-[#0B1F3A] group-hover:text-[#0F766E]">
              <Link href={`/projects/${project.slug}`} className="hover:underline">
                {project.title}
              </Link>
            </h3>
            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#475569]">
              {project.summary}
            </p>
          </div>

          {topSpecs.length > 0 ? (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {topSpecs.map((spec) => (
                <span
                  key={spec.label}
                  className="inline-flex items-center gap-1 rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono-tech text-[11px] text-[#475569]"
                >
                  <span className="text-[#64748B]">{spec.label}:</span>
                  <span className="font-medium text-[#0F172A]">{spec.value}</span>
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {/* Card Footer */}
      <div className="flex items-center justify-between gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono-tech text-[11px] text-[#475569]">
            {project.roleAndContribution.ownershipType}
          </span>
          {project.stlModel ? (
            <span className="rounded border border-[#0F766E]/30 bg-[#F0FDFA] px-1.5 py-0.5 font-mono-tech text-[10px] font-medium text-[#115E59]">
              3D CAD
            </span>
          ) : null}
          {project.media.primaryVideo ? (
            <span className="rounded border border-[#0B1F3A]/20 bg-[#FFFFFF] px-1.5 py-0.5 font-mono-tech text-[10px] font-medium text-[#0B1F3A]">
              VIDEO
            </span>
          ) : null}
        </div>
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[#0F766E] transition-colors hover:text-[#115E59]"
        >
          <span>Case Study</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
