"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { CommandPalette } from "@/components/CommandPalette";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/ai-robotics", label: "AI & Robotics" },
  { href: "/manufacturing", label: "Manufacturing" },
  { href: "/skills", label: "Skills" },
  { href: "/research", label: "Research" },
  { href: "/achievements", label: "Achievements" },
  { href: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        window.requestAnimationFrame(() => {
          menuBtnRef.current?.focus();
        });
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <>
      <ScrollProgress />
      <header className="sticky top-0 z-40 h-16 border-b border-[#E2E8F0] bg-[#FFFFFF]">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-[#0B1F3A] transition-colors hover:text-[#0F766E]"
        >
          <span className="font-heading text-base font-bold tracking-tight sm:text-lg">
            SAM JOSEPH THIMOTHY
          </span>
          <span className="rounded border border-[#0F766E]/30 bg-[#F0FDFA] px-2 py-0.5 font-mono-tech text-[11px] font-medium text-[#115E59] lg:hidden xl:inline-flex">
            ENG // LAB
          </span>
        </Link>

        <div className="hidden items-center gap-1.5 lg:flex xl:gap-2">
          <nav aria-label="Primary navigation">
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`whitespace-nowrap rounded px-2 py-2 text-xs font-medium transition-colors xl:px-3 xl:text-sm ${
                        active
                          ? "bg-[#F0FDFA] text-[#0F766E]"
                          : "text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0B1F3A]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            aria-label="Open command palette (Ctrl+K)"
            className="inline-flex items-center gap-2 rounded border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-medium text-[#475569] transition-colors hover:border-[#0F766E]/50 hover:text-[#0B1F3A]"
          >
            <Search className="h-3.5 w-3.5 text-[#0F766E]" />
            <kbd className="font-mono-tech text-[11px] text-[#64748B]">Ctrl+K</kbd>
          </button>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle compact />
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            aria-label="Search site (Ctrl+K)"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded border border-[#CBD5E1] bg-[#FFFFFF] p-2 text-[#0B1F3A] transition-colors hover:bg-[#F8FAFC]"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            ref={menuBtnRef}
            type="button"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded border border-[#CBD5E1] bg-[#FFFFFF] p-2 text-[#0B1F3A] transition-colors hover:bg-[#F8FAFC]"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="border-b border-[#E2E8F0] bg-[#FFFFFF] px-4 py-4 shadow-sm lg:hidden"
        >
          <nav aria-label="Mobile navigation">
            <ul className="space-y-1">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[44px] items-center rounded border px-3 py-2.5 text-sm font-medium transition-colors ${
                        active
                          ? "border-[#0F766E]/30 bg-[#F0FDFA] text-[#0F766E]"
                          : "border-transparent text-[#0F172A] hover:border-[#E2E8F0] hover:bg-[#F8FAFC]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      ) : null}
    </header>
    <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    </>
  );
}
