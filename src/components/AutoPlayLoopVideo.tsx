"use client";

import { useEffect, useRef } from "react";
import { withBasePath } from "@/lib/assetPath";

interface AutoPlayLoopVideoProps {
  src: string;
  poster?: string;
  className?: string;
  ariaLabel?: string;
}

export function AutoPlayLoopVideo({
  src,
  poster,
  className = "",
  ariaLabel,
}: AutoPlayLoopVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    el.muted = true;
    el.defaultMuted = true;
    el.loop = true;
    el.playsInline = true;

    const tryPlay = () => {
      if (el.paused) {
        const p = el.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {});
        }
      }
    };

    tryPlay();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            tryPlay();
          }
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    el.addEventListener("canplay", tryPlay);
    el.addEventListener("loadeddata", tryPlay);

    return () => {
      observer.disconnect();
      el.removeEventListener("canplay", tryPlay);
      el.removeEventListener("loadeddata", tryPlay);
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      src={withBasePath(src)}
      poster={poster ? withBasePath(poster) : undefined}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      disablePictureInPicture
      controlsList="nodownload nofullscreen noremoteplayback"
      aria-label={ariaLabel}
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
