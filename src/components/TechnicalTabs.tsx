"use client";

import { useState } from "react";

export interface TechnicalTabItem {
  id: string;
  label: string;
  count?: number;
}

interface TechnicalTabsProps {
  tabs: TechnicalTabItem[];
  defaultTabId?: string;
  onTabChange?: (tabId: string) => void;
  ariaLabel?: string;
  children?: (activeTabId: string) => React.ReactNode;
}

/**
 * Segmented control adapted from 21st.dev Animated Tabs (id: 1115 by ibelick),
 * themed with Lab Blueprint Dossier tokens and WCAG 2.2 AA tab semantics.
 */
export function TechnicalTabs({
  tabs,
  defaultTabId,
  onTabChange,
  ariaLabel = "Technical section tabs",
  children,
}: TechnicalTabsProps) {
  const [activeId, setActiveId] = useState<string>(
    defaultTabId ?? tabs[0]?.id ?? "",
  );

  const handleSelect = (id: string) => {
    setActiveId(id);
    onTabChange?.(id);
  };

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="inline-flex max-w-full flex-wrap gap-1.5 rounded border border-[#CBD5E1] bg-[#F8FAFC] p-1.5"
      >
        {tabs.map((tab) => {
          const active = activeId === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              data-checked={active ? "true" : "false"}
              onClick={() => handleSelect(tab.id)}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded px-3.5 py-2 font-mono-tech text-xs font-medium transition-all duration-200 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 sm:min-h-[36px] ${
                active
                  ? "border border-[#0B1F3A] bg-[#0B1F3A] text-[#FFFFFF] shadow-xs"
                  : "border border-transparent text-[#475569] hover:bg-[#FFFFFF] hover:text-[#0B1F3A]"
              }`}
            >
              <span>{tab.label}</span>
              {typeof tab.count === "number" ? (
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] ${
                    active
                      ? "bg-[#132D52] text-[#5EEAD4]"
                      : "bg-[#E2E8F0] text-[#0F172A]"
                  }`}
                >
                  {tab.count}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {children ? (
        <div key={activeId} className="tab-panel-enter">
          {children(activeId)}
        </div>
      ) : null}
    </div>
  );
}
