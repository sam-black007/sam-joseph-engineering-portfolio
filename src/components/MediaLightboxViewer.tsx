"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { withBasePath } from "@/lib/assetPath";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

export interface MediaLightboxItem {
  url: string;
  caption: string;
  category?: string;
}

export interface MediaLightboxViewerProps {
  items: MediaLightboxItem[];
}

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.25;

export function MediaLightboxViewer({ items }: MediaLightboxViewerProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const categories = useMemo(() => {
    const unique: string[] = [];
    for (const item of items) {
      if (item.category && !unique.includes(item.category)) {
        unique.push(item.category);
      }
    }
    return ["All", ...unique];
  }, [items]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  const resetView = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const openModal = useCallback(
    (index: number, trigger?: HTMLButtonElement | null) => {
      if (trigger) lastTriggerRef.current = trigger;
      setActiveIndex(index);
      resetView();
    },
    [resetView]
  );

  const closeModal = useCallback(() => {
    setActiveIndex(null);
    resetView();
    setIsDragging(false);
    dragStartRef.current = null;
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, [resetView]);

  const showPrev = useCallback(() => {
    if (filteredItems.length === 0) return;
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev - 1 + filteredItems.length) % filteredItems.length
    );
    resetView();
  }, [filteredItems.length, resetView]);

  const showNext = useCallback(() => {
    if (filteredItems.length === 0) return;
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % filteredItems.length));
    resetView();
  }, [filteredItems.length, resetView]);

  const adjustZoom = useCallback((delta: number) => {
    setZoom((prev) => {
      const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number((prev + delta).toFixed(2))));
      if (next <= 1) {
        setPan({ x: 0, y: 0 });
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      } else if (event.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, closeModal, showPrev, showNext]);

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    event.preventDefault();
    const delta = event.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP;
    adjustZoom(delta);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = event.clientX - dragStartRef.current.x;
    const dy = event.clientY - dragStartRef.current.y;
    setPan({
      x: dragStartRef.current.panX + dx,
      y: dragStartRef.current.panY + dy,
    });
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const currentItem =
    activeIndex !== null && filteredItems[activeIndex] ? filteredItems[activeIndex] : null;

  if (items.length === 0) {
    return (
      <div className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-6 text-sm text-[#64748B]">
        No media items available.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {categories.length > 1 ? (
        <div
          role="group"
          aria-label="Filter media by category"
          className="flex flex-wrap items-center gap-2"
        >
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setActiveIndex(null);
                }}
                className={`rounded border px-3 py-1.5 font-mono-tech text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                  active
                    ? "border-[#0F766E] bg-[#0F766E] text-white"
                    : "border-[#CBD5E1] bg-white text-[#475569] hover:border-[#0F766E]/50 hover:text-[#0B1F3A]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item, idx) => (
          <button
            key={`${item.url}-${idx}`}
            type="button"
            onClick={(e) => openModal(idx, e.currentTarget)}
            className="group flex flex-col overflow-hidden rounded border border-[#E2E8F0] bg-white text-left transition-colors hover:border-[#0F766E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-[#081426]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(item.url)}
                alt={item.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
              />
              {item.category ? (
                <span className="absolute top-2 left-2 rounded border border-[#0F766E]/40 bg-[#081426]/85 px-2 py-0.5 font-mono-tech text-[10px] font-medium text-[#5EEAD4]">
                  {item.category}
                </span>
              ) : null}
            </div>
            <div className="p-3">
              <p className="line-clamp-2 text-xs font-medium text-[#0F172A]">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {currentItem && activeIndex !== null ? (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Media viewer: ${currentItem.caption}`}
          className="fixed inset-0 z-50 flex flex-col bg-[#081426]/95 text-white backdrop-blur-sm"
        >
          {/* Top toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#081426] px-4 py-3">
            <div className="flex items-center gap-2.5">
              {currentItem.category ? (
                <span className="rounded border border-[#0F766E]/60 bg-[#0F766E]/20 px-2.5 py-0.5 font-mono-tech text-xs font-medium text-[#5EEAD4]">
                  {currentItem.category}
                </span>
              ) : null}
              <span className="font-mono-tech text-xs text-slate-300">
                {activeIndex + 1} / {filteredItems.length}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => adjustZoom(-ZOOM_STEP)}
                disabled={zoom <= MIN_ZOOM}
                aria-label="Zoom out"
                title="Zoom out"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded border border-white/15 bg-white/5 p-2 text-slate-100 transition-colors hover:bg-white/10 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4]"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="min-w-[3.25rem] text-center font-mono-tech text-xs text-slate-200">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => adjustZoom(ZOOM_STEP)}
                disabled={zoom >= MAX_ZOOM}
                aria-label="Zoom in"
                title="Zoom in"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded border border-white/15 bg-white/5 p-2 text-slate-100 transition-colors hover:bg-white/10 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4]"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={resetView}
                aria-label="Reset view"
                title="Reset view"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded border border-white/15 bg-white/5 px-3 py-2 font-mono-tech text-xs text-slate-100 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
              <a
                href={withBasePath(currentItem.url)}
                download
                aria-label="Download media"
                title="Download media"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded border border-[#0F766E] bg-[#0F766E] px-3 py-2 font-mono-tech text-xs font-medium text-white transition-colors hover:bg-[#0D9488] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4]"
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Download</span>
              </a>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeModal}
                aria-label="Close media viewer"
                title="Close (Escape)"
                className="ml-1 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded border border-white/15 bg-white/5 p-2 text-slate-100 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Viewport */}
          <div
            onWheel={handleWheel}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`relative flex flex-1 touch-none items-center justify-center overflow-hidden select-none ${
              isDragging ? "cursor-grabbing" : zoom > 1 ? "cursor-grab" : "cursor-default"
            }`}
          >
            {filteredItems.length > 1 ? (
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous image"
                className="absolute left-3 z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/20 bg-[#081426]/80 p-2.5 text-white transition-colors hover:border-[#5EEAD4] hover:bg-[#0B1F3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            ) : null}

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={withBasePath(currentItem.url)}
              alt={currentItem.caption}
              draggable={false}
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
              }}
              className="max-h-[78vh] max-w-[88vw] object-contain transition-transform duration-75 ease-out"
            />

            {filteredItems.length > 1 ? (
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next image"
                className="absolute right-3 z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/20 bg-[#081426]/80 p-2.5 text-white transition-colors hover:border-[#5EEAD4] hover:bg-[#0B1F3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            ) : null}
          </div>

          {/* Caption bar */}
          <div className="border-t border-white/10 bg-[#081426] px-4 py-3 text-center">
            <p className="mx-auto max-w-3xl text-sm text-slate-200">{currentItem.caption}</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
