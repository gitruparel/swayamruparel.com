import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      data-theme="light"
      className="w-full bg-[#f5f5f7] text-[#6e6e73] border-t border-black/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-[max(2rem,env(safe-area-inset-bottom))] sm:pb-[max(2.5rem,env(safe-area-inset-bottom))]">
        {/* Top Apple Footnote */}
        <p className="text-xs leading-relaxed text-[#86868b] pb-5 border-b border-black/[0.08]">
          More ways to connect: write directly at{" "}
          <a
            href="mailto:swayam.ruparel@gmail.com"
            className="text-[#0066cc] hover:underline underline-offset-2"
          >
            swayam.ruparel@gmail.com
          </a>{" "}
          or explore open-source work on GitHub.
        </p>

        {/* Bottom Copyright, Quick Links & Location */}
        <div className="pt-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center gap-y-3 sm:gap-x-8">
            <p className="text-[#6e6e73]">Copyright &copy; 2026 Swayam Ruparel.</p>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-y-2">
              <Link href="/" className="text-[#424245] hover:text-[#1d1d1f] transition-colors">
                Home
              </Link>
              <span aria-hidden="true" className="mx-2.5 text-black/15">
                |
              </span>
              <Link href="/about" className="text-[#424245] hover:text-[#1d1d1f] transition-colors">
                About
              </Link>
              <span aria-hidden="true" className="mx-2.5 text-black/15">
                |
              </span>
              <Link href="/now" className="text-[#424245] hover:text-[#1d1d1f] transition-colors">
                Now
              </Link>
              <span aria-hidden="true" className="mx-2.5 text-black/15">
                |
              </span>
              <Link
                href="/#experiences"
                className="text-[#424245] hover:text-[#1d1d1f] transition-colors"
              >
                Experiences
              </Link>
              <span aria-hidden="true" className="mx-2.5 text-black/15">
                |
              </span>
              <Link
                href="/#contact"
                className="text-[#424245] hover:text-[#1d1d1f] transition-colors"
              >
                Contact
              </Link>
              <span aria-hidden="true" className="mx-2.5 text-black/15">
                |
              </span>
              <a
                href="/swayam_ruparel_resume_ATS.pdf"
                download
                className="text-[#424245] hover:text-[#1d1d1f] transition-colors"
              >
                Resume
              </a>
              <span aria-hidden="true" className="mx-2.5 text-black/15">
                |
              </span>
              <a
                href="https://github.com/gitruparel"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#424245] hover:text-[#1d1d1f] transition-colors"
              >
                GitHub
              </a>
              <span aria-hidden="true" className="mx-2.5 text-black/15">
                |
              </span>
              <a
                href="https://linkedin.com/in/swayam-ruparel"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#424245] hover:text-[#1d1d1f] transition-colors"
              >
                LinkedIn
              </a>
            </nav>
          </div>

          <p className="text-[#6e6e73]">Built in Mumbai.</p>
        </div>
      </div>
    </footer>
  );
}
