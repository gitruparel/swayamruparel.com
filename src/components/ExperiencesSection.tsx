"use client";

import React, { useEffect, useRef } from "react";

interface ExperienceItem {
  id: string;
  title: string;
  meta: string;
  bullets: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: "student-council-treasurer",
    title: "Treasurer — Student Council, FCRIT",
    meta: "July 2026 – Present · Leadership",
    bullets: [
      "Managing finances and budgeting for student council activities and events.",
      "Led financial operations for FACES 2026, FCRIT's flagship sports and cultural festival.",
    ],
  },
  {
    id: "green-club-pr",
    title: "Deputy PR Head — Green Club, FCRIT",
    meta: "2025 – July 2026 · Leadership",
    bullets: [
      "Managed outreach and communications for a council overseeing 150+ members.",
      "Coordinated event promotion and cross-team collaboration for sustainability initiatives.",
    ],
  },
  {
    id: "neuroframework-internship",
    title: "NeuroFramework-AI — Departmental Project Internship",
    meta: "May 2026 – Present · FCRIT",
    bullets: [
      "Building a custom AI/ML framework from scratch using Python.",
      "Implementing neural network primitives, forward and backward propagation, gradient computation, and loss functions.",
    ],
  },
];

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - edge0) / Math.max(edge1 - edge0, 0.0001)));
  return t * t * (3 - 2 * t);
}

export default function ExperiencesSection() {
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const treeRef = useRef<HTMLDivElement | null>(null);
  const spineRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const branchRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const titleRefs = useRef<(HTMLHeadingElement | null)[]>([]);
  const descRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const headingEl = headingRef.current;
    const treeEl = treeRef.current;
    const spineEl = spineRef.current;
    if (!headingEl || !treeEl || !spineEl) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      headingEl.style.opacity = "1";
      headingEl.style.transform = "translate3d(0, 0, 0)";
      spineEl.style.height = "100%";
      spineEl.style.opacity = "1";
      branchRefs.current.forEach((branch) => {
        if (!branch) return;
        branch.style.opacity = "1";
        branch.style.transform = "scaleX(1)";
      });
      titleRefs.current.forEach((title) => {
        if (!title) return;
        title.style.opacity = "1";
        title.style.transform = "translate3d(0, 0, 0)";
      });
      descRefs.current.forEach((desc) => {
        if (!desc) return;
        desc.style.opacity = "1";
        desc.style.transform = "translate3d(0, 0, 0)";
      });
      return;
    }

    let rafId = 0;

    const updateTimeline = () => {
      rafId = 0;
      const vh = window.innerHeight || 800;

      // 1. Section heading appears first once comfortably inside viewport
      const headingRect = headingEl.getBoundingClientRect();
      const headingRaw = (vh * 0.80 - headingRect.top) / Math.max(vh * 0.18, 120);
      const headingProgress = smoothstep(0, 1, headingRaw);
      headingEl.style.opacity = headingProgress.toFixed(3);
      headingEl.style.transform = `translate3d(0, ${((1 - headingProgress) * 16).toFixed(1)}px, 0)`;

      // 2. Spine & branches begin only after the tree rises past the lower third (vh * 0.68)
      const rect = treeEl.getBoundingClientRect();
      const startTop = vh * 0.68;
      const endTop = Math.min(vh * 0.22, vh - rect.height - 48);
      const span = Math.max(startTop - endTop, 200);
      const p = Math.min(1, Math.max(0, (startTop - rect.top) / span));

      // Grow spine down with a soft fading opacity ramp & gradient tip
      spineEl.style.height = `${(p * 100).toFixed(2)}%`;
      spineEl.style.opacity = `${(0.18 + 0.82 * smoothstep(0, 0.22, p)).toFixed(3)}`;

      const totalHeight = Math.max(treeEl.offsetHeight, 1);

      itemRefs.current.forEach((itemEl, idx) => {
        const branchEl = branchRefs.current[idx];
        const titleEl = titleRefs.current[idx];
        const descEl = descRefs.current[idx];
        if (!itemEl || !branchEl || !titleEl || !descEl) return;

        // Normalized position of this branch's horizontal |- tick within the tree
        const branchRatio = Math.min(0.75, Math.max(0.02, (itemEl.offsetTop + 14) / totalHeight));

        // First: |- branch connector & role heading reveal as spine reaches the node
        const titleProgress = smoothstep(branchRatio, Math.min(1, branchRatio + 0.12), p);
        branchEl.style.opacity = titleProgress.toFixed(3);
        branchEl.style.transform = `scaleX(${titleProgress.toFixed(3)})`;
        titleEl.style.opacity = titleProgress.toFixed(3);
        titleEl.style.transform = `translate3d(0, ${((1 - titleProgress) * 12).toFixed(1)}px, 0)`;

        // Second: metadata & bullet description reveal after the heading
        const descStart = Math.min(0.84, branchRatio + 0.09);
        const descProgress = smoothstep(descStart, Math.min(1, descStart + 0.16), p);
        descEl.style.opacity = descProgress.toFixed(3);
        descEl.style.transform = `translate3d(0, ${((1 - descProgress) * 14).toFixed(1)}px, 0)`;
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateTimeline);
      }
    };

    updateTimeline();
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
      id="experiences"
      data-theme="light"
      aria-label="Experiences"
      className="relative w-full bg-white text-[#1d1d1f] py-24 sm:py-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Left-Aligned Section Heading */}
          <h2
            ref={headingRef}
            style={{ opacity: 0, transform: "translate3d(0, 16px, 0)" }}
            className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#1d1d1f] will-change-[transform,opacity]"
          >
            Experiences
          </h2>

          {/* Left-Aligned Vertical Timeline Tree (|-) */}
          <div
            ref={treeRef}
            className="relative mt-10 sm:mt-14 pl-7 sm:pl-10 pb-12 sm:pb-16"
          >
            {/* Whisper-quiet structural track guide */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[7px] sm:left-[10px] top-0 bottom-0 w-[1.5px] bg-gradient-to-b from-black/[0.06] via-black/[0.04] to-transparent"
            />

            {/* Bidirectional scroll-scrubbed spine with fading bottom tip */}
            <div
              ref={spineRef}
              aria-hidden="true"
              style={{ height: "0%", opacity: 0.25 }}
              className="pointer-events-none absolute left-[7px] sm:left-[10px] top-0 w-[1.5px] bg-gradient-to-b from-[#1d1d1f]/85 via-[#1d1d1f]/55 via-72% to-transparent will-change-[height,opacity]"
            />

            <div className="space-y-12 sm:space-y-16">
              {EXPERIENCES.map((exp, idx) => (
                <article
                  key={exp.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  className="relative"
                >
                  {/* Horizontal |- Branch Connector flush with vertical spine */}
                  <span
                    ref={(el) => {
                      branchRefs.current[idx] = el;
                    }}
                    aria-hidden="true"
                    style={{ opacity: 0, transform: "scaleX(0)" }}
                    className="pointer-events-none absolute -left-[21px] sm:-left-[30px] top-[14px] sm:top-[16px] h-[1.5px] w-[13px] sm:w-[19px] origin-left bg-[#1d1d1f]/65 will-change-[transform,opacity]"
                  />

                  {/* Role Heading First, Then Metadata & Description */}
                  <h3
                    ref={(el) => {
                      titleRefs.current[idx] = el;
                    }}
                    style={{ opacity: 0, transform: "translate3d(0, 12px, 0)" }}
                    className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] leading-[28px] sm:leading-[32px] text-[#1d1d1f] will-change-[transform,opacity]"
                  >
                    {exp.title}
                  </h3>

                  <div
                    ref={(el) => {
                      descRefs.current[idx] = el;
                    }}
                    style={{ opacity: 0, transform: "translate3d(0, 14px, 0)" }}
                    className="will-change-[transform,opacity]"
                  >
                    <p className="mt-1.5 text-sm font-medium tracking-[-0.005em] text-[#6e6e73]">
                      {exp.meta}
                    </p>

                    <ul className="mt-4 space-y-2.5 text-[15px] sm:text-base leading-relaxed text-[#424245]">
                      {exp.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#1d1d1f]/35"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
