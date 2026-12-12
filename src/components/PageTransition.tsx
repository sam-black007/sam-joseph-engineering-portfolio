"use client";

import { usePathname } from "next/navigation";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      <div
        key={`sweep-${pathname}`}
        aria-hidden="true"
        className="route-sweep pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-gradient-to-r from-[#0F766E] via-[#F59E0B] to-[#0F766E] print:hidden"
      />
      <div key={pathname} className="page-enter">
        {children}
      </div>
    </>
  );
}
