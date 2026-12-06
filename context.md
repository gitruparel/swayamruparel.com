# swayamruparel.com — Project Context & Agent Guidelines

> **Purpose**: Single technical source of truth for AI agents working on `swayamruparel.com` (v2). For personal profile, identity rules, and verified project details, always read [`swayam.md`](./swayam.md) alongside this file.

---

## 1. Tech Stack & Runtime
- **Framework**: Next.js `16.2.7` (App Router, Turbopack)
- **UI**: React `19.2.4`, TypeScript, Tailwind CSS v4 (`@tailwindcss/postcss`), `lucide-react` `1.17.0`
- **Node/Windows Notes**: On Windows PowerShell where bare `npm` may be blocked by execution policy, run `npm.cmd run dev`, `npm.cmd run build`, and `npm.cmd run lint`.
- **`next.config.mjs`**: Configures `experimental: { cpus: 1 }` for single-worker build stability.

---

## 2. Routes & Page Architecture

| Route | Component(s) | Surface Theme | Purpose |
| :--- | :--- | :--- | :--- |
| `/` (`src/app/page.tsx`) | `Hero` → `TechStackRibbon` → `TestReadyShowcase` → `PrivateCloudShowcase` → `OtherProjectsCarousel` → `ExperiencesSection` → `ContactSection` → `Footer` | Alternating dark (`#000000`) & light (`#f5f5f7` / `#ffffff`) bands | Main Apple-inspired portfolio showcase |
| `/about` (`src/app/about/page.tsx`) | `AboutContent` + `Footer` | Light (`#ffffff`) + `#f5f5f7` footer | Personal story, hobbies (`Hobbies`), and non-academic accomplishments (`Beyond Academics`), backed by `src/data/about.ts` |
| `/now` (`src/app/now/page.tsx`) | `NowContent` + `Footer` | Light (`#ffffff`) + `#f5f5f7` footer | Generic data-driven snapshot of current focus (`Building`, `Student Council`, `Gujarat Trip`, `Reading`, `Anime`), backed by `src/data/now.ts` |
| App Icons (`src/app/`) | `icon.png`, `apple-icon.png`, `favicon.ico` | `#0a0a0c` squircle with white geometric `S` | Generated from `public/images/favicon.png` for tab & Apple Touch icons |

---

## 3. Core Components & Visual Contracts

- **Navbar (`src/components/Navbar.tsx`)**:
  - Fixed `h-14` (`56px`) top header with real-time background luminance detector (`document.elementsFromPoint` behind `sampleY = height * 0.62`, falling back to `data-theme="light" | "dark"`).
  - Skips `<canvas>` and `[data-nav-ignore="true"]` overlays (e.g., modals, mobile drawer).
  - Re-runs luminance detection automatically when `pathname` changes (`usePathname()`).
  - Light pages (`/about`, `/now`) MUST pull their light container under the top bar using `-mt-14 pt-14 bg-white` + `data-theme="light"` so `Navbar` switches to light frosted mode immediately at `y = 0`.
  - Navigation links: `About` (`/about`), `Now` (`/now`), `Blog` (`#`), `Projects` (`/#projects` -> scrolls to `TestReadyShowcase` with `scroll-mt-14`), plus Apple Blue pills (`Download Resume` `/swayam_ruparel_resume_ATS.pdf`, `GitHub`).

- **Motion & Scroll Invariants (`src/app/globals.css`, `src/hooks/useRevealInView.ts`)**:
  - `.fade-slide-up` + `.is-visible`: `1.5s cubic-bezier(0.16, 1, 0.3, 1)` translate + opacity transition (`prefers-reduced-motion: reduce` disables motion cleanly).
  - Hero entrance triggers on mount; Home sections (`TestReadyShowcase`, `PrivateCloudShowcase`, `OtherProjectsCarousel`, `ContactSection`) observe inner content/section visibility (`rootMargin` `-18%` to `-22%` bottom) so animations do not trigger prematurely off-screen.
  - Sub-pages (`/now`, `/about`) share `useRevealInView` (`{ threshold: 0.05, rootMargin: "0px 0px -4% 0px" }` plus bottom-of-page scroll check) and sequence **page heading → subheadings → descriptions**.
  - `ExperiencesSection.tsx`: Uses bidirectional `requestAnimationFrame` scroll-scrubbing for its left-aligned hairline `|-` tree timeline (`branchRatio` triggers horizontal connector + `h3` before metadata & bullets).

- **Hero & Project Media (`Hero.tsx`, `OtherProjectsCarousel.tsx`, `DataCentreBackground.tsx`)**:
  - `Hero.tsx` imports `../../public/images/me.png` statically so replacing `me.png` updates via content-hashed static asset URLs without stale `.next/dev/cache/images`.
  - `OtherProjectsCarousel.tsx` renders 6 Liquid Glass `rounded-[28px]` pills (`NeuroFramework-AI`, `NetSentinel`, `Chronicle`, `FairShare`, `MedSync`, `F1 Strategy Simulator`) using `/images/projects/*` thumbnails, bottom action pills (`Live Preview` / `GitHub`), and `.carousel-track-padding` edge-bleed gutter math.
  - `DataCentreBackground.tsx` aligns blinking rack LEDs directly to `/images/datacentre-bg.jpg` with top cover behind the navbar so the bar switches dark over `PrivateCloudShowcase`.

- **Safari / WebKit & iOS 26 Liquid Glass Rules (iPhone, iPad, MacBook)**:
  - Use `h-lvh min-h-[640px]` across all full-bleed showcase sections (`Hero`, `TestReadyShowcase`, `PrivateCloudShowcase`) with `pt-14 pb-12`/`pb-16 lg:pb-0` content spacing so every showcase fills the entire display behind both the fixed top navbar and iPhone Safari's translucent bottom address bar; use `min-h-dvh` on sub-page shells.
  - Keep `body { overflow-x: clip; -webkit-tap-highlight-color: transparent; }` (`globals.css`) instead of `overflow-x: hidden`, and use `overscroll-behavior-x: contain` on `.carousel-track-padding` so horizontal swiping does not trigger Safari back/forward navigation.
  - Set `viewportFit: "cover"` (`layout.tsx`) and `env(safe-area-inset-bottom)` padding on the mobile menu drawer, stack sheet modal, and footer.
  - `Navbar` decouples its `backdrop-blur-md` glass layer onto an inner child `<div className="... -z-10" />` (never directly on `position: fixed` `<header>`), skips updates when `window.scrollY < 0`, syncs `document.documentElement.style.backgroundColor` to top background, and dynamically syncs `document.body.style.backgroundColor` to the bottom viewport edge (`innerHeight - 6`) so iOS 26 Safari's Liquid Glass pill never paints a smoky dark gradient over light sections.
  - Fixed overlays touching screen edges (`Navbar` mobile drawer, `TechStackRibbon` modal backdrop/sheet) MUST unmount from DOM (`isRendered` / `isDrawerRendered`) after their close transitions rather than lingering with `opacity: 0`, preventing Safari 26 edge-sampling glitches.
  - Keep shared SVG `<defs>` elements at `width={1} height={1}` offscreen (never `w-0 h-0`), prefer CSS `drop-shadow` over `<feDropShadow>` SVG filters on parallax layers, cap HiDPI canvas `devicePixelRatio` at `2` (ignoring URL-bar resize height jitter), and keep `transform-gpu isolate` on rounded `overflow-hidden` glass cards.

---

## 4. Identity & Editorial Rules (Summary from `swayam.md`)
- On personal bio / `/about` copy, identify Swayam simply as **Swayam Ruparel** (curious, hands-on, persistent) — do **not** open or define him with narrow labels like `"software engineer"` or `"computer engineer"`.
- Keep `/now` and `/about` text decoupled in `src/data/now.ts` and `src/data/about.ts` so copy and subheadings stay easy to edit independently of UI components.

---

## 5. Verification Checklist
Before finishing edits or pushing to `main`:
1. `npm.cmd run build` — must exit `0` cleanly (all routes `/`, `/about`, `/now`, `/icon.png`, `/apple-icon.png`).
2. `npm.cmd run lint` — must report `0` errors (2 pre-existing `@next/next/no-img-element` warnings exist on stacked crossfade logo `<img>` tags in `src/components/Navbar.tsx`).
