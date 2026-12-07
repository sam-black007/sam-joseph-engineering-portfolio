"use client";

import { useEffect, useState } from "react";

const DOMAIN_PHRASES = [
  "Engineering Intelligent Systems. Building Real-World Machines.",
  "Hardware-Integrated AI. Autonomous Robotics & Embedded Control.",
  "UAV Airframe CAD, SimScale CFD/FEA & Physical Prototyping.",
  "From SolidWorks & 3D Printing to ROS 2 & Edge Intelligence.",
  "Mechatronic Systems, Sensor Fusion & Real-World Testing.",
];

export function HeroTypewriter() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(DOMAIN_PHRASES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const currentPhrase = DOMAIN_PHRASES[phraseIndex];

    if (!isDeleting && charCount === currentPhrase.length) {
      const pauseTimer = window.setTimeout(() => setIsDeleting(true), 2200);
      return () => window.clearTimeout(pauseTimer);
    }

    if (isDeleting && charCount === 0) {
      const nextTimer = window.setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % DOMAIN_PHRASES.length);
      }, 240);
      return () => window.clearTimeout(nextTimer);
    }

    const stepDelay = isDeleting ? 22 : 38;
    const tickTimer = window.setTimeout(() => {
      setCharCount((prev) => prev + (isDeleting ? -1 : 1));
    }, stepDelay);

    return () => window.clearTimeout(tickTimer);
  }, [charCount, isDeleting, phraseIndex, reducedMotion]);

  const displayText = reducedMotion
    ? DOMAIN_PHRASES[0]
    : DOMAIN_PHRASES[phraseIndex].slice(0, charCount);

  return (
    <p
      className="min-h-[3.25rem] font-heading text-lg font-medium text-[#0F766E] sm:min-h-[1.85rem] sm:text-xl"
      aria-label={DOMAIN_PHRASES[0]}
    >
      <span aria-hidden="true">{displayText}</span>
      {!reducedMotion ? (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[2px] animate-pulse bg-[#0D9488]"
        />
      ) : null}
    </p>
  );
}
