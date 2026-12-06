"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import DataCentreBackground from "./DataCentreBackground";

export default function PrivateCloudShowcase() {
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

  return (
    <section
      data-theme="dark"
      aria-label="Distributed Private Cloud Infrastructure Showcase"
      className="relative w-full h-lvh min-h-[640px] flex items-center justify-center bg-black text-[#f5f5f7] pt-14 pb-12 lg:pb-0 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Low-key stacked PC rack photo + randomly blinking green LEDs on left */}
      <DataCentreBackground />

      {/* Centered Apple Pro Content */}
      <div ref={contentRef} className="relative max-w-4xl mx-auto flex flex-col items-center text-center z-20">
        {/* Bold Headline */}
        <h2
          className={`text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-[-0.03em] text-white leading-[1.08] fade-slide-up stagger-1 ${
            isVisible ? "is-visible" : ""
          }`}
        >
          Distributed Private Cloud Infrastructure
        </h2>

        {/* Two-part Description */}
        <div
          className={`mt-6 max-w-2xl fade-slide-up stagger-2 ${
            isVisible ? "is-visible" : ""
          }`}
        >
          <p className="text-lg sm:text-xl lg:text-2xl font-medium text-[#f5f5f7]/90 tracking-[-0.015em] leading-snug">
            A four-node bare-metal private cloud built to host and manage distributed applications.
          </p>
          <p className="text-base sm:text-lg text-[#a1a1a6] font-normal mt-3 leading-relaxed">
            Combining virtualisation, centralised infrastructure services, and automated DevSecOps pipelines.
          </p>
        </div>

        {/* Apple Blue Pill CTA -> GitHub Repository */}
        <div
          className={`mt-9 flex flex-col items-center gap-3 fade-slide-up stagger-3 ${
            isVisible ? "is-visible" : ""
          }`}
        >
          <a
            href="https://github.com/gitruparel/photo-vault"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium tracking-[-0.01em] text-white bg-[#0071e3] hover:bg-[#0077ed] active:bg-[#006edb] shadow-md hover:shadow-lg transition-all duration-200"
          >
            <span>View on GitHub</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
