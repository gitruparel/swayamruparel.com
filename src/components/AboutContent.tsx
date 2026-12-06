"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  ABOUT_ACCOMPLISHMENTS,
  ABOUT_HOBBIES,
  ABOUT_META,
} from "../data/about";
import { useRevealInView } from "../hooks/useRevealInView";

interface AboutRowProps {
  heading: string;
  index: number;
  children: React.ReactNode;
}

function AboutRow({ heading, index, children }: AboutRowProps) {
  const { ref, isVisible } = useRevealInView<HTMLElement>();

  const subheadingDelay = index === 0 ? 0.34 : 0.06;
  const descriptionDelay = subheadingDelay + 0.16;

  return (
    <article
      ref={ref}
      className="border-t border-black/[0.08] py-12 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-12 items-start"
    >
      {/* Subheading (slides up & fades in first) */}
      <h2
        style={{ transitionDelay: `${subheadingDelay.toFixed(2)}s` }}
        className={`md:col-span-4 text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#1d1d1f] fade-slide-up ${
          isVisible ? "is-visible" : ""
        }`}
      >
        {heading}
      </h2>

      {/* Description Content (slides up & fades in after subheading) */}
      <div
        style={{ transitionDelay: `${descriptionDelay.toFixed(2)}s` }}
        className={`md:col-span-8 max-w-2xl fade-slide-up ${
          isVisible ? "is-visible" : ""
        }`}
      >
        {children}
      </div>
    </article>
  );
}

export default function AboutContent() {
  const [headerVisible, setHeaderVisible] = useState(false);
  const { ref: closingRef, isVisible: closingVisible } =
    useRevealInView<HTMLDivElement>();

  useEffect(() => {
    const timer = setTimeout(() => {
      setHeaderVisible(true);
    }, 40);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      data-theme="light"
      aria-label="About me"
      className="-mt-14 pt-14 w-full bg-white text-[#1d1d1f] min-h-screen"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-24 sm:pb-32">
        {/* Page Header: Heading first, then intro paragraph */}
        <header className="pb-14 sm:pb-20">
          <div
            style={{ transitionDelay: "0.16s" }}
            className={`mb-7 flex flex-wrap items-center justify-between gap-4 fade-slide-up ${
              headerVisible ? "is-visible" : ""
            }`}
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#6e6e73] hover:text-[#1d1d1f] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>

            <Link
              href="/now"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#0066cc] hover:underline underline-offset-4"
            >
              <span>See what I&apos;m up to /now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <h1
            style={{ transitionDelay: "0.06s" }}
            className={`text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[1.06] text-[#1d1d1f] fade-slide-up ${
              headerVisible ? "is-visible" : ""
            }`}
          >
            {ABOUT_META.headline}
          </h1>

          <p
            style={{ transitionDelay: "0.22s" }}
            className={`mt-6 text-base sm:text-[18px] text-[#424245] max-w-3xl leading-[1.75] tracking-[-0.005em] fade-slide-up ${
              headerVisible ? "is-visible" : ""
            }`}
          >
            {ABOUT_META.bio}
          </p>
        </header>

        {/* Independent Hairline-Separated Sections */}
        <div>
          <AboutRow heading="Hobbies" index={0}>
            <div className="space-y-6">
              {ABOUT_HOBBIES.map((group) => (
                <div key={group.label}>
                  <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-[#86868b] mb-2.5">
                    {group.label}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-[#f5f5f7] text-[#1d1d1f] border border-black/[0.06]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </AboutRow>

          <AboutRow heading="Beyond Academics" index={1}>
            <div className="space-y-8">
              {ABOUT_ACCOMPLISHMENTS.map((item) => (
                <div key={item.title}>
                  <h3 className="text-base sm:text-lg font-semibold tracking-[-0.015em] text-[#1d1d1f]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-[#6e6e73]">
                    {item.meta}
                  </p>
                  <p className="mt-2.5 text-base sm:text-[16px] leading-relaxed text-[#424245]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </AboutRow>
        </div>

        {/* Quiet Closing Cross-Link */}
        <div
          ref={closingRef}
          style={{ transitionDelay: "0.10s" }}
          className={`border-t border-black/[0.08] pt-8 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-[#86868b] fade-slide-up ${
            closingVisible ? "is-visible" : ""
          }`}
        >
          <span>Swayam Ruparel · Mumbai</span>
          <Link
            href="/now"
            className="inline-flex items-center gap-1.5 text-[#0066cc] font-medium hover:underline underline-offset-4"
          >
            <span>Explore /now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
