"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { NOW_ENTRIES, NOW_META, type NowEntry } from "../data/now";
import { useRevealInView } from "../hooks/useRevealInView";

interface NowRowProps {
  entry: NowEntry;
  index: number;
}

function NowRow({ entry, index }: NowRowProps) {
  const { ref: rowRef, isVisible } = useRevealInView<HTMLElement>();

  const paragraphs = Array.isArray(entry.description)
    ? entry.description
    : [entry.description];

  // Top rows chain after the main page heading; lower scrolled rows lead subheading -> description
  const subheadingDelay = index < 2 ? 0.34 + index * 0.16 : 0.06;
  const descriptionDelay = subheadingDelay + 0.16;

  return (
    <article
      ref={rowRef}
      className="border-t border-black/[0.08] py-12 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-12 items-start"
    >
      {/* Subheading (slides up & fades in first) */}
      <h2
        style={{ transitionDelay: `${subheadingDelay.toFixed(2)}s` }}
        className={`md:col-span-4 text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#1d1d1f] fade-slide-up ${
          isVisible ? "is-visible" : ""
        }`}
      >
        {entry.heading}
      </h2>

      {/* Description (slides up & fades in after subheading) */}
      <div
        style={{ transitionDelay: `${descriptionDelay.toFixed(2)}s` }}
        className={`md:col-span-8 space-y-4 max-w-2xl fade-slide-up ${
          isVisible ? "is-visible" : ""
        }`}
      >
        {paragraphs.map((text, pIdx) => (
          <p
            key={pIdx}
            className="text-base sm:text-[17px] leading-relaxed tracking-[-0.005em] text-[#424245]"
          >
            {text}
          </p>
        ))}
      </div>
    </article>
  );
}

export default function NowContent() {
  const [headerVisible, setHeaderVisible] = useState(false);
  const { ref: closingRef, isVisible: closingVisible } = useRevealInView<HTMLDivElement>();

  useEffect(() => {
    const timer = setTimeout(() => {
      setHeaderVisible(true);
    }, 40);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      data-theme="light"
      aria-label="Now"
      className="-mt-14 pt-14 w-full bg-white text-[#1d1d1f] min-h-screen"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-24 sm:pb-32">
        {/* Page Header: Heading first, then metadata/description */}
        <header className="pb-14 sm:pb-20">
          <div
            style={{ transitionDelay: "0.20s" }}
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

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f5f5f7] border border-black/[0.06] text-xs font-medium text-[#6e6e73]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>{NOW_META.updatedLabel}</span>
            </div>
          </div>

          <h1
            style={{ transitionDelay: "0.06s" }}
            className={`text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[1.06] text-[#1d1d1f] fade-slide-up ${
              headerVisible ? "is-visible" : ""
            }`}
          >
            {NOW_META.headline}
          </h1>

          <p
            style={{ transitionDelay: "0.22s" }}
            className={`mt-5 text-lg sm:text-xl text-[#6e6e73] max-w-2xl leading-relaxed tracking-[-0.01em] fade-slide-up ${
              headerVisible ? "is-visible" : ""
            }`}
          >
            {NOW_META.subtitle}
          </p>
        </header>

        {/* Independent Hairline-Separated Entries */}
        <div>
          {NOW_ENTRIES.map((entry, idx) => (
            <NowRow key={entry.id} entry={entry} index={idx} />
          ))}
        </div>

        {/* Quiet nownownow-inspired Closing Rule */}
        <div
          ref={closingRef}
          style={{ transitionDelay: "0.12s" }}
          className={`border-t border-black/[0.08] pt-8 text-xs sm:text-sm text-[#86868b] fade-slide-up ${
            closingVisible ? "is-visible" : ""
          }`}
        >
          This is a{" "}
          <a
            href="https://nownownow.com/about"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0066cc] hover:underline underline-offset-2"
          >
            /now page
          </a>{" "}
          — inspired by Derek Sivers.
        </div>
      </div>
    </section>
  );
}
