"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, ExternalLink } from "lucide-react";

interface NavItem {
  name: string;
  href: string;
  isDownload?: boolean;
  isExternal?: boolean;
  isBluePill?: boolean;
  isFullReload?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { name: "About", href: "/about" },
  { name: "Now", href: "/now" },
  { name: "Blog", href: "https://swayamruparel.com/blog", isFullReload: true },
  { name: "Projects", href: "/#projects" },
  { name: "Download Resume", href: "/swayam_ruparel_resume_ATS.pdf", isDownload: true, isBluePill: true },
  { name: "GitHub", href: "https://github.com/gitruparel", isExternal: true, isBluePill: true },
];

function parseRgbaLuminance(bg: string): { luminance: number; alpha: number } | null {
  const match = bg.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)/i);
  if (!match) return null;

  const r = parseFloat(match[1]);
  const g = parseFloat(match[2]);
  const b = parseFloat(match[3]);
  const alpha = match[4] !== undefined ? parseFloat(match[4]) : 1;

  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return { luminance, alpha };
}

export default function Navbar() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDrawerRendered, setIsDrawerRendered] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const drawerTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const animTopOpenRef = useRef<SVGAnimateElement | null>(null);
  const animTopCloseRef = useRef<SVGAnimateElement | null>(null);
  const animBottomOpenRef = useRef<SVGAnimateElement | null>(null);
  const animBottomCloseRef = useRef<SVGAnimateElement | null>(null);

  // Independent real-time background luminance & theme detector behind the navbar
  useEffect(() => {
    let rafId = 0;

    const sampleSurfaceAtPoint = (
      x: number,
      y: number
    ): { theme: "dark" | "light"; cssBg: string } | null => {
      const clampedY = Math.max(0, Math.min(window.innerHeight - 1, y));
      const elements = document.elementsFromPoint(x, clampedY);
      const headerEl = headerRef.current;

      for (const el of elements) {
        // Ignore the navbar itself and all its children
        if (headerEl && (el === headerEl || headerEl.contains(el))) {
          continue;
        }
        // Ignore non-section overlays (e.g. modal backdrops) and canvases
        if (el.tagName === "CANVAS" || el.closest("[data-nav-ignore='true']")) {
          continue;
        }
        // Defer html/body
        if (el.tagName === "HTML" || el.tagName === "BODY") {
          continue;
        }

        const style = window.getComputedStyle(el);
        if (style.opacity === "0" || style.visibility === "hidden" || style.display === "none") {
          continue;
        }

        // 1. Inspect actual rendered background color first (works on any section automatically)
        const parsed = parseRgbaLuminance(style.backgroundColor);
        if (parsed && parsed.alpha > 0.12) {
          return {
            theme: parsed.luminance > 0.5 ? "light" : "dark",
            cssBg: style.backgroundColor,
          };
        }

        // 2. Fall back to explicit data-theme on the element itself if background is transparent/gradient
        const explicitTheme = el.getAttribute("data-theme");
        if (explicitTheme === "light" || explicitTheme === "dark") {
          return {
            theme: explicitTheme,
            cssBg: explicitTheme === "light" ? "#ffffff" : "#000000",
          };
        }
      }

      return null;
    };

    const detectBackgroundTheme = () => {
      rafId = 0;
      // Preserve top/bottom theme during macOS/iOS Safari top rubber-band overscroll bounce
      if (window.scrollY < 0) return;

      const headerHeight = headerRef.current?.getBoundingClientRect().height || 56;
      const sampleY = Math.round(headerHeight * 0.62);

      const topSurface =
        sampleSurfaceAtPoint(window.innerWidth * 0.5, sampleY) ||
        sampleSurfaceAtPoint(window.innerWidth * 0.25, sampleY);

      if (topSurface) {
        setTheme((prev) => (prev === topSurface.theme ? prev : topSurface.theme));
        document.documentElement.style.backgroundColor = topSurface.cssBg;
      }

      // Sync <body> background color to bottom viewport edge so iOS 26 Safari's
      // Liquid Glass floating pill samples the live band instead of dark bleed
      const bottomY = Math.max(headerHeight + 8, window.innerHeight - 6);
      const bottomSurface =
        sampleSurfaceAtPoint(window.innerWidth * 0.5, bottomY) ||
        sampleSurfaceAtPoint(window.innerWidth * 0.25, bottomY);

      if (bottomSurface) {
        document.body.style.backgroundColor = bottomSurface.cssBg;
      } else if (topSurface) {
        document.body.style.backgroundColor = topSurface.cssBg;
      }
    };

    const scheduleDetect = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(detectBackgroundTheme);
      }
    };

    detectBackgroundTheme();
    window.addEventListener("scroll", scheduleDetect, { passive: true });
    window.addEventListener("resize", scheduleDetect, { passive: true });

    // Re-check if page layout height changes dynamically
    const resizeObserver = new ResizeObserver(scheduleDetect);
    resizeObserver.observe(document.body);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleDetect);
      window.removeEventListener("resize", scheduleDetect);
    };
  }, [pathname]);

  const toggleMobileMenu = () => {
    const nextState = !isMenuOpen;
    if (drawerTimerRef.current) clearTimeout(drawerTimerRef.current);

    if (nextState) {
      setIsDrawerRendered(true);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setIsMenuOpen(true));
      });
    } else {
      setIsMenuOpen(false);
      drawerTimerRef.current = setTimeout(() => {
        setIsDrawerRendered(false);
      }, 420);
    }

    try {
      if (nextState) {
        animTopOpenRef.current?.beginElement();
        animBottomOpenRef.current?.beginElement();
        document.body.classList.add("menu-open");
      } else {
        animTopCloseRef.current?.beginElement();
        animBottomCloseRef.current?.beginElement();
        document.body.classList.remove("menu-open");
      }
    } catch {
      if (nextState) {
        document.body.classList.add("menu-open");
      } else {
        document.body.classList.remove("menu-open");
      }
    }
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 833 && isMenuOpen) {
        setIsMenuOpen(false);
        setIsDrawerRendered(false);
        document.body.classList.remove("menu-open");
        try {
          animTopCloseRef.current?.beginElement();
          animBottomCloseRef.current?.beginElement();
        } catch {
          // fallback
        }
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isMenuOpen]);

  const isDark = theme === "dark";
  const navBg = isDark ? "bg-[#000000]/75" : "bg-[#ffffff]/80";
  const navBorder = isDark ? "border-white/[0.12]" : "border-black/[0.08]";
  const navText = isDark
    ? "text-[#f5f5f7]/80 hover:text-[#ffffff]"
    : "text-[#1d1d1f]/80 hover:text-[#000000]";

  return (
    <>
      <header
        ref={headerRef}
        className="apple-nav-header fixed top-0 left-0 right-0 z-50 h-14 bg-transparent"
      >
        {/* Decoupled glass surface inside fixed wrapper for clean Safari 26 Liquid Glass tinting */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 -z-10 transition-[background-color,border-color] duration-400 ease-out backdrop-blur-md border-b ${navBg} ${navBorder}`}
        />
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Top Left: Swayam Ruparel Logo (Crossfades smoothly between white and black) */}
          <Link
            href="/"
            onClick={() => {
              if (isMenuOpen) toggleMobileMenu();
            }}
            className="flex items-center group transition-opacity hover:opacity-90 py-1"
            aria-label="Swayam Ruparel Home"
          >
            <span
              className="relative block max-w-[50vw]"
              style={{ width: "270px", height: "22px" }}
            >
              <img
                src="/images/brand-logo-white.png"
                alt="Swayam Ruparel"
                className={`absolute inset-0 w-full h-full object-contain object-left transition-opacity duration-400 ease-out ${
                  isDark ? "opacity-100" : "opacity-0"
                }`}
              />
              <img
                src="/images/brand-logo-black.png"
                alt="Swayam Ruparel"
                aria-hidden="true"
                className={`absolute inset-0 w-full h-full object-contain object-left transition-opacity duration-400 ease-out ${
                  isDark ? "opacity-0" : "opacity-100"
                }`}
              />
            </span>
          </Link>

          {/* Desktop Navigation Links (Crisp Apple 12px SF Pro typography) */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              if (item.isBluePill) {
                if (item.isDownload) {
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      download="Swayam_Ruparel_Resume.pdf"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-normal tracking-[-0.01em] text-white bg-[#0071e3] hover:bg-[#0077ed] active:bg-[#006edb] transition-all duration-200 shadow-sm"
                    >
                      <span>{item.name}</span>
                      <Download className="w-3.5 h-3.5" />
                    </a>
                  );
                }

                if (item.isExternal) {
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-normal tracking-[-0.01em] text-white bg-[#0071e3] hover:bg-[#0077ed] active:bg-[#006edb] transition-all duration-200 shadow-sm"
                    >
                      <span>{item.name}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  );
                }
              }

              const isActive = item.href !== "#" && pathname === item.href;

              if (item.isFullReload) {
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`apple-nav-link transition-colors duration-300 ease-out ${navText}`}
                  >
                    {item.name}
                  </a>
                );
              }

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`apple-nav-link transition-colors duration-300 ease-out ${
                    isActive
                      ? isDark
                        ? "text-white font-medium"
                        : "text-[#000000] font-medium"
                      : navText
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Animated Hamburger Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={toggleMobileMenu}
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
              className={`p-2 focus:outline-none transition-colors duration-400 ease-out ${
                isDark ? "text-white" : "text-[#1d1d1f]"
              }`}
            >
              <svg width="20" height="20" viewBox="0 0 18 18">
                {/* Top bread */}
                <polyline
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={isMenuOpen ? "3.5 3.5, 15 15" : "2 5, 16 5"}
                >
                  <animate
                    ref={animTopOpenRef}
                    attributeName="points"
                    keyTimes="0;0.5;1"
                    dur="0.24s"
                    begin="indefinite"
                    fill="freeze"
                    calcMode="spline"
                    keySplines="0.12,0,0.38,0;0.2,1,0.68,1"
                    values="2 5, 16 5; 2 9, 16 9; 3.5 3.5, 15 15"
                  />
                  <animate
                    ref={animTopCloseRef}
                    attributeName="points"
                    keyTimes="0;0.5;1"
                    dur="0.24s"
                    begin="indefinite"
                    fill="freeze"
                    calcMode="spline"
                    keySplines="0.2,1,0.68,1;0.12,0,0.38,0"
                    values="3.5 3.5, 15 15; 2 9, 16 9; 2 5, 16 5"
                  />
                </polyline>

                {/* Bottom bread */}
                <polyline
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={isMenuOpen ? "3.5 15, 15 3.5" : "2 12, 16 12"}
                >
                  <animate
                    ref={animBottomOpenRef}
                    attributeName="points"
                    keyTimes="0;0.5;1"
                    dur="0.24s"
                    begin="indefinite"
                    fill="freeze"
                    calcMode="spline"
                    keySplines="0.12,0,0.38,0;0.2,1,0.68,1"
                    values="2 12, 16 12; 2 9, 16 9; 3.5 15, 15 3.5"
                  />
                  <animate
                    ref={animBottomCloseRef}
                    attributeName="points"
                    keyTimes="0;0.5;1"
                    dur="0.24s"
                    begin="indefinite"
                    fill="freeze"
                    calcMode="spline"
                    keySplines="0.2,1,0.68,1;0.12,0,0.38,0"
                    values="3.5 15, 15 3.5; 2 9, 16 9; 2 12, 16 12"
                  />
                </polyline>
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer Overlay (mounted only while open/animating so Safari never samples hidden bottom chrome) */}
      {isDrawerRendered && (
        <div
          data-nav-ignore="true"
          className={`fixed inset-x-0 top-14 h-[calc(100dvh-56px)] z-40 transition-opacity duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
            isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        >
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 -z-10 backdrop-blur-2xl ${
              isDark ? "bg-black/95" : "bg-white/95"
            }`}
          />
          <div className="h-full px-8 pt-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] flex flex-col justify-between overflow-y-auto overscroll-contain">
          <ul className="space-y-5">
            {NAV_ITEMS.map((item, index) => {
              const delay = isMenuOpen ? `${(index + 1) * 45}ms` : "0ms";

              return (
                <li
                  key={item.name}
                  style={{
                    transitionDelay: delay,
                    transform: isMenuOpen ? "translateY(0)" : "translateY(16px)",
                    opacity: isMenuOpen ? 1 : 0,
                  }}
                  className={`transition-all duration-300 ease-out border-b pb-3 ${
                    isDark ? "border-zinc-800/60" : "border-black/[0.08]"
                  }`}
                >
                  {item.isBluePill ? (
                    <div className="pt-2">
                      {item.isDownload ? (
                        <a
                          href={item.href}
                          download="Swayam_Ruparel_Resume.pdf"
                          onClick={() => toggleMobileMenu()}
                          className="inline-flex items-center justify-between w-full px-5 py-3 rounded-full text-sm font-normal text-white bg-[#0071e3] hover:bg-[#0077ed] active:bg-[#006edb] transition-all shadow-md"
                        >
                          <span>{item.name}</span>
                          <Download className="w-4 h-4" />
                        </a>
                      ) : (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => toggleMobileMenu()}
                          className="inline-flex items-center justify-between w-full px-5 py-3 rounded-full text-sm font-normal text-white bg-[#0071e3] hover:bg-[#0077ed] active:bg-[#006edb] transition-all shadow-md"
                        >
                          <span>{item.name}</span>
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  ) : item.isFullReload ? (
                    <a
                      href={item.href}
                      onClick={() => toggleMobileMenu()}
                      className={`block text-2xl font-normal tracking-tight transition-colors ${
                        isDark
                          ? "text-white hover:text-zinc-300"
                          : "text-[#1d1d1f] hover:text-[#6e6e73]"
                      }`}
                    >
                      {item.name}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => toggleMobileMenu()}
                      className={`block text-2xl font-normal tracking-tight transition-colors ${
                        isDark
                          ? "text-white hover:text-zinc-300"
                          : "text-[#1d1d1f] hover:text-[#6e6e73]"
                      }`}
                    >
                      {item.name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          <div
            style={{
              transitionDelay: isMenuOpen ? "320ms" : "0ms",
              opacity: isMenuOpen ? 1 : 0,
            }}
            className={`pt-6 border-t text-xs transition-opacity duration-300 ${
              isDark
                ? "border-zinc-800 text-zinc-500"
                : "border-black/[0.08] text-[#6e6e73]"
            }`}
          >
            <p>Swayam Ruparel • Mumbai, India</p>
            <p className="mt-1">Computer Engineering Class of 2028</p>
          </div>
          </div>
        </div>
      )}
    </>
  );
}
