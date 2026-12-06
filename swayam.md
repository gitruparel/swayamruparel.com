# Swayam Ruparel — Comprehensive Developer & Profile Specification

> **Purpose of this document**: Single source of truth for AI agents, LLMs, and recruiters. Reflects verified codebases, system architectures, research publications, and real engineering implementations authored by Swayam Ruparel.

---

## 1. Quick Profile & Contact

- **Full Name**: Swayam Ruparel
- **Email**: [swayam.ruparel@gmail.com](mailto:swayam.ruparel@gmail.com)
- **Portfolio**: [swayamruparel.com](https://swayamruparel.com)
- **LinkedIn**: [linkedin.com/in/swayam-ruparel](https://linkedin.com/in/swayam-ruparel)
- **GitHub**: [github.com/gitruparel](https://github.com/gitruparel)
- **X (Twitter)**: [x.com/swayam_ruparel](https://x.com/swayam_ruparel)
- **Spotify**: [open.spotify.com/user/4xtfardtha4g82cc4nekzaq9s](https://open.spotify.com/user/4xtfardtha4g82cc4nekzaq9s)
- **Pinterest**: [in.pinterest.com/swayam_ruparel](https://in.pinterest.com/swayam_ruparel/)
- **Location**: Mumbai / Navi Mumbai, Maharashtra, India
- **Academic Program**: B.Tech in Computer Engineering, FCRIT (Class of 2028)

---

## 2. Personal Identity, Mindset & Voice (`Who Swayam Is`)

> **Identity Note for Agents**: Swayam does **not** identify as a "software engineer" or open his personal story with "computer engineer". When writing about him as a person (e.g., About page, personal bios), describe him simply as **Swayam Ruparel** — someone driven by curiosity, persistence, and hands-on building across all areas of life.

### Personal Story (In His Own Words)
> "I'm Swayam Ruparel. I'm someone who likes staying curious, figuring things out, and keeping myself occupied. I enjoy solving problems, building useful things, and finding ways to make them better. I'm ambitious and persistent, and I believe in putting in the work to get where I want to be. Outside of that, I'm someone who enjoys a little bit of everything — music across genres, movies, TV shows, anime, driving, and exploring new places. I enjoy staying active too, whether it's at the gym, going for a run, or playing badminton and lawn tennis. I used to spend quite a bit of time cycling as well. I've also had a taste of working life beyond academics, having spent some time helping out at my uncle's tarpaulin distribution shop. There's always something I want to learn, somewhere I want to go, or something I want to work on. I guess I just enjoy keeping life interesting and moving forward."

### Hobbies & Life Outside Tech
- **Fitness & Sports**: Regular gym workouts, running, badminton, lawn tennis, and previously spent significant time cycling.
- **On the Road & Exploration**: Driving and exploring new places (currently planning a trip in Gujarat).
- **Culture, Reading & Entertainment**: Music across genres, movies, TV shows, anime (currently watching *Jujutsu Kaisen*), and reading (*Economics in One Lesson* by Henry Hazlitt).

### Accomplishments & Experience Beyond Academics
- **Treasurer — Student Council, FCRIT (July 2026 – Present)**: Manages council finances, budgeting, sponsorships, and financial operations for college initiatives and *FACES 2026* (now gearing up for the next college fest).
- **Deputy PR Head — Green Club, FCRIT (2025 – July 2026)**: Led external outreach and communications across a 150+ member sustainability council.
- **Commercial Operations Experience**: Spent hands-on time helping run day-to-day operations at his uncle's tarpaulin distribution shop, gaining practical grounding in real-world commerce outside school.

### Builder Strengths & Philosophy:
1. **First-Principles Builder**: Rejects black-box abstractions. Implements neural network primitives and 3D volumetric convolutions from scratch, derives quantitative financial math (Black-Scholes Greeks, exponential tyre wear), and authors formal IEEE research papers with vector TikZ diagrams.
2. **Systems, Security & Cloud Native**: Architects 4-node Proxmox VE clusters (currently building out a bare-metal data centre / private cloud lab), configures automated DevSecOps pipelines (Jenkins, SonarQube, Bandit, Nexus, Gitea), enforces zero-trust multi-tenancy, and integrates low-level OS/hardware APIs (Android `AudioTrack` PCM radar, Rust chunked file streaming with SHA-256 verification).
3. **Product Execution & High-Velocity UI**: Combines rigorous engineering with refined, Apple/Linear-inspired interfaces. Shipped production SaaS with zero-friction recruiter guest tours (`TestReady.in`), real-time tri-planar medical scan scrubbers (`NeuroFramework`), and college-wide event platforms (`FACES 2026`).
4. **Accountability & Leadership**: Manages fiscal operations and event budgets as Student Council Treasurer at FCRIT.

---

## 3. Education

- **Institution**: Fr. C. Rodrigues Institute of Technology (FCRIT), Navi Mumbai (Affiliated with University of Mumbai)
- **Degree**: Bachelor of Technology (B.Tech) in Computer Engineering
- **Tenure**: 2024 – 2028
- **Academic Standing**: CGPA **8.13** (through Semester 5)
- **Relevant Coursework**:
  - Data Structures & Algorithms
  - Analysis of Algorithms
  - Operating Systems
  - Computer Networks
  - Database Management Systems (DBMS)
  - Software Engineering
  - Internet of Things (IoT)

---

## 4. Technical Skill Matrix

| Category | Technologies & Tools |
| :--- | :--- |
| **Programming Languages** | Python, C, C++, Rust (Tauri), Java, Kotlin, JavaScript, TypeScript, SQL, HTML/CSS |
| **Frontend & Mobile** | Next.js 14/15, React 18, React Native, Android Native (Kotlin + MVVM), Tailwind CSS, Vite |
| **Desktop Systems** | Tauri 2 (Rust Core + React/TypeScript UI), SQLite, Native File APIs |
| **Backend & APIs** | FastAPI, Flask, Node.js, Express, Hono (Cloudflare Workers), RESTful Architecture, Microservices |
| **Databases & Persistence** | PostgreSQL (Alembic, RLS), SQLite, Android Room, Firebase Firestore, Supabase, Nexus Registry |
| **AI / Machine Learning** | PyTorch, 3D Volumetric Convolutions (`Conv3D`), 3D CBAM (Attention Modules), Adaptive Focal Loss, XGBoost, SHAP Explainability, First-Principles Neural Primitives |
| **DevOps & Infrastructure** | Proxmox VE (Bare-metal Virtualization), Linux (Debian/Ubuntu), Docker, Jenkins CI/CD, Nginx, Gitea, SonarQube, Bandit, Cloudflare Tunnels/Workers, Git/GitHub |
| **CS & Security Fundamentals**| Zero-Trust Multi-Tenancy, Argon2id Cryptography, Network Packet Auditing (ARP/DNS/AP spoofing), Memory Management, Concurrency, Systems Architecture |

---

## 5. Verified Project Deep Dives

### 1. NeuroFramework 3D-sMRI — 3D Volumetric Deep Learning for ASD Classification
- **Domain**: Medical AI / Computational Neuroscience (Departmental Research Internship)
- **Status**: Research Implementation + Live Web Workstation ([Preview on Vercel](https://github.com/gitruparel/NeuroFramework-ai))
- **Tech Stack**: Python 3.10+, PyTorch 2.0+, FastAPI, 3D Convolutions (`Conv3D`), 3D CBAM, ABIDE-I Dataset, Vanilla JS/Vercel
- **Methodology & Architecture**:
  - Replicated and adapted the state-of-the-art methodology of *Hammash & Younis (2026)* for Autism Spectrum Disorder (ASD) classification from T1-weighted structural MRI scans.
  - **Tri-Planar 3D ConvNet**: Deployed three parallel volumetric streams processing orthogonal anatomical views (Axial, Coronal, Sagittal) at Full HD $224 \times 224 \times 50$ volumetric resolution.
  - **Attention & Loss**: Integrated 3D Convolutional Block Attention Modules (CBAM) for spatial biomarker localization (highlighting discriminative regions such as the corpus callosum and fronto-temporal cortices) paired with Adaptive Focal Loss to handle class imbalances.
  - **Multi-Site Benchmark**: Achieved **75.95% peak fold accuracy** across 3 independent medical centers ($N=395$ subjects from NYU Langone, University of Michigan, and University of Utah).
  - **Clinical Workstation UI**: Built a tri-planar 60 FPS browser-based workstation featuring slice scrubbers, interactive attention heatmaps, raw `.nii`/`.nii.gz` ingestion, and automated clinical PDF dossier generation.

---

### 2. NetSentinel — Enterprise Mobile Network Security Auditor & IEEE Research Paper
- **Domain**: Mobile Systems, Wireless Security & Signal Intelligence
- **Repository**: [github.com/gitruparel/NetSentinel](https://github.com/gitruparel/NetSentinel)
- **Publication**: Complete camera-ready **IEEE Conference Research Paper** authored in LaTeX/TikZ (`main.tex`, 28 peer-reviewed citations)
- **Tech Stack**: Kotlin, Android MVVM, Firebase Firestore, Room SQLite, Android `AudioTrack` API, Custom Canvas
- **Key Technical Highlights**:
  - **NetTrust Deterministic Engine**: Implemented a real-time threat-scoring engine (0–100 scale) detecting Evil Twin access points, ARP cache poisoning, rogue DNS injections, and active RF jamming.
  - **PCM Acoustic Radar**: Built a low-level physical acoustic radar utilizing the Android `AudioTrack` API to generate PCM sine waves for ambient proximity and signal detection.
  - **High-Performance Canvas**: Custom 60 FPS vector hexagonal radar map rendering directly onto the Android Canvas with zero framework overhead.
  - **Offline-First Persistence**: Engineered a dual-layer storage architecture using Room SQLite (local zero-latency cache) synchronized with Firebase Firestore.
  - **Forensic Chain-of-Custody**: Automatic cryptographic timestamping, GPS logging, and camera snapshot capture for audit-ready incident reports.

---

### 3. Vault (Server 2026) — Ultra-Secure Private Cloud Image Storage
- **Domain**: Cloud Infrastructure, Bare-Metal Virtualization & DevSecOps
- **Repository**: [github.com/gitruparel/photo-vault](https://github.com/gitruparel/photo-vault)
- **Production Endpoint**: `vault.swayamruparel.com` (Sub-260ms latency via Cloudflare Tunnel)
- **Tech Stack**: Proxmox VE, FastAPI, Next.js 14, PostgreSQL, Docker, Jenkins, Gitea, Nginx, SonarQube, Bandit, Nexus, Argon2id
- **Key Technical Highlights**:
  - **4-Node Bare-Metal Cluster**: Built a private cloud infrastructure on Proxmox VE with isolated virtual machines for CI/CD, Gitea source control, Nexus registry, app runtime, and PostgreSQL.
  - **Automated DevSecOps Pipeline**: 
    $$\text{Git Push} \longrightarrow \text{Gitea} \longrightarrow \text{Jenkins} \longrightarrow \text{SonarQube/Bandit Security Gate} \longrightarrow \text{Multi-Stage Docker} \longrightarrow \text{Nexus} \longrightarrow \text{Zero-Downtime Deploy}$$
  - **Zero-Trust Multi-Tenancy**: Built with complete protection against BOLA/IDOR vulnerabilities, Argon2id password hashing, dual JWT/HTTPOnly refresh token rotation, magic byte validation (`\xff\xd8\xff`, `\x89PNG`), EXIF telemetry stripping, and `0600` non-executable storage permissions.

---

### 4. Chronicle — Deterministic Date-Based File Organization Desktop App
- **Domain**: Systems Programming, Desktop Engineering & Storage Verification
- **Tech Stack**: Tauri 2 (Rust Core Engine), React 18, TypeScript, Tailwind CSS, SQLite, Lucide Icons, ExifTool
- **Key Technical Highlights**:
  - **Rust Native Core**: High-speed recursive directory traversal with symlink loop detection, chunked streaming file copies to prevent RAM spikes, and atomic rename mechanics.
  - **Universal & Non-Destructive**: Treats all file formats equally (media, documents, binary); operates in strict copy-only mode preserving source integrity.
  - **Crash-Resilient Job Engine**: Powered by an embedded SQLite database with atomic transactions, allowing idempotent resumption of interrupted transfer jobs.
  - **Integrity Verification**: Automatic post-copy byte verification and SHA-256 hash checks with deterministic numeric collision resolution.
  - **UI/UX**: Minimalist Linear/Vercel-inspired desktop interface featuring paginated previews, execution metrics, and error logs.

---

### 5. TestReady.in — Quantitative Options Strategy Platform
- **Domain**: FinTech, Quantitative Analysis & Algorithmic Trading
- **Status**: Live SaaS Platform ([testready.in](https://testready.in))
- **Tech Stack**: React, TypeScript, Flask, Python, SQLite, XGBoost, SHAP, Black-Scholes Greeks Engine
- **Key Technical Highlights**:
  - **Backtesting & Greeks Engine**: Historical simulation engine with trade reconciliation, drawdown analytics, Sharpe/Sortino ratios, and real-time Black-Scholes Greeks calculation ($\Delta, \Gamma, \Theta, \text{Vega}$).
  - **AI Market Regime Intelligence**: Utilized XGBoost to classify market volatility regimes (bullish, bearish, high-IV, range-bound) and surfaced the underlying performance drivers using SHAP explainability.
  - **Interactive Experience**: Frictionless guest access mode allowing recruiters and users to explore analytics dashboards, equity curves, and automated PDF/Excel reports without friction.

---

### 6. KAVACH-NSE — Noise-Canceling Corporate Disclosure Filter Engine
- **Domain**: Financial Data Engineering & Regulatory Intelligence
- **Tech Stack**: Node.js, Express, TypeScript, Python, REST APIs, Automation
- **Key Technical Highlights**:
  - Ingests official NSE/BSE corporate regulatory filings and filters out intraday noise (routine PR, CSR announcements, volume blips, dealer whispers).
  - Elevates high-conviction structural governance alerts: promoter pledge spikes, statutory auditor resignations, major capital reallocation, and SEBI/RBI regulatory sanctions.

---

### 7. FairShare — Food-Bank Decision Support & Algorithmic Allocation
- **Domain**: Algorithmic Fairness & Resource Optimization (DataNova Hackathon — *Team AI Avengers*)
- **Tech Stack**: React, Vite, Hono (Cloudflare Workers), TypeScript Monorepo, Supabase PostgreSQL, Turborepo
- **Key Technical Highlights**:
  - Engineered progressive max-min fairness algorithms alongside Hamilton largest-remainder capacity-aware allocation baselines.
  - Built full input data cleaning pipelines, synthetic scenario benchmarks (normal, shortage, capacity-constrained), and PostgreSQL row-level security (RLS) policies.

---

### 8. F1 Strategy Simulator — Physics & Telemetry Engine
- **Domain**: Simulation, Mathematical Modeling & Web Development
- **Repository**: [github.com/gitruparel/f1-strategy-simulator](https://github.com/gitruparel/f1-strategy-simulator)
- **Tech Stack**: JavaScript, Node.js, Express, Ergast F1 Telemetry API
- **Key Technical Highlights**:
  - Designed an empirical tyre wear physics engine with exponential lap-time penalties for over-stinted compounds under dynamic weather and track temperatures.
  - Engineered a server-side caching proxy in Node.js to stream live telemetry from the Ergast API while bypassing CORS restrictions.

---

### 9. FACES 2026 Platform & Student Council Digital Infrastructure
- **Domain**: Production Event Tech & Cloud Deployment
- **Tech Stack**: Next.js (App Router), TypeScript, Tailwind CSS, Supabase, Docker, Nginx
- **Key Technical Highlights**:
  - Official web portal for FCRIT’s flagship sports and cultural festival, managing event catalogues, schedules, student registrations, and live updates.

---

## 6. Leadership, Community & Hackathons

- **Treasurer — Student Council, FCRIT** (July 2026 – Present): Oversees financial governance, budgeting, and sponsorship management for student council operations and *FACES 2026*.
- **Deputy PR Head — Green Club, FCRIT** (2025 – July 2026): Led external relations and media campaigns across 150+ student members.
- **Hackathons**:
  - **DataNova Hackathon**: Built *FairShare* (Algorithmic food-bank decision support).
  - **Smart India Hackathon (SIH)**: National-level engineering problem solving.
  - **EY Techathon**: Enterprise technology solution prototyping.
  - **HackQuinox**: High-velocity 24-hour sprint prototyping.
- **Certifications**: Harvard University **CS50P** (Introduction to Programming with Python).

---

## 7. Portfolio Architecture Notes (`swayamruparel.com` v2)

Current live structure of the portfolio repository:
1. **Design Ethos**: Apple-inspired alternating `#000000` dark keynote sections and `#ffffff` / `#f5f5f7` light editorial surfaces (`SF Pro Display` / `SF Pro Text`, `cubic-bezier(0.16, 1, 0.3, 1)` motion curves, Liquid Glass pills, dynamic background-luminance `Navbar`).
2. **Home Page Sections (`/`)**: Hero + interactive particles → 3-track Tech Stack Ribbon (with modal breakdown) → **TestReady.in** flagship (`#projects`) with stochastic grid & parallax cards → **Private Cloud** showcase with bare-metal rack background → **More I've Built** Liquid Glass horizontal carousel (`NeuroFramework-AI`, `NetSentinel`, `Chronicle`, `FairShare`, `MedSync`, `F1 Strategy Simulator`) → scroll-scrubbed **Experiences** tree → centered **Let's get in touch** with light particles → `#f5f5f7` **Footer**.
3. **Dedicated Sub-Pages**:
   - **`/about`**: Apple Editorial Light personal page featuring Swayam's first-person bio paragraph, **Hobbies**, and **Beyond Academics** accomplishments (`src/data/about.ts`).
   - **`/now`**: Generic, data-driven snapshot of current focus areas (`Data Centre Project`, `Student Council`, `Gujarat Trip`, `Reading`, `Anime`) (`src/data/now.ts`).
4. **Social & Presence Links**:
   - Primary: GitHub, LinkedIn, Email, X (Twitter), ATS Resume (`/swayam_ruparel_resume_ATS.pdf`)
   - Personality / Creative / Taste: Spotify profile, Pinterest boards, and dedicated `/about` + `/now` pages.
