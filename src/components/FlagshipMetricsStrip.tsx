"use client";

import { useEffect, useRef, useState } from "react";

interface MetricSpec {
  target: number;
  suffix: string;
  label: string;
  detail: string;
}

const METRICS: MetricSpec[] = [
  {
    target: 16,
    suffix: "",
    label: "SYSTEM CASE STUDIES",
    detail: "Robotics, UAV, Embedded & AI",
  },
  {
    target: 17,
    suffix: "",
    label: "TECHNICAL DOMAINS",
    detail: "CAD & FEA to Edge-AI Execution",
  },
  {
    target: 4,
    suffix: "",
    label: "INDUSTRY & R&D ORGS",
    detail: "Skylume, RoboHatch, Symbionic, Edu-versity",
  },
  {
    target: 27,
    suffix: "",
    label: "VERIFIED LAB ARTIFACTS",
    detail: "Photos, CAD, FEA & Test Clips",
  },
];

function AnimatedCount({ target, suffix }: { target: number; suffix: string }) {
  const [value, setValue] = useState(target);
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated.current) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;
        observer.disconnect();

        const duration = 650;
        const start = performance.now();

        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(target * eased));
          if (progress < 1) {
            window.requestAnimationFrame(tick);
          }
        };

        window.requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export function FlagshipMetricsStrip() {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {METRICS.map((metric) => (
        <div
          key={metric.label}
          className="rounded border border-[#CBD5E1] bg-[#FFFFFF] p-5 shadow-2xs"
        >
          <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-[#0F766E]">
            {metric.label}
          </p>
          <p className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#0B1F3A] sm:text-4xl">
            <AnimatedCount target={metric.target} suffix={metric.suffix} />
          </p>
          <p className="mt-1 font-mono-tech text-[11px] text-[#64748B]">
            {metric.detail}
          </p>
        </div>
      ))}
    </div>
  );
}
