# DT Handel Website + Digital Assistant Implementation Plan

## Goal
Build a production-style **Next.js** website for DT Handel (local run), with a light theme and visual direction of **enterprise clarity + edgy modern accents**, using company content from `doc/catalog_dt_2025.pdf`, then add a domain-constrained AI "Digital Assistant" powered by OpenRouter (`openai/gpt-oss-120b:free`) via backend relay.

---

## Phase 1: Project Foundation ✅ COMPLETE
1. ✅ Initialize Next.js 15 app structure (App Router, TypeScript, ESLint) — lives in `frontend/`.
2. ✅ Baseline folders: `app/`, `components/`, `components/ui/`, `public/`, `assets/`, `planning/`.
3. ✅ `.env` with `OPENROUTER_API_KEY` at repo root.
4. ✅ `package.json` scripts: `dev`, `build`, `start`, `lint`.

## Phase 2: Catalog Content Extraction + Validation ✅ COMPLETE
1. ✅ Content extracted from `doc/catalog_dt_2025.pdf` and embedded directly in section components (no separate `lib/company-content.ts` was created — content lives inline in each component).
2. ✅ Covers: company intro, advantages, Microsoft partner info, Azure solutions, system migration, product i-papierlos, IT-Servicepaket pricing, team/staff, partner network, differentiators, contact details.

> **Note:** A central `lib/company-content.ts` content lock file was NOT created. Content is distributed across components. If copy review is needed, read components directly.

## Phase 3: Visual System (Design Language from Catalog) ✅ COMPLETE
1. ✅ OKLCH-based color tokens in `frontend/app/globals.css`: `--bg`, `--fg`, `--accent` (blue ~245°), `--accent-2` (green ~145°), `--warn`, `--danger`, `--panel`.
2. ✅ Three-font system: Space Grotesk (`--font-display`), Inter Tight (`--font-body`), JetBrains Mono (`--font-mono`).
3. ✅ Responsive `.container`, section rhythm (`.section-pad`, `.section-head`), card/button/chip primitives.
4. ✅ UI utilities: `.reveal` scroll animation, `.marquee` infinite scroll, `.btn`, `.card`, `.icon-tile`.

## Phase 4: Website Sections (Production Layout) ✅ COMPLETE
All sections assembled in `frontend/app/page.tsx` in order:

| Component | File | Content |
|---|---|---|
| Nav | `components/Nav.tsx` | Sticky nav with logo, links, CTA |
| Hero | `components/Hero.tsx` | Value proposition, stats, terminal panel |
| Marquee | `components/Marquee.tsx` | Infinite scrolling keyword band |
| Intro | `components/Intro.tsx` | Company introduction |
| Advantages | `components/Advantages.tsx` | Key differentiators (4-column grid) |
| Partner | `components/Partner.tsx` | Microsoft partner badges + certifications |
| Azure | `components/Azure.tsx` | Azure solution cards |
| Migration | `components/Migration.tsx` | System migration flow steps + diagram |
| Product | `components/Product.tsx` | i-papierlos software features |
| Pricing | `components/Pricing.tsx` | IT-Servicepaket pricing card |
| Team | `components/Team.tsx` | 4 staff members with photos |
| Network | `components/Network.tsx` | Partner network section |
| WhyUs | `components/WhyUs.tsx` | Proof points grid |
| Contact | `components/Contact.tsx` | CTA with contact meta cards |
| Footer | `components/Footer.tsx` | Footer bar |

UI primitives: `components/ui/Counter.tsx`, `components/ui/Icon.tsx`, `components/ui/Reveal.tsx`.

Team photos in `frontend/public/`: `DavidDuong.png`, `NguyenAnhMinh.png`, `QuynhTrangLe.png`, `TamLe.png`, `Logo-DT.png`.

## Phase 5: Digital Assistant (OpenRouter via Backend Relay) ⏳ NOT STARTED
1. ⬜ Create `frontend/app/api/chat/route.ts` — server-side POST handler calling OpenRouter.
   - Read `OPENROUTER_API_KEY` from `process.env` (server only).
   - Model: `openai/gpt-oss-120b:free`.
   - System prompt constrained to DT Handel domain context.
   - Graceful fallback when question is outside scope.
2. ⬜ Build `components/Assistant.tsx` chat UI:
   - Floating button or embedded widget.
   - Conversation window (message list, scroll).
   - Text input + send button.
   - Loading and error states.
3. ⬜ Wire assistant into `app/page.tsx` (or layout).
4. ⬜ Defensive handling: empty input, API timeout, rate-limit-friendly UX.

## Phase 6: Quality, Safety, and Validation ⏳ PENDING (Phase 5 prerequisite)
1. ⬜ Page renders correctly end-to-end.
2. ⬜ Responsive checks (mobile/tablet/desktop).
3. ⬜ Chat endpoint + UI flow verified.
4. ⬜ Confirm `OPENROUTER_API_KEY` is never sent to the client bundle.
5. ⬜ No sensitive values in logs.
6. ⬜ Run `npm run lint` and `npm run build` — fix any blocking errors.

## Phase 7: Documentation + Handoff ⏳ NOT STARTED
1. ⬜ Write `README.md` at repo root with:
   - Setup steps.
   - `.env` requirements (`OPENROUTER_API_KEY`).
   - Local run: `cd frontend && npm run dev`.
   - Assistant behavior and scope limits.
2. ⬜ Note known limitations (model rate limits, offline PDF content, no persistence).

---

## Execution Order
1. ✅ Foundation
2. ✅ Content extraction
3. ✅ Visual system
4. ✅ Website sections
5. ⏳ Digital Assistant integration ← **next**
6. ⏳ Validation
7. ⏳ Documentation

## Acceptance Criteria
1. ✅ Next.js site runs locally and is production-style in look and structure.
2. ✅ Design reflects PDF cues — modern, light, responsive.
3. ✅ Company information from the catalog is present in clear sections.
4. ⬜ Digital Assistant works end-to-end through backend OpenRouter relay.
5. ⬜ Model used is exactly `openai/gpt-oss-120b:free`.
6. ⬜ API key remains server-only via `.env`.
