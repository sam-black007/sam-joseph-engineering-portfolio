"use client";

import { useMemo, useState } from "react";
import { withBasePath } from "@/lib/assetPath";
import { AutoPlayLoopVideo } from "@/components/AutoPlayLoopVideo";

function isVideoUrl(url: string): boolean {
  return /\.(mp4|webm|mov)(\?.*)?$/i.test(url);
}

export interface MediaLightboxItem {
  url: string;
  caption: string;
  category?: string;
}

export interface MediaLightboxViewerProps {
  items: MediaLightboxItem[];
}

export function MediaLightboxViewer({ items }: MediaLightboxViewerProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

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

  if (items.length === 0) return null;

  return (
    <div className="space-y-4">
      {categories.length > 1 ? (
        <div
          role="tablist"
          aria-label="Filter media assets by category"
          className="flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[36px] rounded border px-3 py-1 font-mono-tech text-xs font-medium transition-all duration-150 active:scale-[0.98] ${
                  active
                    ? "border-[#0F766E] bg-[#0F766E] text-[#FFFFFF]"
                    : "border-[#CBD5E1] bg-[#F8FAFC] text-[#475569] hover:border-[#0F766E] hover:text-[#0B1F3A]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      ) : null}

      <div
        key={selectedCategory}
        className="tab-panel-enter grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filteredItems.map((item) => (
          <figure
            key={item.url}
            className="flex flex-col overflow-hidden rounded border border-[#CBD5E1] bg-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F766E] hover:shadow-md"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#081426]">
              {isVideoUrl(item.url) ? (
                <AutoPlayLoopVideo
                  src={item.url}
                  ariaLabel={item.caption}
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={withBasePath(item.url)}
                  alt={item.caption}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              )}
              {item.category ? (
                <span className="absolute left-2.5 top-2.5 rounded border border-[#132D52] bg-[#081426]/85 px-2 py-0.5 font-mono-tech text-[10px] font-medium text-[#F0FDFA]">
                  {item.category}
                </span>
              ) : null}
            </div>
            <figcaption className="border-t border-[#E2E8F0] p-3 text-xs leading-relaxed text-[#475569]">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
