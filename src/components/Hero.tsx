"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Copy, Check, ArrowRight, Mail } from "lucide-react";
import ParticlesBackground from "./ParticlesBackground";
import mePortrait from "../../public/images/me.png";

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Trigger entrance animation shortly after component mounts
    const timer = setTimeout(() => {
      setMounted(true);
    }, 60);
    return () => clearTimeout(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("swayam.ruparel@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      data-theme="dark"
      className="relative h-[calc(100lvh-56px)] max-h-[calc(100lvh-56px)] min-h-[580px] flex items-center justify-center bg-black overflow-hidden px-4 sm:px-6 lg:px-8 pb-16 sm:pb-12 lg:pb-0"
    >
      {/* Interactive subtle particles background */}
      <ParticlesBackground />

      {/* Subtle radial ambient vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.08),rgba(0,0,0,0))] pointer-events-none z-0" />

      <div className="relative max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center z-10">
        {/* Left Column: Content */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* 1 & 2: Subtitle + Name */}
          <div className="mb-4">
            {/* Small font above: B.Tech in Computer Engineering */}
            <p
              className={`text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-zinc-400 mb-2 fade-slide-up stagger-role ${
                mounted ? "is-visible" : ""
              }`}
            >
              B.Tech in Computer Engineering
            </p>

            {/* Bold Name: Swayam Ruparel */}
            <h1
              className={`text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-none fade-slide-up stagger-name ${
                mounted ? "is-visible" : ""
              }`}
            >
              Swayam Ruparel
            </h1>
          </div>

          {/* 3: Tagline (Apple subheadline styling: medium weight, crisp contrast) */}
          <p
            className={`text-2xl sm:text-3xl lg:text-4xl font-normal sm:font-medium text-[#d2d2d7] tracking-[-0.015em] mt-2 mb-7 leading-snug fade-slide-up stagger-tagline ${
              mounted ? "is-visible" : ""
            }`}
          >
            More curious than certain
          </p>

          {/* 4: Email with Copy Icon (Clean inline text, no pill container) */}
          <div
            className={`flex items-center gap-2.5 mb-7 fade-slide-up stagger-email ${
              mounted ? "is-visible" : ""
            }`}
          >
            <Mail className="w-4 h-4 text-zinc-400" />
            <a
              href="mailto:swayam.ruparel@gmail.com"
              className="text-sm sm:text-base text-zinc-300 hover:text-white transition-colors"
            >
              swayam.ruparel@gmail.com
            </a>
            <button
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="p-1 rounded-md text-zinc-400 hover:text-white transition-colors focus:outline-none"
              title="Copy email"
            >
              {copied ? (
                <Check className="w-4 h-4 text-emerald-400 animate-in fade-in" />
              ) : (
                <Copy className="w-4 h-4 transition-transform active:scale-90" />
              )}
            </button>
            {copied && (
              <span className="text-xs font-medium text-emerald-400 animate-in fade-in slide-in-from-left-2 duration-200">
                Copied!
              </span>
            )}
          </div>

          {/* 5: Gist of Now Page (Interactive Pill Badge) */}
          <div
            className={`mb-9 fade-slide-up stagger-now ${
              mounted ? "is-visible" : ""
            }`}
          >
            <Link
              href="/now"
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-zinc-900/80 text-zinc-300 border border-zinc-800/90 hover:border-zinc-600 hover:text-white hover:bg-zinc-800/70 transition-all duration-300 group"
            >
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>
                <strong className="text-white font-semibold">Now:</strong> Researching 3D sMRI deep learning & building quantitative systems
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:translate-x-0.5 group-hover:text-white transition-all" />
            </Link>
          </div>

          {/* 6: Social Icons in light gray/white with redirects */}
          <div
            className={`flex items-center gap-5 text-zinc-400 fade-slide-up stagger-socials ${
              mounted ? "is-visible" : ""
            }`}
          >
            {/* GitHub */}
            <a
              href="https://github.com/gitruparel"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 -m-2 hover:text-white transition-colors duration-200 hover:scale-110 transform"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/in/swayam-ruparel"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 -m-2 hover:text-white transition-colors duration-200 hover:scale-110 transform"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>

            {/* X (Twitter) */}
            <a
              href="https://x.com/swayam_ruparel"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter) Profile"
              className="p-2 -m-2 hover:text-white transition-colors duration-200 hover:scale-110 transform"
            >
              <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            {/* Spotify */}
            <a
              href="https://open.spotify.com/user/4xtfardtha4g82cc4nekzaq9s"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Spotify Profile"
              className="p-2 -m-2 hover:text-white transition-colors duration-200 hover:scale-110 transform"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.48.66.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
              </svg>
            </a>

            {/* Pinterest */}
            <a
              href="https://in.pinterest.com/swayam_ruparel/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinterest Profile"
              className="p-2 -m-2 hover:text-white transition-colors duration-200 hover:scale-110 transform"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0a12 12 0 0 0-4.37 23.18c-.06-.85-.1-2.15.02-3.08.11-.84.73-5.46.73-5.46s-.19-.38-.19-.94c0-.88.51-1.54 1.15-1.54.54 0 .8.41.8.89 0 .55-.35 1.37-.53 2.13-.15.64.32 1.16.95 1.16 1.15 0 2.03-1.21 2.03-2.96 0-1.55-1.11-2.63-2.7-2.63-1.84 0-2.92 1.38-2.92 2.8 0 .56.21 1.15.48 1.48.05.06.06.12.04.19-.05.19-.15.63-.17.72-.03.11-.1.15-.22.1-.82-.38-1.33-1.58-1.33-2.55 0-2.07 1.51-3.98 4.35-3.98 2.28 0 4.06 1.63 4.06 3.8 0 2.27-1.43 4.1-3.42 4.1-.67 0-1.3-.35-1.51-.76l-.41 1.57c-.15.58-.56 1.3-.83 1.75A11.96 11.96 0 0 0 12 24c6.63 0 12-5.37 12-12S18.63 0 12 0z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Right Column: Desktop Portrait directly on black background (no borders, no shadows) */}
        <div
          className={`hidden lg:flex lg:col-span-5 justify-center items-center fade-slide-up stagger-portrait ${
            mounted ? "is-visible" : ""
          }`}
        >
          <div className="relative w-80 sm:w-96 lg:w-[min(550px,42vw)] aspect-square shrink-0">
            <Image
              src={mePortrait}
              alt="Swayam Ruparel"
              fill
              priority
              sizes="(min-width: 1024px) 550px, 100vw"
              className="object-contain object-center pointer-events-none select-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
