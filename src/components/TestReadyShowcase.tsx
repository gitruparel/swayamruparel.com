"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import QuantGridBackground from "./QuantGridBackground";

export default function TestReadyShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Trigger Apple fade + slide-up animation once centered content enters comfortable view
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.25, rootMargin: "0px 0px -20% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Randomized multi-axis parallax passing through outer margins at varied speeds
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const parallaxNodes = Array.from(
      sectionEl.querySelectorAll<HTMLElement>("[data-parallax-speed]")
    );
    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const rect = sectionEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      if (rect.bottom < -350 || rect.top > vh + 350) return;

      const sectionCenter = rect.top + rect.height / 2;
      const viewportCenter = vh / 2;
      const normalized = (sectionCenter - viewportCenter) / vh;

      parallaxNodes.forEach((node) => {
        const speedY = Number(node.dataset.parallaxSpeed || 180);
        const speedX = Number(node.dataset.parallaxX || 0);
        const rotate = node.dataset.parallaxRotate || "0deg";
        const y = (normalized * speedY).toFixed(1);
        const x = (normalized * speedX).toFixed(1);
        node.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotate})`;
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      data-theme="light"
      aria-label="Testready.in Flagship Showcase"
      className="relative w-full h-[calc(100vh-56px)] min-h-[580px] scroll-mt-14 flex items-center justify-center bg-white text-[#1d1d1f] px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Subtle low-res straight line graphs (80% up / 20% down initially) */}
      <QuantGridBackground />

      {/* =====================================================================
          Randomized Box-Free Liquid Glass Stock Market Elements
          Asymmetric positions, varied scales/opacities/tilts, unique X+Y speeds
          ===================================================================== */}
      <div className="hidden lg:block pointer-events-none select-none" aria-hidden="true">
        {/* Shared SVG Gradients & Liquid Glass Filters */}
        <svg className="absolute w-0 h-0" aria-hidden="true">
          <defs>
            <linearGradient id="glassEmerald" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.86)" />
              <stop offset="45%" stopColor="rgba(16,185,129,0.34)" />
              <stop offset="100%" stopColor="rgba(16,185,129,0.16)" />
            </linearGradient>
            <linearGradient id="glassBlue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.88)" />
              <stop offset="45%" stopColor="rgba(0,113,227,0.34)" />
              <stop offset="100%" stopColor="rgba(0,113,227,0.16)" />
            </linearGradient>
            <linearGradient id="glassSlate" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.88)" />
              <stop offset="50%" stopColor="rgba(134,134,139,0.30)" />
              <stop offset="100%" stopColor="rgba(134,134,139,0.14)" />
            </linearGradient>
            <filter id="liquidGlassHalo" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="10" stdDeviation="9" floodColor="#0f172a" floodOpacity="0.12" />
              <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="#64748b" floodOpacity="0.24" />
            </filter>
          </defs>
        </svg>

        {/* 1. Left Top-Outer: Large Tilted Candlesticks (slow-medium, slight inward drift) */}
        <div
          data-parallax-speed="115"
          data-parallax-x="-18"
          data-parallax-rotate="-9deg"
          className="absolute left-3 xl:left-10 top-[6%] z-10 w-40 xl:w-56 will-change-transform opacity-95"
        >
          <svg
            viewBox="0 0 160 110"
            className="w-full h-auto overflow-visible"
            style={{ filter: "url(#liquidGlassHalo)" }}
          >
            <g stroke="rgba(255,255,255,0.95)" strokeWidth="6" strokeLinecap="round">
              <line x1="26" y1="24" x2="26" y2="92" />
              <line x1="62" y1="32" x2="62" y2="88" />
              <line x1="98" y1="14" x2="98" y2="76" />
              <line x1="134" y1="6" x2="134" y2="68" />
            </g>
            <g stroke="rgba(100,116,139,0.45)" strokeWidth="2.2" strokeLinecap="round">
              <line x1="26" y1="24" x2="26" y2="92" />
              <line x1="62" y1="32" x2="62" y2="88" />
              <line x1="98" y1="14" x2="98" y2="76" />
              <line x1="134" y1="6" x2="134" y2="68" />
            </g>
            <rect x="16" y="38" width="20" height="36" rx="6" fill="url(#glassEmerald)" stroke="rgba(255,255,255,0.96)" strokeWidth="4.5" />
            <rect x="52" y="44" width="20" height="28" rx="6" fill="url(#glassSlate)" stroke="rgba(255,255,255,0.96)" strokeWidth="4.5" />
            <rect x="88" y="24" width="20" height="38" rx="6" fill="url(#glassEmerald)" stroke="rgba(255,255,255,0.96)" strokeWidth="4.5" />
            <rect x="124" y="16" width="20" height="34" rx="6" fill="url(#glassBlue)" stroke="rgba(255,255,255,0.96)" strokeWidth="4.5" />
          </svg>
        </div>

        {/* 2. Left Inner-High: Small Distant Bullish Peak (fast, fades softly for depth) */}
        <div
          data-parallax-speed="235"
          data-parallax-x="22"
          data-parallax-rotate="12deg"
          className="hidden 2xl:block absolute left-52 top-[19%] z-10 w-28 will-change-transform opacity-65"
        >
          <svg
            viewBox="0 0 110 70"
            className="w-full h-auto overflow-visible"
            style={{ filter: "url(#liquidGlassHalo)" }}
          >
            <polyline
              points="10,54 38,24 62,40 96,12"
              fill="none"
              stroke="rgba(255,255,255,0.96)"
              strokeWidth="13"
              strokeLinecap="round"
              strokeLinejoin="miter"
            />
            <polyline
              points="10,54 38,24 62,40 96,12"
              fill="none"
              stroke="rgba(0,113,227,0.44)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="miter"
            />
          </svg>
        </div>

        {/* 3. Left Mid-Outer: Compact Volume Histogram (medium-fast, rotated) */}
        <div
          data-parallax-speed="172"
          data-parallax-x="-14"
          data-parallax-rotate="6deg"
          className="absolute left-12 xl:left-24 top-[47%] z-10 w-36 xl:w-44 will-change-transform opacity-85"
        >
          <svg
            viewBox="0 0 150 92"
            className="w-full h-auto overflow-visible"
            style={{ filter: "url(#liquidGlassHalo)" }}
          >
            <rect x="8" y="50" width="16" height="34" rx="5" fill="url(#glassBlue)" stroke="rgba(255,255,255,0.96)" strokeWidth="4" />
            <rect x="34" y="32" width="16" height="52" rx="5" fill="url(#glassBlue)" stroke="rgba(255,255,255,0.96)" strokeWidth="4" />
            <rect x="60" y="56" width="16" height="28" rx="5" fill="url(#glassSlate)" stroke="rgba(255,255,255,0.96)" strokeWidth="4" />
            <rect x="86" y="16" width="16" height="68" rx="5" fill="url(#glassBlue)" stroke="rgba(255,255,255,0.96)" strokeWidth="4" />
            <rect x="112" y="38" width="16" height="46" rx="5" fill="url(#glassEmerald)" stroke="rgba(255,255,255,0.96)" strokeWidth="4" />
          </svg>
        </div>

        {/* 4. Left Low-Inner: Sculpted Option Payoff Ribbon (very fast) */}
        <div
          data-parallax-speed="330"
          data-parallax-x="16"
          data-parallax-rotate="-4deg"
          className="absolute left-2 xl:left-8 top-[69%] z-10 w-44 xl:w-56 will-change-transform opacity-95"
        >
          <svg
            viewBox="0 0 176 90"
            className="w-full h-auto overflow-visible"
            style={{ filter: "url(#liquidGlassHalo)" }}
          >
            <polyline
              points="10,72 44,72 68,18 108,18 132,72 166,72"
              fill="none"
              stroke="rgba(255,255,255,0.96)"
              strokeWidth="15"
              strokeLinecap="round"
              strokeLinejoin="miter"
            />
            <polyline
              points="10,72 44,72 68,18 108,18 132,72 166,72"
              fill="none"
              stroke="rgba(0,113,227,0.45)"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="miter"
            />
            <polyline
              points="10,72 44,72 68,18 108,18 132,72 166,72"
              fill="none"
              stroke="rgba(255,255,255,0.75)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="miter"
            />
          </svg>
        </div>

        {/* 5. Left Bottom-Edge: Tiny Distant Candle Pair (ultra-fast sweep) */}
        <div
          data-parallax-speed="395"
          data-parallax-x="-24"
          data-parallax-rotate="14deg"
          className="hidden xl:block absolute left-36 2xl:left-48 top-[84%] z-10 w-24 will-change-transform opacity-60"
        >
          <svg
            viewBox="0 0 76 76"
            className="w-full h-auto overflow-visible"
            style={{ filter: "url(#liquidGlassHalo)" }}
          >
            <line x1="22" y1="10" x2="22" y2="66" stroke="rgba(255,255,255,0.95)" strokeWidth="5.5" strokeLinecap="round" />
            <line x1="52" y1="18" x2="52" y2="62" stroke="rgba(255,255,255,0.95)" strokeWidth="5.5" strokeLinecap="round" />
            <rect x="13" y="22" width="18" height="30" rx="5" fill="url(#glassEmerald)" stroke="rgba(255,255,255,0.96)" strokeWidth="4" />
            <rect x="43" y="28" width="18" height="22" rx="5" fill="url(#glassBlue)" stroke="rgba(255,255,255,0.96)" strokeWidth="4" />
          </svg>
        </div>

        {/* 6. Right High-Inner: Sharp Breakout Zig-Zag (fast, tilted) */}
        <div
          data-parallax-speed="205"
          data-parallax-x="-20"
          data-parallax-rotate="8deg"
          className="absolute right-6 xl:right-24 top-[14%] z-10 w-44 xl:w-56 will-change-transform opacity-95"
        >
          <svg
            viewBox="0 0 176 96"
            className="w-full h-auto overflow-visible"
            style={{ filter: "url(#liquidGlassHalo)" }}
          >
            <polyline
              points="12,78 46,54 74,66 112,28 136,42 164,12"
              fill="none"
              stroke="rgba(255,255,255,0.96)"
              strokeWidth="15"
              strokeLinecap="round"
              strokeLinejoin="miter"
            />
            <polyline
              points="12,78 46,54 74,66 112,28 136,42 164,12"
              fill="none"
              stroke="rgba(0,113,227,0.48)"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="miter"
            />
            <polyline
              points="12,78 46,54 74,66 112,28 136,42 164,12"
              fill="none"
              stroke="rgba(255,255,255,0.75)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="miter"
            />
            <circle cx="164" cy="12" r="8" fill="url(#glassBlue)" stroke="rgba(255,255,255,0.96)" strokeWidth="4" />
          </svg>
        </div>

        {/* 7. Right Upper-Outer: Subtle Volatility Gauge Ring (slow) */}
        <div
          data-parallax-speed="95"
          data-parallax-x="14"
          data-parallax-rotate="-11deg"
          className="hidden 2xl:block absolute right-6 top-[29%] z-10 w-28 will-change-transform opacity-70"
        >
          <svg
            viewBox="0 0 96 96"
            className="w-full h-auto overflow-visible"
            style={{ filter: "url(#liquidGlassHalo)" }}
          >
            <circle
              cx="48"
              cy="48"
              r="32"
              fill="none"
              stroke="rgba(255,255,255,0.96)"
              strokeWidth="14"
            />
            <circle
              cx="48"
              cy="48"
              r="32"
              fill="none"
              stroke="rgba(134,134,139,0.22)"
              strokeWidth="6"
            />
            <path
              d="M 48 16 A 32 32 0 1 1 20 64"
              fill="none"
              stroke="rgba(0,113,227,0.48)"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* 8. Right Mid-Lower: Floating Order Depth Glass Bars (medium-fast) */}
        <div
          data-parallax-speed="278"
          data-parallax-x="18"
          data-parallax-rotate="-7deg"
          className="absolute right-2 xl:right-12 top-[53%] z-10 w-36 xl:w-48 will-change-transform opacity-90"
        >
          <svg
            viewBox="0 0 156 96"
            className="w-full h-auto overflow-visible"
            style={{ filter: "url(#liquidGlassHalo)" }}
          >
            <rect x="8" y="8" width="94" height="14" rx="7" fill="url(#glassEmerald)" stroke="rgba(255,255,255,0.96)" strokeWidth="4" />
            <rect x="8" y="30" width="132" height="14" rx="7" fill="url(#glassEmerald)" stroke="rgba(255,255,255,0.96)" strokeWidth="4" />
            <rect x="8" y="54" width="108" height="14" rx="7" fill="url(#glassSlate)" stroke="rgba(255,255,255,0.96)" strokeWidth="4" />
            <rect x="8" y="76" width="68" height="14" rx="7" fill="url(#glassSlate)" stroke="rgba(255,255,255,0.96)" strokeWidth="4" />
          </svg>
        </div>

        {/* 9. Right Bottom: Momentum Surge Line (fastest) */}
        <div
          data-parallax-speed="365"
          data-parallax-x="-16"
          data-parallax-rotate="4deg"
          className="absolute right-10 xl:right-32 top-[77%] z-10 w-44 xl:w-52 will-change-transform opacity-90"
        >
          <svg
            viewBox="0 0 166 94"
            className="w-full h-auto overflow-visible"
            style={{ filter: "url(#liquidGlassHalo)" }}
          >
            <polyline
              points="12,72 48,46 78,60 118,22 152,16"
              fill="none"
              stroke="rgba(255,255,255,0.96)"
              strokeWidth="15"
              strokeLinecap="round"
              strokeLinejoin="miter"
            />
            <polyline
              points="12,72 48,46 78,60 118,22 152,16"
              fill="none"
              stroke="rgba(16,185,129,0.48)"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="miter"
            />
            <polyline
              points="12,72 48,46 78,60 118,22 152,16"
              fill="none"
              stroke="rgba(255,255,255,0.75)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="miter"
            />
          </svg>
        </div>
      </div>

      {/* =====================================================================
          Centered Apple Product Showcase Content
          ===================================================================== */}
      <div ref={contentRef} className="relative max-w-3xl mx-auto flex flex-col items-center text-center z-20">
        {/* Bold Headline (No Eyebrow) */}
        <h2
          className={`text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.035em] text-[#1d1d1f] leading-tight fade-slide-up stagger-1 ${
            isVisible ? "is-visible" : ""
          }`}
        >
          Testready.in
        </h2>

        {/* Description */}
        <div
          className={`mt-5 max-w-2xl fade-slide-up stagger-2 ${
            isVisible ? "is-visible" : ""
          }`}
        >
          <p className="text-lg sm:text-xl lg:text-2xl font-medium text-[#1d1d1f]/90 tracking-[-0.015em] leading-snug">
            Build strategies. Test them against the market. Understand what drives their performance.
          </p>
          <p className="text-base sm:text-lg text-[#6e6e73] font-normal mt-3 leading-relaxed">
            A smarter way to research options trading, powered by data and AI.
          </p>
        </div>

        {/* Apple Blue Pill CTA -> Guest Mode */}
        <div
          className={`mt-9 flex flex-col items-center gap-3 fade-slide-up stagger-3 ${
            isVisible ? "is-visible" : ""
          }`}
        >
          <a
            href="https://testready.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium tracking-[-0.01em] text-white bg-[#0071e3] hover:bg-[#0077ed] active:bg-[#006edb] shadow-md hover:shadow-lg transition-all duration-200"
          >
            <span>Try Guest Mode</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <span className="text-xs text-[#6e6e73]">
            Jump right in and explore—no account needed.
          </span>
        </div>
      </div>
    </section>
  );
}
