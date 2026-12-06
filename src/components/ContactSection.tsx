"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import ParticlesBackground from "./ParticlesBackground";

const EMAIL = "swayam.ruparel@gmail.com";

export default function ContactSection() {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);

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
      { threshold: 0.22, rootMargin: "0px 0px -22% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // Clipboard API fallback ignored cleanly
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section
      id="contact"
      data-theme="light"
      aria-label="Let's Get in Touch"
      className="relative w-full bg-white text-[#1d1d1f] pb-28 sm:pb-36 overflow-hidden"
    >
      {/* White-theme interactive particles background (matches Hero) */}
      <ParticlesBackground theme="light" />

      {/* Subtle ambient top radial tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(0,113,227,0.045),rgba(255,255,255,0))] z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Crisp Apple Hairline Separator */}
        <div className="border-t border-black/[0.08] mb-20 sm:mb-28" />

        <div ref={contentRef} className="max-w-3xl mx-auto text-center">
          {/* Apple Keynote Headline */}
          <h2
            className={`text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-[-0.035em] leading-[1.06] text-[#1d1d1f] fade-slide-up stagger-1 ${
              isVisible ? "is-visible" : ""
            }`}
          >
            Let&apos;s get in touch.
          </h2>

          {/* Quiet Editorial Subheadline */}
          <p
            className={`mt-5 mx-auto text-lg sm:text-xl text-[#6e6e73] max-w-xl leading-relaxed tracking-[-0.01em] fade-slide-up stagger-2 ${
              isVisible ? "is-visible" : ""
            }`}
          >
            Building something in software systems, quantitative finance, or applied AI?
            Reach out directly — I&apos;d love to talk.
          </p>

          {/* Primary Email & Copy Pills */}
          <div
            className={`mt-9 flex flex-wrap items-center justify-center gap-3.5 fade-slide-up stagger-3 ${
              isVisible ? "is-visible" : ""
            }`}
          >
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm sm:text-[15px] font-medium tracking-[-0.01em] text-white bg-[#0071e3] hover:bg-[#0077ed] active:bg-[#006edb] transition-colors duration-200"
            >
              <Mail className="w-4 h-4" />
              <span>Email Me</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full text-sm sm:text-[15px] font-medium tracking-[-0.01em] text-[#1d1d1f] bg-[#f5f5f7] hover:bg-[#e8e8ed] active:scale-[0.98] border border-black/[0.08] transition-all duration-200 cursor-pointer"
            >
              <span>{copied ? "Copied!" : EMAIL}</span>
              {copied ? (
                <Check className="w-4 h-4 text-emerald-600" />
              ) : (
                <Copy className="w-4 h-4 text-[#6e6e73]" />
              )}
            </button>
          </div>

          {/* Secondary Apple Blue Text Links */}
          <div
            className={`mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm font-medium text-[#0066cc] fade-slide-up stagger-4 ${
              isVisible ? "is-visible" : ""
            }`}
          >
            <a
              href="https://linkedin.com/in/swayam-ruparel"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline underline-offset-4"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://github.com/gitruparel"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline underline-offset-4"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="/swayam_ruparel_resume_ATS.pdf"
              download
              className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
