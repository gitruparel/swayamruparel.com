"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

interface ProjectPill {
  id: string;
  indexLabel: string;
  title: string;
  description: string;
  image: string;
  liveUrl?: string;
  githubUrl: string;
}

const PROJECTS: ProjectPill[] = [
  {
    id: "neuroframework",
    indexLabel: "01",
    title: "NeuroFramework-AI",
    description:
      "A deep-learning workstation for exploring and analysing 3D structural MRI volumes.",
    image: "/images/projects/neuroframework.png",
    liveUrl: "https://neuroframework.swayamruparel.com",
    githubUrl: "https://github.com/gitruparel/NeuroFramework-ai",
  },
  {
    id: "netsentinel",
    indexLabel: "02",
    title: "NetSentinel",
    description:
      "An Android security auditor that detects and evaluates threats across mobile networks.",
    image: "/images/projects/netsentinel.jpg",
    githubUrl: "https://github.com/gitruparel/NetSentinel",
  },
  {
    id: "chronicle",
    indexLabel: "03",
    title: "Chronicle",
    description:
      "A deterministic desktop file organizer that brings structure and order to your digital workspace.",
    image: "/images/projects/chronicle.png",
    githubUrl: "https://github.com/gitruparel/chronicle",
  },
  {
    id: "fairshare",
    indexLabel: "04",
    title: "FairShare",
    description:
      "A smarter food-bank allocation platform designed to make resource distribution fairer and more transparent.",
    image: "/images/projects/fairshare.png",
    githubUrl: "https://github.com/teclium28-jpg/AI_Avengers",
  },
  {
    id: "medsync",
    indexLabel: "05",
    title: "MedSync",
    description:
      "A connected healthcare experience that brings essential health services into one cross-platform app.",
    image: "/images/projects/medsync.png",
    githubUrl: "https://github.com/gitruparel/MedSync",
  },
  {
    id: "f1-simulator",
    indexLabel: "06",
    title: "F1 Strategy Simulator",
    description:
      "A race strategy engine that models tyre degradation, weather, and race telemetry.",
    image: "/images/projects/f1-simulator.png",
    githubUrl: "https://github.com/gitruparel/f1-strategy-simulator",
  },
];

export default function OtherProjectsCarousel() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const [isVisible, setIsVisible] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [missingImages, setMissingImages] = useState<Record<string, boolean>>({});

  // Trigger Apple fade + slide-up cascade when scrolled into view
  useEffect(() => {
    const el = sectionRef.current;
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
      { threshold: 0.28, rootMargin: "0px 0px -18% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Update < and > button enabled states based on horizontal scroll boundaries
  const updateScrollButtons = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const { scrollLeft, scrollWidth, clientWidth } = track;
    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 4);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateScrollButtons();
    track.addEventListener("scroll", updateScrollButtons, { passive: true });
    window.addEventListener("resize", updateScrollButtons, { passive: true });

    return () => {
      track.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
    };
  }, [updateScrollButtons]);

  // Smooth step scroll on < / > button click (scrolls exactly one card + gap)
  const scrollByCard = (direction: "left" | "right") => {
    const track = trackRef.current;
    if (!track) return;

    const firstCard = track.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 24 : 400;

    track.scrollBy({
      left: direction === "right" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      data-theme="dark"
      aria-label="Other Projects"
      className="relative w-full bg-black text-[#f5f5f7] py-24 sm:py-32 overflow-hidden"
    >
      {/* Subtle ambient backlight behind glass cards so backdrop-blur refracts depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[480px] bg-[radial-gradient(ellipse_75%_55%_at_50%_50%,rgba(41,151,255,0.08),rgba(255,255,255,0.025)_48%,transparent_80%)]"
      />

      {/* Section Heading (Aligned to container left margin) */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12 z-10">
        <h2
          className={`text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white fade-slide-up stagger-1 ${
            isVisible ? "is-visible" : ""
          }`}
        >
          More I&apos;ve Built
        </h2>
      </div>

      {/* Horizontal Scrollable Carousel */}
      <div
        ref={trackRef}
        className="relative z-10 w-full overflow-x-auto no-scrollbar carousel-track-padding flex items-start gap-5 sm:gap-6 snap-x snap-proximity"
      >
        {PROJECTS.map((project, idx) => {
          const isMissing = Boolean(missingImages[project.id]);

          return (
            <article
              key={project.id}
              style={{
                transitionDelay: `${Math.min(idx * 95, 380)}ms`,
              }}
              className={`w-[290px] sm:w-[340px] lg:w-[380px] shrink-0 snap-start fade-slide-up ${
                isVisible ? "is-visible" : ""
              }`}
            >
              {/* Rounded-Rectangular Liquid Glass Pill (transform-gpu isolate keeps WebKit corners crisp during scale) */}
              <div className="group relative h-[380px] sm:h-[430px] lg:h-[460px] w-full rounded-[28px] overflow-hidden transform-gpu isolate bg-white/[0.045] backdrop-blur-2xl border border-white/[0.14] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] hover:border-white/[0.26] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                {/* Project Visual Image (falls back cleanly to frosted glass slot if image file not yet added) */}
                {!isMissing ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 640px) 290px, (max-width: 1024px) 340px, 380px"
                    onError={() =>
                      setMissingImages((prev) => ({ ...prev, [project.id]: true }))
                    }
                    className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col justify-between p-7">
                    <span className="inline-flex w-fit items-center px-3 py-1 rounded-full text-[11px] font-medium tracking-[0.14em] text-white/60 bg-white/[0.06] border border-white/[0.1] backdrop-blur-md">
                      {project.indexLabel}
                    </span>
                    <div className="my-auto text-center px-4">
                      <p className="text-base font-semibold tracking-tight text-white/75">
                        {project.title}
                      </p>
                      <p className="text-xs text-white/40 mt-1">
                        Add {project.image.split("/").pop()}
                      </p>
                    </div>
                  </div>
                )}

                {/* Liquid Glass Top-Left Specular Sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.12] via-transparent to-transparent"
                />

                {/* Smooth Bottom Scrim for Action Buttons */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
                />

                {/* Inner Top Border Specular Rim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-white/[0.12]"
                />

                {/* Bottom Action Buttons (Live Preview & GitHub) */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-5 flex flex-wrap items-center gap-2.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium tracking-[-0.01em] text-white bg-[#0071e3] hover:bg-[#0077ed] active:bg-[#006edb] shadow-md transition-all duration-200"
                    >
                      <span>Live Preview</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium tracking-[-0.01em] text-white bg-black/55 hover:bg-black/75 backdrop-blur-md border border-white/[0.24] shadow-md transition-all duration-200"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3 opacity-80" />
                  </a>
                </div>
              </div>

              {/* External Caption Below Pill */}
              <p className="relative z-10 mt-5 px-1 text-[15px] leading-relaxed text-[#a1a1a6]">
                <strong className="font-semibold text-white">{project.title}</strong>{" "}
                — {project.description}
              </p>
            </article>
          );
        })}
      </div>

      {/* Bottom-Right Circular < > Controls */}
      <div
        className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-10 flex items-center justify-end gap-3 z-10 fade-slide-up stagger-3 ${
          isVisible ? "is-visible" : ""
        }`}
      >
        <button
          type="button"
          onClick={() => scrollByCard("left")}
          disabled={!canScrollLeft}
          aria-label="Scroll projects left"
          className="w-9 h-9 rounded-full bg-white/[0.09] hover:bg-white/[0.18] active:scale-95 border border-white/[0.1] text-white flex items-center justify-center transition-all duration-200 cursor-pointer disabled:opacity-30 disabled:hover:bg-white/[0.09] disabled:active:scale-100 disabled:cursor-default"
        >
          <ChevronLeft className="w-4.5 h-4.5" />
        </button>
        <button
          type="button"
          onClick={() => scrollByCard("right")}
          disabled={!canScrollRight}
          aria-label="Scroll projects right"
          className="w-9 h-9 rounded-full bg-white/[0.09] hover:bg-white/[0.18] active:scale-95 border border-white/[0.1] text-white flex items-center justify-center transition-all duration-200 cursor-pointer disabled:opacity-30 disabled:hover:bg-white/[0.09] disabled:active:scale-100 disabled:cursor-default"
        >
          <ChevronRight className="w-4.5 h-4.5" />
        </button>
      </div>
    </section>
  );
}
