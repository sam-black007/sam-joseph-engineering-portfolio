"use client";

import { useEffect, useState } from "react";

export interface DossierTocItem {
  id: string;
  label: string;
}

interface DossierIndexProps {
  items: DossierTocItem[];
}

export function DossierIndex({ items }: DossierIndexProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    if (items.length === 0) return;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      {
        rootMargin: "-96px 0px -65% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <>
      {/* Mobile / Tablet Compact Horizontal Jump Bar */}
      <nav
        aria-label="Case study quick jump"
        className="mb-4 max-w-full overflow-x-auto rounded border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 lg:hidden"
      >
        <ul className="flex items-center gap-2 whitespace-nowrap">
          {items.map((item) => {
            const active = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active ? "location" : undefined}
                  className={`inline-flex min-h-[44px] items-center rounded border px-3 py-1.5 font-mono-tech text-xs transition-colors ${
                    active
                      ? "border-[#0F766E] bg-[#F0FDFA] font-semibold text-[#115E59]"
                      : "border-[#CBD5E1] bg-[#FFFFFF] text-[#475569] hover:border-[#0F766E] hover:text-[#0B1F3A]"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Desktop Sticky Dossier Index */}
      <aside className="hidden lg:col-span-3 lg:block">
        <div className="sticky top-24 rounded border border-[#CBD5E1] bg-[#F8FAFC] p-4">
          <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[#0F766E]">
            DOSSIER INDEX
          </p>
          <nav aria-label="Case study sections" className="mt-3">
            <ul className="space-y-1">
              {items.map((item) => {
                const active = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={active ? "location" : undefined}
                      className={`block rounded-r border-l-2 px-2.5 py-1.5 font-mono-tech text-xs transition-colors ${
                        active
                          ? "border-[#0F766E] bg-[#FFFFFF] font-semibold text-[#0B1F3A]"
                          : "border-transparent text-[#475569] hover:bg-[#FFFFFF] hover:text-[#0B1F3A]"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </aside>
    </>
  );
}
