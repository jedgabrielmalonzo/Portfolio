# Jed Gabriel Malonzo Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and verify Jed Gabriel Malonzo's Framer Motion portfolio with Next.js App Router and an Option A Vercel serverless backend (`POST /api/contact`, `GET /api/github`).

**Architecture:** A Next.js App Router TypeScript application styled with Tailwind CSS (`#151312` Sawad dark canvas, `#ffffff` sticky profile card, `#f46c38` orange & `#c5ff41` lime bento accents) combining a multilingual curved preloader (`aadarshrai`), dock-magnified top floating nav (`sawad` + `luca-felix`), custom desktop crosshair cursor & 2-column `MY STACK` layout (`tajmirul`), and a privacy-filtered printable `/cv` route. Serverless API routes handle Zod/Resend contact delivery and 1-hour ISR-cached GitHub repository sync with static CV fallbacks.

**Tech Stack:** Next.js 15 (App Router), TypeScript, Tailwind CSS v4, `framer-motion`, `lucide-react`, `zod`, `resend`, Vitest + React Testing Library (`jsdom`).

**Spec:** `docs/superpowers/specs/2026-11-30-portfolio-design.md`

## Global Constraints

- Platform & Runtime: Next.js App Router (TypeScript), Node.js `v22.x`, `npm`, Vercel serverless Route Handlers.
- Design Palette: Background `#151312`, Dark Card `#1c1a19`, Floating Nav `rgba(34,34,34,0.8)` + blur, Light Card `#ffffff` / `#faf7f3`, Primary Text `#ffffff`, Muted `#998f8f`, Sub-headings `#6a6b6e`, Orange `#f46c38`, Lime `#c5ff41`.
- Typography: `Poppins` (display/headers), `Inter` (body/UI), `JetBrains Mono` (coordinates/stats/dates).
- No Gear section (`/gear`, `#gear-preview`, `data/gear.ts` excluded).
- No database, no fabricated live demo URLs, no fake metrics, and no unredacted street address (`Kingsville Royale...`) or personal phone (`+63 960...`) on public routes.
- Accessibility: Respect `prefers-reduced-motion: reduce`, disable crosshair on `(pointer: coarse)` and touch screens, support `Shift+C` crosshair toggle, and keep every modal/nav keyboard accessible.
- Portrait Asset: Copy `C:/Users/USER/.gemini/antigravity/brain/e75ab31a-9a39-40c6-a0ee-9b366a2eb3f7/.user_uploaded/media_1796042434306_211875dc.jpg` to `public/images/profile.jpg`.

## Review Focus

1. `POST /api/contact` with a non-empty `company` honeypot returns HTTP `200 { ok: true }` silently without invoking Resend delivery.
2. `POST /api/contact` exceeding 5 requests in 10 minutes from the same IP (`x-forwarded-for`) returns HTTP `429` with a numeric `Retry-After` header.
3. `POST /api/contact` when `NODE_ENV === "production"` and `RESEND_API_KEY` is missing returns HTTP `503` instead of simulating success.
4. `GET /api/github` when `api.github.com` fails globally or only `KingAB004/Hydro-Gate-Iot` fails returns HTTP `200` gracefully using bundled fallback stats (`publicRepos >= 27`, `fallback: true`) without crashing.
5. `Preloader` and `CrosshairCursor` when `prefers-reduced-motion: reduce` is active or `sessionStorage.getItem("portfolio_preloader_seen") === "1"` render non-blocking / disabled immediately so content is never trapped.

---

### Task 1: Project Scaffold, Design Tokens, Fonts & Portrait Asset

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `postcss.config.mjs`
- Create: `vitest.config.ts`
- Create: `vitest.setup.ts`
- Create: `.gitignore`
- Create: `.env.example`
- Create: `public/images/profile.jpg` (copied from user-uploaded CV photo)
- Create: `src/app/globals.css`
- Create: `src/app/layout.tsx`
- Create: `src/lib/utils.ts`
- Test: `tests/smoke.test.tsx`

**Interfaces:**
- Produces:
  - `cn(...inputs: ClassValue[]): string` in `src/lib/utils.ts`
  - `RootLayout` in `src/app/layout.tsx` loading `--font-poppins`, `--font-inter`, `--font-mono`
  - Tailwind CSS v4 tokens & `@media print` rules in `src/app/globals.css`

- [ ] **Step 1: Initialize `package.json`, TypeScript, Next.js, Tailwind v4, Vitest configs, `.gitignore`, `.env.example`, and copy `public/images/profile.jpg`**

Create `package.json` with scripts (`dev`, `build`, `start`, `lint`, `test`, `typecheck`), dependencies (`next`, `react`, `react-dom`, `framer-motion`, `lucide-react`, `zod`, `resend`, `clsx`, `tailwind-merge`), and devDependencies (`typescript`, `@types/node`, `@types/react`, `@types/react-dom`, `tailwindcss`, `@tailwindcss/postcss`, `vitest`, `@vitejs/plugin-react`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`, `eslint`, `eslint-config-next`), then run `npm install`.

- [ ] **Step 2: Write the failing smoke test (`tests/smoke.test.tsx`)**

```tsx
import { describe, expect, it } from "vitest";
import { cn } from "@/lib/utils";

describe("foundation utilities", () => {
  it("merges conditional Tailwind class names cleanly", () => {
    expect(cn("px-4 py-2", false && "hidden", "px-6")).toBe("py-2 px-6");
  });
});
```

- [ ] **Step 3: Run test to verify it fails**

Run: `npx vitest run tests/smoke.test.tsx`
Expected: FAIL because `@/lib/utils` does not exist yet.

- [ ] **Step 4: Implement `src/lib/utils.ts`, `src/app/globals.css`, and `src/app/layout.tsx`**

Implement `cn`, Sawad color/font theme variables and `@media print` utilities in `src/app/globals.css`, and `RootLayout` with `Poppins`, `Inter`, and `JetBrains_Mono` Google Fonts and full SEO metadata.

- [ ] **Step 5: Run smoke test & typecheck to verify pass**

Run: `npx vitest run tests/smoke.test.tsx && npm run typecheck`
Expected: PASS (1/1 test) and 0 TypeScript errors.

- [ ] **Step 6: Commit Task 1**

```bash
git add package.json package-lock.json tsconfig.json next.config.ts postcss.config.mjs vitest.config.ts vitest.setup.ts .gitignore .env.example public/images/profile.jpg src/app/globals.css src/app/layout.tsx src/lib/utils.ts tests/smoke.test.tsx
git commit -m "chore: scaffold Next.js portfolio with Tailwind v4, Vitest, fonts, and profile asset"
```

---

### Task 2: Typed CV Content Data & Portfolio Merging Helpers

**Files:**
- Create: `src/types/portfolio.ts`
- Create: `src/data/profile.ts`
- Create: `src/data/projects.ts`
- Create: `src/data/credentials.ts`
- Create: `src/data/stack.ts`
- Create: `src/lib/portfolio.ts`
- Test: `tests/data-and-portfolio.test.ts`

**Interfaces:**
- Consumes: none
- Produces:
  - Types `ProjectItem`, `ProjectCategory`, `ExperienceItem`, `CertificationItem`, `SeminarItem`, `StackCategory`, `GithubSyncPayload`, `ProfileData` in `src/types/portfolio.ts`
  - `PROFILE` in `src/data/profile.ts`
  - `PROJECTS` (8 items) in `src/data/projects.ts`
  - `EXPERIENCE`, `CERTIFICATIONS` (7 items), `SEMINARS` (4 items) in `src/data/credentials.ts`
  - `STACK_CATEGORIES` (4 rows) in `src/data/stack.ts`
  - `filterProjectsByCategory(projects: ProjectItem[], category: ProjectCategory | "All"): ProjectItem[]`
  - `mergeGithubStats(projects: ProjectItem[], github: GithubSyncPayload): Array<ProjectItem & { stars: number; updatedAt?: string }>`

- [ ] **Step 1: Write failing tests in `tests/data-and-portfolio.test.ts`**

Assert exact CV grounded data invariants:
- `PROJECTS` has length `8`, unique `slug`s, exact GitHub URLs (`KingAB004/Hydro-Gate-Iot`, `jedgabrielmalonzo/furfeel-capstone`, `jedgabrielmalonzo/ResuMate-AI-Resume-Builder`, `jedgabrielmalonzo/saferide-iot-app`, etc.), and zero `liveUrl`s.
- `CERTIFICATIONS` has length `7` and `SEMINARS` has length `4`.
- `PROFILE` excludes street block/lot (`Kingsville`) and personal phone (`0960`/`960 564`), and includes `jedgabrielmalonzo@gmail.com` and LinkedIn `jed-gabriel-malonzo-3990a3359`.
- `filterProjectsByCategory` filters correctly for `"All"` and `"IoT & Mobile"`.
- `mergeGithubStats` overrides fallback stars with live API repo counts case-insensitively and preserves fallback stars when missing.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/data-and-portfolio.test.ts`
Expected: FAIL because `@/data/*` and `@/lib/portfolio` do not exist.

- [ ] **Step 3: Create `src/types/portfolio.ts`, `src/data/*.ts`, and `src/lib/portfolio.ts`**

Populate every CV item verbatim from the spec (`8` projects, `3` experience/co-curricular rows, `7` certifications, `4` seminars, `4` tech stack categories) and implement `filterProjectsByCategory` and `mergeGithubStats`.

- [ ] **Step 4: Run tests to verify pass**

Run: `npx vitest run tests/data-and-portfolio.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit Task 2**

```bash
git add src/types/portfolio.ts src/data/profile.ts src/data/projects.ts src/data/credentials.ts src/data/stack.ts src/lib/portfolio.ts tests/data-and-portfolio.test.ts
git commit -m "feat: add typed CV data modules and GitHub merge utilities"
```

---

### Task 3: Option A Vercel Serverless Backend (`/api/contact` & `/api/github`)

**Files:**
- Create: `src/lib/contact-schema.ts`
- Create: `src/lib/rate-limit.ts`
- Create: `src/lib/github.ts`
- Create: `src/app/api/contact/route.ts`
- Create: `src/app/api/github/route.ts`
- Test: `tests/api-contact.test.ts`
- Test: `tests/api-github.test.ts`

**Interfaces:**
- Consumes: `PROJECTS`, `PROFILE`
- Produces:
  - `contactSchema`, `CONTACT_TOPICS` in `src/lib/contact-schema.ts`
  - `checkRateLimit(key: string, now?: number): { allowed: boolean; retryAfterSeconds: number }` and `resetRateLimiter(): void` in `src/lib/rate-limit.ts`
  - `getGithubPortfolioData(): Promise<GithubSyncPayload>` in `src/lib/github.ts`
  - `POST(request: Request)` in `src/app/api/contact/route.ts`
  - `GET()` in `src/app/api/github/route.ts` returning `GithubSyncPayload` (`publicRepos`, `reposByFullName`, `fallback`, `fetchedAt`)

- [ ] **Step 1: Write failing tests in `tests/api-contact.test.ts` and `tests/api-github.test.ts`**

Cover all Review Focus cases 1–4:
- `api-contact.test.ts`:
  - Invalid payload returns `400` with `errors`.
  - Filled `company` honeypot returns `200 { ok: true }` without invoking Resend (`sendMock` called 0 times).
  - 6th request within 10 minutes from same `x-forwarded-for` returns `429` with `Retry-After` header.
  - Missing `RESEND_API_KEY` in `NODE_ENV=production` returns `503`.
  - Missing `RESEND_API_KEY` in non-production logs & returns `200 { ok: true, simulated: true }`.
  - Valid payload with `RESEND_API_KEY` sends email to `jedgabrielmalonzo@gmail.com` with `replyTo` and returns `200 { ok: true }`.
- `api-github.test.ts`:
  - Returns live `publicRepos` and `reposByFullName` including `kingab004/hydro-gate-iot` when GitHub fetches succeed (`fallback: false`).
  - Falls back cleanly to `200` (`fallback: true`, `publicRepos: 27`) when `fetch` rejects or returns `403`.
  - Uses per-repo fallback for `KingAB004/Hydro-Gate-Iot` when that single endpoint fails while user repos succeed.

- [ ] **Step 2: Run tests to verify failure**

Run: `npx vitest run tests/api-contact.test.ts tests/api-github.test.ts`
Expected: FAIL because route handlers and libs do not exist yet.

- [ ] **Step 3: Implement `contact-schema.ts`, `rate-limit.ts`, `github.ts`, `api/contact/route.ts`, and `api/github/route.ts`**

Implement clean Zod validation, sliding-window IP limiter (`MAX=5`, `WINDOW_MS=600_000`), Resend integration, and `getGithubPortfolioData()` (`next: { revalidate: 3600 }`) shared by `api/github/route.ts` and `src/app/page.tsx`.

- [ ] **Step 4: Run tests to verify pass**

Run: `npx vitest run tests/api-contact.test.ts tests/api-github.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit Task 3**

```bash
git add src/lib/contact-schema.ts src/lib/rate-limit.ts src/lib/github.ts src/app/api/contact/route.ts src/app/api/github/route.ts tests/api-contact.test.ts tests/api-github.test.ts
git commit -m "feat: add contact validation, rate limiting, Resend API, and cached GitHub sync endpoint"
```

---

### Task 4: Framer Motion Signature Layer (`Preloader`, `FloatingNav`, `CrosshairCursor`)

**Files:**
- Create: `src/components/motion/Preloader.tsx`
- Create: `src/components/layout/FloatingNav.tsx`
- Create: `src/components/motion/CrosshairCursor.tsx`
- Test: `tests/motion-components.test.tsx`

**Interfaces:**
- Consumes: `cn`
- Produces:
  - `<Preloader />` (multilingual bullet cycling + SVG curved exit, skipped when `prefers-reduced-motion` or `sessionStorage["portfolio_preloader_seen"] === "1"`)
  - `<FloatingNav activeRoute?: "/" | "/cv" />` (Sawad top centered pill + Luca Félix dock proximity magnification + floating tooltip pill for 6 links: `Home`, `Projects`, `Experience`, `Stack`, `CV`, `Contact`)
  - `<CrosshairCursor />` (desktop fine-pointer X/Y hairlines + `#f46c38` reticle + monospace `X/Y` readout + `Shift+C` toggle)

- [ ] **Step 1: Write failing tests in `tests/motion-components.test.tsx`**

Cover Review Focus #5 and interactive contracts:
- `Preloader` renders nothing when `sessionStorage.getItem("portfolio_preloader_seen") === "1"`.
- `Preloader` renders nothing when `prefers-reduced-motion: reduce` matches.
- `Preloader` displays `"Hello"` on initial unseen session and marks `sessionStorage` on completion.
- `FloatingNav` renders all 6 accessible navigation links (`Home`, `Projects`, `Experience`, `Stack`, `CV`, `Contact`) without any `/gear` link.
- `CrosshairCursor` stays hidden under `prefers-reduced-motion: reduce` and toggles visibility cleanly on `Shift+C`.

- [ ] **Step 2: Run test to verify failure**

Run: `npx vitest run tests/motion-components.test.tsx`
Expected: FAIL because components do not exist yet.

- [ ] **Step 3: Implement `Preloader.tsx`, `FloatingNav.tsx`, and `CrosshairCursor.tsx`**

Build all three components using GPU-friendly Framer Motion primitives (`useMotionValue`, `useTransform`, `useSpring`, `AnimatePresence`, `useReducedMotion`).

- [ ] **Step 4: Run tests to verify pass**

Run: `npx vitest run tests/motion-components.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit Task 4**

```bash
git add src/components/motion/Preloader.tsx src/components/layout/FloatingNav.tsx src/components/motion/CrosshairCursor.tsx tests/motion-components.test.tsx
git commit -m "feat: add multilingual curved preloader, dock-magnified nav, and crosshair cursor"
```

---

### Task 5: Sawad Core Columns (`ProfileCard`, `HeroSection`, `ProjectsSection`, `ProjectModal`)

**Files:**
- Create: `src/components/sections/ProfileCard.tsx`
- Create: `src/components/sections/HeroSection.tsx`
- Create: `src/components/sections/ProjectsSection.tsx`
- Create: `src/components/sections/ProjectModal.tsx`
- Test: `tests/projects-section.test.tsx`

**Interfaces:**
- Consumes: `PROFILE`, `PROJECTS`, `filterProjectsByCategory`
- Produces:
  - `<ProfileCard />` (sticky `#ffffff` Sawad card with `/images/profile.jpg` over `#f46c38` dashed-arc backdrop, bio, GitHub, LinkedIn, Email, and `/cv` CTA)
  - `<HeroSection publicReposCount={number} />` (two-tone `<h1>`, animated counters `08` / `07` / `publicReposCount`, `#f46c38` orange & `#c5ff41` lime bento cards)
  - `<ProjectsSection projects={EnrichedProject[]} />` (filter tabs + Sawad horizontal cards + modal trigger)
  - `<ProjectModal project={EnrichedProject | null} onClose={() => void} />` (Escape key, backdrop click, full details, GitHub link)

- [ ] **Step 1: Write failing tests in `tests/projects-section.test.tsx`**

- Verify `HeroSection` renders `"SOFTWARE &"` + `"IOT DEVELOPER"`, bento cards, and displays passed `publicReposCount`.
- Verify `ProfileCard` renders `Jed Gabriel Malonzo`, `Antipolo City, Philippines`, LinkedIn link, GitHub link, `/cv` link, and image `/images/profile.jpg`.
- Verify `ProjectsSection` renders all 8 CV projects under `"All"`, filters down when clicking `"Full-Stack Web"` (3 projects) and `"IoT & Mobile"` (3 projects), opens `ProjectModal` on project card click, and closes on `Escape` key press.

- [ ] **Step 2: Run test to verify failure**

Run: `npx vitest run tests/projects-section.test.tsx`
Expected: FAIL because section components do not exist yet.

- [ ] **Step 3: Implement `ProfileCard.tsx`, `HeroSection.tsx`, `ProjectsSection.tsx`, and `ProjectModal.tsx`**

Match Sawad's exact visual proportions, `#ffffff` profile card with `#f46c38` backdrop + dashed arcs, `#f46c38` / `#c5ff41` bento cards, horizontal project rows with live star badge, and accessible modal.

- [ ] **Step 4: Run tests to verify pass**

Run: `npx vitest run tests/projects-section.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit Task 5**

```bash
git add src/components/sections/ProfileCard.tsx src/components/sections/HeroSection.tsx src/components/sections/ProjectsSection.tsx src/components/sections/ProjectModal.tsx tests/projects-section.test.tsx
git commit -m "feat: implement Sawad profile card, hero bento, filterable projects, and project modal"
```

---

### Task 6: Credentials, Tajmirul Tech Stack, Contact Form, Footer & Home Page Integration

**Files:**
- Create: `src/components/icons/TechIcons.tsx`
- Create: `src/components/sections/ExperienceSection.tsx`
- Create: `src/components/sections/TechStackSection.tsx`
- Create: `src/components/sections/ContactSection.tsx`
- Create: `src/components/layout/Footer.tsx`
- Create: `src/components/PortfolioShell.tsx`
- Create: `src/app/page.tsx`
- Test: `tests/home-sections.test.tsx`

**Interfaces:**
- Consumes: `EXPERIENCE`, `CERTIFICATIONS`, `SEMINARS`, `STACK_CATEGORIES`, `PROJECTS`, `PROFILE`, `getGithubPortfolioData`, `mergeGithubStats`, `Preloader`, `FloatingNav`, `CrosshairCursor`, `ProfileCard`, `HeroSection`, `ProjectsSection`
- Produces:
  - `<ExperienceSection />` (chronological experience + `Certifications (7)` / `Seminars (4)` tabs)
  - `<TechStackSection />` (Tajmirul 2-column category rows with colored SVG icons + crisp labels)
  - `<ContactSection />` (Sawad form wired to `POST /api/contact`, copy-email chip, inline validation & status banner)
  - `<Footer />`
  - `HomePage` (`src/app/page.tsx`) fetching live GitHub stats cleanly with fallback and rendering `<PortfolioShell />`

- [ ] **Step 1: Write failing tests in `tests/home-sections.test.tsx`**

- Verify `ExperienceSection` shows all 3 experience entries, renders 7 certifications on the `Certifications` tab, and switches to 4 seminars on clicking `Seminars`.
- Verify `TechStackSection` renders all 4 categories (`FRONTEND`, `MOBILE & IOT`, `BACKEND & DB`, `AI & TOOLS`) and key tech labels (`TypeScript`, `Flutter`, `ESP32`, `PostgreSQL`, `Google Gemini AI`).
- Verify `ContactSection` disables/validates empty fields client-side, submits valid JSON to `/api/contact` via `fetch`, displays success state on `200`, and displays server error message on `429`/`400`.

- [ ] **Step 2: Run test to verify failure**

Run: `npx vitest run tests/home-sections.test.tsx`
Expected: FAIL because components do not exist yet.

- [ ] **Step 3: Implement `TechIcons.tsx`, `ExperienceSection.tsx`, `TechStackSection.tsx`, `ContactSection.tsx`, `Footer.tsx`, `PortfolioShell.tsx`, and `src/app/page.tsx`**

Wire full-color inline SVGs for every tech stack tool, smooth staggered Framer Motion reveals (`viewport={{ once: true, amount: 0.15 }}`), Contact form submission, and server-side GitHub enrichment with `mergeGithubStats`.

- [ ] **Step 4: Run tests to verify pass**

Run: `npx vitest run tests/home-sections.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit Task 6**

```bash
git add src/components/icons/TechIcons.tsx src/components/sections/ExperienceSection.tsx src/components/sections/TechStackSection.tsx src/components/sections/ContactSection.tsx src/components/layout/Footer.tsx src/components/PortfolioShell.tsx src/app/page.tsx tests/home-sections.test.tsx
git commit -m "feat: add experience/credentials, Tajmirul tech stack, contact form, and main home page"
```

---

### Task 7: Printable `/cv` Route, Full Suite, Production Build & Live Browser Verification

**Files:**
- Create: `src/components/cv/PrintableResume.tsx`
- Create: `src/app/cv/page.tsx`
- Test: `tests/cv-page.test.tsx`

**Interfaces:**
- Consumes: `PROFILE`, `PROJECTS`, `EXPERIENCE`, `CERTIFICATIONS`, `SEMINARS`, `STACK_CATEGORIES`, `FloatingNav`, `CrosshairCursor`
- Produces:
  - `/cv` route with interactive Print / Save as PDF trigger (`window.print()`), back-to-portfolio navigation, and `@media print` A4/Letter formatting.

- [ ] **Step 1: Write failing test in `tests/cv-page.test.tsx`**

- Verify `/cv` renders `Jed Gabriel Malonzo`, `BS Information Technology`, all 8 projects, 7 certifications, and 4 seminars.
- Verify sensitive strings (`Kingsville`, `Block 4 Lot 8`, `0960`, `960 564 6344`) do NOT appear anywhere in rendered `/cv` output.
- Verify clicking the Print button invokes `window.print()`.

- [ ] **Step 2: Run test to verify failure**

Run: `npx vitest run tests/cv-page.test.tsx`
Expected: FAIL because `/cv` does not exist yet.

- [ ] **Step 3: Implement `PrintableResume.tsx` and `src/app/cv/page.tsx`**

Style an editorial dark-shell preview wrapping a crisp print-ready resume sheet (`print:bg-white print:text-black print:shadow-none`) with a `"Print / Save PDF"` button and `"Back to Portfolio"` link.

- [ ] **Step 4: Run full verification suite (`vitest`, `typecheck`, `lint`, `build`)**

Run: `npm test && npm run typecheck && npm run lint && npm run build`
Expected: All test files pass with 0 failures, 0 TS errors, 0 ESLint errors, and clean Next.js production build (`/` and `/cv` and `/api/contact` and `/api/github` built).

- [ ] **Step 5: Live server & browser visual verification**

Start the Next.js server (`npm run start`), probe `/api/github` and `/api/contact` validation, and inspect `http://localhost:3000` (desktop `1440×900` + mobile `375×812`) and `http://localhost:3000/cv` via the `browser` subagent to confirm zero runtime console errors, clean preloader/nav/crosshair/bento/stack/contact rendering, and responsive layout.

- [ ] **Step 6: Commit Task 7**

```bash
git add src/components/cv/PrintableResume.tsx src/app/cv/page.tsx tests/cv-page.test.tsx
git commit -m "feat: add print-ready CV route and verify full build"
```

---

## Plan Self-Review Notes
- Spec coverage checked across Sections 1–8: every moodboard component (`Preloader`, `FloatingNav`, `CrosshairCursor`, Sawad 2-column layout, Tajmirul stack), all 8 projects, 3 experience items, 7 certifications, 4 seminars, portrait asset, LinkedIn/GitHub/Email, `/cv` privacy-filtered route, and Option A `/api/contact` + `/api/github` endpoints map 1:1 to Tasks 1–7.
- Review Focus edge cases #1–#5 are explicitly covered by Tasks 3 and 4 test specs.
- Zero Gear code or routes exist anywhere in the plan.
