"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { CrestLogo } from "./CrestLogo";
import { PROFILE } from "@/data/profile";

const NAV_ITEMS = [
  { id: "journey", label: "Journey", href: "/#journey" },
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "stack", label: "Stack", href: "/#stack" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [scrollActiveId, setScrollActiveId] = useState<string>("journey");
  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [pill, setPill] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  useEffect(() => {
    if (pathname === "/projects") return;

    const sectionIds = ["journey", "projects-preview", "stack", "contact"];
    const onScroll = () => {
      const y = window.scrollY + 180;
      let current = "journey";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) {
          current = id === "projects-preview" ? "projects" : id;
        }
      }
      setScrollActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const activeId = pathname === "/projects" ? "projects" : scrollActiveId;

  const updatePill = useCallback(() => {
    const activeEl = linkRefs.current[activeId];
    const navEl = navRef.current;
    if (!activeEl || !navEl) return;
    setPill({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: true,
    });
  }, [activeId]);

  useLayoutEffect(() => {
    updatePill();
    window.addEventListener("resize", updatePill);
    return () => window.removeEventListener("resize", updatePill);
  }, [updatePill]);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 pt-3.5 pb-4 pointer-events-none bg-gradient-to-b from-[#0e0e11] via-[#0e0e11]/75 to-transparent">
      <div className="mx-auto max-w-6xl flex items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={`${PROFILE.name}, home`}
          className="pointer-events-auto group inline-flex items-center gap-2.5 rounded-full border border-[#26262d] bg-[#0e0e11]/90 px-3 py-1.5 backdrop-blur-md transition-colors hover:border-[#fff500]/60"
        >
          <CrestLogo className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
          <span className="font-mono-code text-sm font-bold tracking-tight text-[#f1f1ec]">
            {PROFILE.handle}
          </span>
        </Link>

        <nav
          ref={navRef}
          aria-label="Main navigation"
          className="pointer-events-auto relative inline-flex items-center gap-0.5 rounded-full border border-[#26262d] bg-[#15151a]/95 p-1 backdrop-blur-md shadow-[0_12px_32px_-12px_rgba(0,0,0,0.85)]"
        >
          {/* Sliding yellow active pill */}
          <span
            aria-hidden="true"
            style={{
              transform: `translateX(${pill.left}px)`,
              width: `${pill.width}px`,
              opacity: pill.ready ? 1 : 0,
              transition:
                "transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), width 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.2s",
            }}
            className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-[#fff500] shadow-[0_0_20px_rgba(255,245,0,0.28)]"
          />

          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                ref={(el) => {
                  linkRefs.current[item.id] = el;
                }}
                href={item.href}
                onClick={() => setScrollActiveId(item.id)}
                className={`relative z-10 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors duration-200 ${
                  isActive
                    ? "text-[#0e0e11]"
                    : "text-[#9d9da5] hover:text-[#f1f1ec]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
