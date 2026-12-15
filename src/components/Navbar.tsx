"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  Bot,
  Briefcase,
  Cpu,
  Factory,
  FileText,
  FolderKanban,
  Mail,
  Menu,
  Search,
  User,
  X,
} from "lucide-react";
import { CommandPalette } from "@/components/CommandPalette";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ThemeToggle } from "@/components/ThemeToggle";

const DESKTOP_NAV_LINKS = [
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/experience", label: "Experience", icon: Briefcase },
  { href: "/manufacturing", label: "Manufacturing", icon: Factory },
  { href: "/skills", label: "Skills", icon: Cpu },
  { href: "/achievements", label: "Awards & Certs", icon: Award },
  { href: "/about", label: "About", icon: User },
  { href: "/cv", label: "CV", icon: FileText },
] as const;

const MOBILE_NAV_LINKS = [
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/experience", label: "Experience", icon: Briefcase },
  { href: "/ai-robotics", label: "AI & Robotics", icon: Bot },
  { href: "/manufacturing", label: "Manufacturing", icon: Factory },
  { href: "/skills", label: "Skills", icon: Cpu },
  { href: "/achievements", label: "Awards & Certs", icon: Award },
  { href: "/about", label: "About", icon: User },
  { href: "/cv", label: "CV", icon: FileText },
  { href: "/contact", label: "Contact", icon: Mail },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const navListRef = useRef<HTMLUListElement | null>(null);
  const [pillStyle, setPillStyle] = useState<{
    left: number;
    width: number;
    visible: boolean;
  }>({ left: 0, width: 0, visible: false });

  const isActive = useCallback(
    (href: string) =>
      pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)),
    [pathname],
  );

  useEffect(() => {
    const updatePill = () => {
      const list = navListRef.current;
      if (!list) return;
      const activeEl = list.querySelector<HTMLElement>('[aria-current="page"]');
      if (!activeEl) {
        setPillStyle((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        return;
      }
      const target = activeEl.parentElement ?? activeEl;
      setPillStyle({
        left: target.offsetLeft,
        width: target.offsetWidth,
        visible: true,
      });
    };

    updatePill();
    window.addEventListener("resize", updatePill);
    return () => window.removeEventListener("resize", updatePill);
  }, [pathname, isActive]);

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

  return (
    <>
      <ScrollProgress />
      <header className="sticky top-0 z-40 h-16 border-b border-[#E2E8F0] bg-[#FFFFFF]">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group inline-flex shrink-0 items-center gap-2.5 text-[#0B1F3A] transition-all duration-200 hover:text-[#0F766E]"
        >
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#CBD5E1] bg-[#F0FDFA] text-[#0F766E] transition-all duration-200 group-hover:border-[#0F766E]/50 group-hover:bg-[#0F766E] group-hover:text-[#FFFFFF]">
            <Cpu className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col whitespace-nowrap font-heading text-sm font-bold leading-[1.1] tracking-tight sm:text-[15px]">
            <span>SAM JOSEPH</span>
            <span>THIMOTHY</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1.5 lg:flex xl:gap-2">
          <nav aria-label="Primary navigation">
            <ul
              ref={navListRef}
              className="relative flex items-center gap-0.5 xl:gap-1"
            >
              {/* Sliding Active Pill Indicator */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 rounded-md border border-[#0F766E]/30 bg-[#F0FDFA] shadow-xs transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none ${
                  pillStyle.visible ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  transform: `translateX(${pillStyle.left}px)`,
                  width: `${pillStyle.width}px`,
                }}
              >
                <span className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-[#0F766E]" />
              </span>

              {DESKTOP_NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                const Icon = item.icon;
                return (
                  <li key={item.href} className="relative z-10">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`group relative inline-flex items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-1.5 text-xs font-medium transition-colors duration-200 xl:gap-1.5 xl:px-2 xl:text-[13px] ${
                        active
                          ? "text-[#0F766E]"
                          : "text-[#475569] hover:text-[#0B1F3A]"
                      }`}
                    >
                      <Icon
                        className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6 ${
                          active
                            ? "text-[#0F766E]"
                            : "text-[#64748B] group-hover:text-[#0F766E]"
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link
            href="/contact"
            aria-current={isActive("/contact") ? "page" : undefined}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-[#FFFFFF] shadow-xs transition-colors hover:bg-[#115E59] xl:text-[13px]"
          >
            <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Contact</span>
          </Link>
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
              {MOBILE_NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[44px] items-center gap-2.5 rounded-md border px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                        active
                          ? "border-[#0F766E]/30 bg-[#F0FDFA] text-[#0F766E]"
                          : "border-transparent text-[#0F172A] hover:border-[#E2E8F0] hover:bg-[#F8FAFC]"
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 transition-colors duration-200 ${
                          active ? "text-[#0F766E]" : "text-[#64748B]"
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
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
