# Portfolio Design Specification — Jed Gabriel Malonzo

**Date:** 2026-11-30
**Workspace:** `c:\projects\Portfolio` (`origin`: `https://github.com/jedgabrielmalonzo/Portfolio.git`)
**Target Host:** Vercel (Next.js App Router + Serverless Route Handlers)

---

## 1. Intent & Why

Build a distinctive, motion-rich personal portfolio for **Jed Gabriel Malonzo** (BS Information Technology, Technological Institute of the Philippines – Quezon City) that translates his CV, academic/OJT leadership, 7 technical certifications, 4 seminars, and 8 flagship projects into an interactive web experience deployed on Vercel.

The visual identity synthesizes four active moodboard references into one cohesive design system:
1. **`sawad.framer.website`** — base architecture, `#151312` dark canvas, sticky white left profile card with `#f46c38` orange backdrop framing Jed's portrait, two-tone stacked headings, metric counters, orange/lime bento cards, and vertical section flow.
2. **`aadarshrai.vercel.app`** — fullscreen dark multilingual greeting preloader (`Hello → Kamusta → Namaste → Olá → Konnichiwa → Bonjour`) with a curved SVG bottom-arc exit transition.
3. **`luca-felix.com`** — macOS-dock cursor-proximity magnification and floating tooltip pills integrated into Sawad's centered top floating navigation pill.
4. **`tajmirul.site`** — 2-column `MY STACK` layout (bold muted condensed category titles on the left, full-color brand icons + labels on the right) paired with a desktop **custom crosshair cursor** (viewport X/Y hairlines + center reticle + coordinate readout).

*(Note: The `bryllim.com/gear` / `/gear` section was dropped per user request on 2026-11-30.)*

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- Ground all portfolio copy, metrics, roles, projects, experience, certifications, and seminars directly in Jed's CV PDF and `github.com/jedgabrielmalonzo` repositories.
- Deliver fluid, 60fps Framer Motion interactions (`transform` and `opacity` driven) that respect `prefers-reduced-motion` and degrade cleanly on touch screens.
- Provide a reliable **Option A** serverless backend on Vercel:
  - `POST /api/contact`: schema-validated, spam-protected contact form delivering inquiries via Resend to `jedgabrielmalonzo@gmail.com`.
  - `GET /api/github`: ISR-cached (`3600s`) GitHub repository metadata enrichment merged cleanly with curated CV case-study copy.
- Provide an interactive, print-ready `/cv` route (`window.print()` / `@media print` styled resume view) showing `Antipolo City, PH` and email while keeping street address and cell number private.

### Non-Goals (Out of Scope for v1)
- No Gear page (`/gear`) or hardware setup section (explicitly dropped by user).
- No database (Supabase/Postgres), authentication, CMS admin dashboard, visitor guestbook, or view/like counters.
- No blog/articles engine (Sawad's *Design Thoughts* section is replaced by Experience, Certifications & Seminars).
- No fabricated client counts, fake years of agency experience, or invented live demo URLs.

### Anti-Goals
- Never block returning visitors or reduced-motion users behind a multi-second splash screen.
- Never break native scrolling, keyboard focus states, or mobile tap targets with the custom crosshair or dock magnification.
- Never distort skin tones or clip Jed's formal portrait inside the `#f46c38` orange backdrop card; use clean rounded studio framing over the `#f46c38` accent panel with Sawad's dashed SVG arc flourishes.

---

## 3. Constraints

- **Framework & Runtime:** Next.js (App Router, TypeScript), Node.js `v22.x` (`npm` `10.9.2` locally), Tailwind CSS, `framer-motion`, `lucide-react`, `zod`, `resend`.
- **Deployment:** Vercel serverless functions for `/api/contact` and `/api/github`.
- **Environment Variables:**
  - `RESEND_API_KEY` (required in production for contact emails)
  - `CONTACT_TO_EMAIL` (defaults to `jedgabrielmalonzo@gmail.com`)
  - `CONTACT_FROM_EMAIL` (verified Resend sender, e.g., `Portfolio <onboarding@resend.dev>` for initial setup)
  - `GITHUB_TOKEN` (optional, raises GitHub API rate limit during server ISR refreshes)
- **Local Image Asset:** Copy user-uploaded portrait `C:/Users/USER/.gemini/antigravity/brain/e75ab31a-9a39-40c6-a0ee-9b366a2eb3f7/.user_uploaded/media_1796042434306_211875dc.jpg` to `public/images/profile.jpg` during implementation (`next/image` local asset, zero remote image dependencies).
- **Accessibility & Responsiveness:** Full support from `375px` mobile viewports to `1440px+` desktop; keyboard-accessible modals, nav, and forms; custom crosshair disabled on `(pointer: coarse)` and `prefers-reduced-motion: reduce`.

---

## 4. Approaches Considered

| Approach | Summary | Tradeoffs | Decision |
|---|---|---|---|
| **Option A: Lean Vercel Serverless** | Next.js Route Handlers (`POST /api/contact` + `GET /api/github` ISR cache), curated TypeScript content modules | Zero DB setup or cost; content edits happen via git push | **Chosen** |
| **Option B: Database-Backed (`Next.js + Supabase`)** | Adds Postgres tables for projects/guestbook + admin auth | Unneeded operational & schema complexity for v1 | Rejected (can upgrade later) |

---

## 5. Architecture & Visual System

### 5.1 Design Tokens (Sawad Foundation)
- **Colors:**
  - Background Canvas: `#151312`
  - Surface Dark / Cards: `#1c1a19` (subtle border `rgba(255, 255, 255, 0.08)`)
  - Floating Nav Pill: `rgba(34, 34, 34, 0.8)` + `backdrop-blur-md` + `1px solid rgba(182, 180, 189, 0.2)`
  - Light Surface (Profile Card): `#ffffff` / `#faf7f3` (dark text `#151312`, muted `#555250`)
  - Primary Text: `#ffffff`
  - Secondary Body Text: `#998f8f`
  - Muted Stacked Sub-headings: `#6a6b6e`
  - Primary Accent (Orange): `#f46c38`
  - Secondary Accent (Lime): `#c5ff41`
- **Typography:**
  - `Poppins` (600–700, `-0.03em` tracking) for display hero and stacked section headings.
  - `Inter` (400–500) for body copy, cards, and UI labels.
  - `JetBrains Mono` for crosshair coordinates, GitHub stars, dates, and technical metadata.

### 5.2 Signature Interactive Components
1. **Multilingual Curved Preloader (`components/motion/Preloader.tsx`):**
   - Renders once per browser session (`sessionStorage.getItem("portfolio_preloader_seen")`) and skips immediately when `prefers-reduced-motion: reduce`.
   - Cycles `•` + greetings every ~220ms (`Hello` → `Kamusta` → `Namaste` → `Olá` → `Konnichiwa` → `Bonjour`), then slides upward (`y: 0 -> -100%`) with an SVG curved bottom edge (`cubic-bezier(0.76, 0, 0.24, 1)`).
2. **Dock-Magnified Top Pill Navigation (`components/layout/FloatingNav.tsx`):**
   - Fixed centered top pill containing 6 icon links: `Home` (`/`), `Projects` (`/#projects`), `Experience` (`/#experience`), `Stack` (`/#stack`), `CV` (`/cv`), `Contact` (`/#contact`).
   - Desktop (`pointer: fine`): tracks horizontal cursor position with Framer Motion `useMotionValue` + `useTransform` + `useSpring` (`stiffness: 350, damping: 28`), magnifying hovered and adjacent icons (`36px` base → `52px` peak) while mounting a floating tooltip pill below the hovered icon.
   - Active state uses `#f46c38` icon tint and subtle `#f46c38/20` glow.
3. **Custom Crosshair Cursor (`components/motion/CrosshairCursor.tsx`):**
   - Desktop fine-pointer only; hidden on touch devices and reduced motion.
   - Tracks mouse X/Y via Framer Motion springs (`stiffness: 600, damping: 35`): renders `1px` full-width horizontal and full-height vertical hairlines (`rgba(255,255,255,0.10)`), an `#f46c38` center reticle (`20px` brackets + `4px` dot that snaps/expands on interactive targets), and a compact monospace `X:000 Y:000` readout.
   - Includes a subtle `Shift+C` toggle to disable hairlines anytime (default: enabled on desktop).

---

## 6. Grounded CV & GitHub Content Model

### 6.1 Profile Card (`data/profile.ts`)
- **Name:** Jed Gabriel Malonzo (`@jedgabrielmalonzo`)
- **Portrait:** `/images/profile.jpg` (user-uploaded formal headshot framed cleanly inside Sawad's `#f46c38` accent panel with dashed orange arcs)
- **Headline / Role:** BS Information Technology · Technological Institute of the Philippines (TIP) QC
- **Location:** Antipolo City, Philippines (exact street address and cell number omitted for public privacy)
- **Email:** `jedgabrielmalonzo@gmail.com`
- **Social Links:**
  - GitHub: `https://github.com/jedgabrielmalonzo`
  - LinkedIn: `https://www.linkedin.com/in/jed-gabriel-malonzo-3990a3359/`
  - Email: `mailto:jedgabrielmalonzo@gmail.com`
  - Printable CV: `/cv`
- **Career Bio (from CV):** Motivated BS Information Technology student equipped with hands-on experience in full-stack web & mobile application development, database management, AI integration, and IoT systems.
- **Metrics:** `08` Projects Shipped · `07` Certifications · `27` Public Repos (live-synced via `/api/github`)

### 6.2 Projects (`data/projects.ts` — All 8 CV Projects)
Filter categories: `All`, `IoT & Mobile`, `Full-Stack Web`, `AI & Games`. All 8 repos are public on GitHub (`githubUrl` verified; `liveUrl` omitted as none exist yet):

1. **FurFeel — IoT-Based Canine Stress Monitoring System**
   - Category: `IoT & Mobile` | Role: `Main Developer & Team Leader`
   - Repo: `https://github.com/jedgabrielmalonzo/furfeel-capstone` (`jedgabrielmalonzo/furfeel-capstone`, fallback stars: `0`)
   - Summary: Collects biometric, behavioral, and environmental canine data through wearable sensors, featuring ML stress-level classification, real-time alerts, a dog-owner mobile app, and a veterinary web dashboard.
   - Tech: `ESP32`, `Flutter`, `React`, `Supabase`, `Machine Learning`, `IoT Sensors`
2. **ResuMate — AI-Powered Resume and Interview Assistant**
   - Category: `AI & Games` | Role: `Main Developer`
   - Repo: `https://github.com/jedgabrielmalonzo/ResuMate-AI-Resume-Builder` (`jedgabrielmalonzo/ResuMate-AI-Resume-Builder`, fallback stars: `1`)
   - Summary: React Native mobile app helping job seekers build customizable resumes with PDF export, generate AI-driven interview questions, and receive career guidance via an integrated chatbot.
   - Tech: `React Native`, `Expo`, `TypeScript`, `JavaScript`, `Firebase`, `Google Gemini AI`
3. **SafeRide — IoT-Based Passenger Safety Monitoring System**
   - Category: `IoT & Mobile` | Role: `Backend Developer`
   - Repo: `https://github.com/jedgabrielmalonzo/saferide-iot-app` (`jedgabrielmalonzo/saferide-iot-app`, fallback stars: `1`)
   - Summary: Mobile-based IoT safety monitoring system preventing public utility vehicle overloading (e.g., Montalban–Cubao jeepney routes) through load sensors, real-time passenger counting, and capacity alerts.
   - Tech: `Flutter`, `Dart`, `Firebase`, `IoT Sensors`
4. **HydroGate — Automated Floodgate and Monitoring System**
   - Category: `IoT & Mobile` | Role: `Main Developer`
   - Repo: `https://github.com/KingAB004/Hydro-Gate-Iot` (`KingAB004/Hydro-Gate-Iot`, pinned on Jed's profile, fallback stars: `2`)
   - Summary: IoT flood monitoring app delivering real-time water-level telemetry, automated floodgate motor actuation, alert notifications, and an integrated AI chatbot for weather insights.
   - Tech: `Flutter`, `Dart`, `Firebase`, `ESP32`, `IoT Sensors`
5. **JayJef Auto Parts & Supplies — Inventory Management System**
   - Category: `Full-Stack Web` | Role: `Main Developer`
   - Repo: `https://github.com/jedgabrielmalonzo/JayJef-Auto-Parts-and-Supplies-Inventory-Management-System` (`jedgabrielmalonzo/JayJef-Auto-Parts-and-Supplies-Inventory-Management-System`, fallback stars: `0`)
   - Summary: Web inventory management system for an automotive air-conditioning parts business featuring stock monitoring, dashboard reporting, and a Python PaddleOCR microservice for receipt scanning.
   - Tech: `React`, `Node.js`, `Express.js`, `PostgreSQL`, `Python`, `PaddleOCR`
6. **PeakPH Commerce — E-Commerce Platform**
   - Category: `Full-Stack Web` | Role: `Main Developer`
   - Repo: `https://github.com/jedgabrielmalonzo/PeakPh_Commerce-Secure` (`jedgabrielmalonzo/PeakPh_Commerce-Secure`, fallback stars: `0`)
   - Summary: Secure camping and outdoor equipment e-commerce platform implementing catalog management, user authentication, shopping cart, checkout, inventory tracking, and security controls.
   - Tech: `PHP`, `MySQL`, `JavaScript`, `HTML`, `CSS`
7. **Aurora Box — Theme Park Booking System**
   - Category: `Full-Stack Web` | Role: `Main Developer`
   - Repo: `https://github.com/jedgabrielmalonzo/AuroraBoxTickets-Ticketing-System` (`jedgabrielmalonzo/AuroraBoxTickets-Ticketing-System`, fallback stars: `0`)
   - Summary: Web-based booking platform for theme parks, water parks, museums, and nature parks featuring online ticket reservations, vendor management, administrative dashboards, Google OAuth, and PayPal integration.
   - Tech: `PHP`, `MySQL`, `JavaScript`, `HTML`, `CSS`, `Google OAuth`, `PayPal`
8. **Classroom Confidential — Unity-Based Game Development Project**
   - Category: `AI & Games` | Role: `Main Developer`
   - Repo: `https://github.com/jedgabrielmalonzo/Classroom-Confidential-Unity-Game` (`jedgabrielmalonzo/Classroom-Confidential-Unity-Game`, fallback stars: `0`)
   - Summary: C#-based mystery-adventure pixel-art game built in Unity featuring interactive dialogue, branching choices, school exploration, and puzzle mechanics.
   - Tech: `Unity`, `C#`

### 6.3 Experience, Leadership, Certifications & Seminars (`data/credentials.ts`)
- **Experience / OJT / Leadership (3 entries):**
  1. `Main Developer & Academic Project Team Leader — FurFeel` | `Technological Institute of the Philippines – Quezon City (Capstone Project)` | `2026`
     - Coordinated team members, delegated development tasks, and led system integration across ESP32 wearable sensors, Flutter mobile app, React veterinary dashboard, Supabase DB, and ML stress classification in partnership with an external organization.
  2. `Main Developer — JayJef Auto Parts & Supplies IMS` | `JayJef Auto Parts & Supplies` | `2026`
     - Built a production inventory monitoring and reporting system with React, Node.js/Express, PostgreSQL, and a Python PaddleOCR receipt-scanning microservice tailored to real business needs.
  3. `Member — AWS Student Organization` | `Technological Institute of the Philippines – Quezon City` | `2026`
     - Active co-curricular engagement in cloud computing initiatives and campus tech community events.
- **Certifications (7 entries — exact titles, issuers, dates):**
  1. `SAP Certified – SAP Generative AI Developer – ABAP Cloud` · SAP · Issued Oct 2026 · Expires Oct 2027
  2. `SAP Certified – Back-End Developer – ABAP Cloud` · SAP · Issued Oct 2026 · Expires Oct 2027
  3. `Gemini Certification for Students (K12)` · Google Gemini · Issued Oct 2026 · Expires Oct 2029
  4. `Oracle Cloud Infrastructure 2025 Certified Foundations Associate` · Oracle · Issued Sep 2025 · Expires Sep 2027
  5. `Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate` · Oracle · Issued Sep 2025 · Expires Sep 2027
  6. `Oracle Cloud Infrastructure 2025 Certified Developer Professional` · Oracle · Issued Sep 2025 · Expires Sep 2027
  7. `Cybersecurity – Asian Development Bank Institute (ADBI)` · ADBI · Issued Nov 2026
- **Seminars & Trainings (4 entries — exact titles, organizers, dates, locations):**
  1. `T.I.P. TechX Summit 2026: Creating What's Next` · Technological Institute of the Philippines · Oct 15, 2026 · Quezon City
  2. `Shaping the Future with AI: Machine Learning to Deep Learning` · ACM – TIP QC Chapter · Sep 16, 2025 · Quezon City
  3. `Current Trends and Issues in Computing Tour` · Technological Institute of the Philippines · May 9, 2025 · Subic, Zambales
  4. `Data Analytics in the New Innovation of 21st Century Technology` · Programming Development Center Philippines (PDCP) · Mar 1, 2025 · Quezon City

### 6.4 Tech Stack (`data/stack.ts`, Tajmirul Layout)
2-column rows (`FRONTEND`, `MOBILE & IOT`, `BACKEND & DB`, `AI & TOOLS`) displaying crisp colored brand SVGs + white labels:
- `FRONTEND`: TypeScript, JavaScript, React, Next.js, Tailwind CSS, Framer Motion, HTML5, CSS3
- `MOBILE & IOT`: Flutter, Dart, React Native, Expo, ESP32, Arduino IDE
- `BACKEND & DB`: Node.js, Express.js, Python, PHP, Java, C#, PostgreSQL, MySQL, Supabase, Firebase, MongoDB Atlas
- `AI & TOOLS`: Google Gemini AI, PaddleOCR, Unity, Git, GitHub, VS Code

### 6.5 Routes Summary
- `/`: Main portfolio (Preloader + Sticky Profile Card + Hero/Bento + 8 Projects + Experience/Certifications/Seminars + Tech Stack + Contact Form + Footer).
- `/cv`: Interactive print-ready resume view mirroring Jed's CV (`Antipolo City, PH` + email only; exact street address & cell omitted) with a `"Print / Save as PDF"` action.

---

## 7. Backend Design (Option A — Vercel Route Handlers)

### `POST /api/contact`
- **Input:** `{ name: string, email: string, topic: string, message: string, company?: string }` (`company` = hidden honeypot; if non-empty, silently return `200 { ok: true }` without sending email).
- **Validation:** `zod` schema (`name` 2–80 chars, valid `email`, `topic` in `["Internship / OJT", "Full-Time / Junior Dev", "Freelance / Collab"]`, `message` 10–2000 chars). Invalid input returns `400` with field errors.
- **Rate Limiting:** In-memory sliding-window map per client IP (`x-forwarded-for`), max 5 submissions per 10 minutes (`429` with `Retry-After` if exceeded).
- **Delivery:** Calls Resend SDK (`resend.emails.send`) to `CONTACT_TO_EMAIL` with `replyTo: email`. Returns `200 { ok: true }` on success; if `RESEND_API_KEY` is missing in `NODE_ENV !== "production"`, logs structured payload and returns `200 { ok: true, simulated: true }` so local builds/tests succeed cleanly, while returning `503` in production when misconfigured.

### `GET /api/github`
- **Behavior:** Server-side `fetch` (`next: { revalidate: 3600 }`) to:
  1. `https://api.github.com/users/jedgabrielmalonzo` (live `public_repos`, `followers`)
  2. `https://api.github.com/users/jedgabrielmalonzo/repos?per_page=100&sort=updated` (covers 7 of 8 CV repos)
  3. `https://api.github.com/repos/KingAB004/Hydro-Gate-Iot` (explicitly fetches collaborator repo HydroGate so it receives live stars/updated timestamp)
- **Caching:** `Cache-Control: public, s-maxage=3600, stale-while-revalidate=86400`.
- **Resilience:** Any non-200 or network error falls back cleanly to bundled static stats (`fallback: true`, `publicRepos: 27`).

---

## 8. Settled Decisions & Calls Made
- **Dropped Gear section completely:** Removed `/gear`, `#gear-preview`, and `data/gear.ts`; replaced the 6th nav slot with `/cv` so the top dock stays balanced (`Home`, `Projects`, `Experience`, `Stack`, `CV`, `Contact`).
- **Print-ready `/cv` route with privacy filtering:** Built `/cv` (`@media print`) displaying `Antipolo City, PH`, email, GitHub, and LinkedIn while keeping street block/lot and personal phone private.
- **Portrait framing:** Keep natural colors inside a crisp rounded frame on Sawad's `#f46c38` backdrop card rather than blending skin tones with `mix-blend-multiply`.
- **Collaborator GitHub fetch:** `GET /api/github` explicitly fetches `KingAB004/Hydro-Gate-Iot` alongside `jedgabrielmalonzo` repos so all 8 CV projects receive live star counts.
- **Crosshair UX guardrails:** Desktop fine-pointer only, auto-disabled on touch/reduced motion, plus `Shift+C` toggle to hide hairlines anytime.
- **Database-free contact pipeline:** Used `resend` + `zod` + in-memory sliding-window rate limiter to keep Option A lightweight for Vercel.
