# DT Handel Website + Digital Assistant Implementation Plan

## Goal
Build a production-style **Next.js** website for DT Handel (local run), with a light theme and visual direction of **enterprise clarity + edgy modern accents**, using company content from `doc/catalog_dt_2025.pdf`, then add a domain-constrained AI "Digital Assistant" powered by OpenRouter (`openai/gpt-oss-120b:free`) via backend relay.

## Phase 1: Project Foundation
1. Initialize Next.js app structure (App Router, TypeScript, ESLint).
2. Add baseline folders for:
   - `app/` pages and layout
   - `components/` UI sections
   - `lib/` content + assistant logic
   - `public/` images/icons
   - `planning/` and `docs/` project notes
3. Configure environment variable contract:
   - `OPENROUTER_API_KEY` in `.env`
4. Define run/build scripts and verify local startup.

## Phase 2: Catalog Content Extraction + Validation
1. Extract and structure content from `doc/catalog_dt_2025.pdf`:
   - company introduction (explicitly from pages 2 and 3)
   - company advantages (explicitly from pages 2 and 3)
   - Microsoft partner information
   - Microsoft Azure solutions offered by DT Handel
   - experience in system migration and IT services
   - product information: **Software-Papierlose Lösung - i-papierlos**
   - IT-Servicepaket details
   - staff member / team information
   - services
   - capabilities
   - proof points / differentiators
   - contact details / CTA information
2. Normalize into a single structured source (e.g. `lib/company-content.ts` or JSON).
3. Create a "content lock" checkpoint so copy is reviewable before final polish.
4. Mark uncertain PDF-derived details explicitly for your confirmation.

## Phase 3: Visual System (Design Language from Catalog)
1. Derive color, typography, spacing, and icon style cues from the PDF.
2. Implement a reusable light-theme design system:
   - color tokens (neutral enterprise base + edgy accent)
   - heading/body text scale
   - layout grid and section rhythm
   - button/input/card styles
3. Enforce responsive behavior across mobile/tablet/desktop.
4. Keep UI readable/performance-safe (no heavy decorative effects).

## Phase 4: Website Sections (Production Layout)
1. Build core page sections:
   - Hero / value proposition
   - Company Introduction
   - Company Advantages
   - Microsoft Partner section
   - Microsoft Azure Solutions section
   - System Migration & IT Services Experience section
   - Product section: Software-Papierlose Lösung - i-papierlos
   - IT-Servicepaket section
   - Team / Staff section
   - Services
   - Capabilities
   - Proof points
   - Contact CTA
2. Integrate appropriate images/icons and structured data visuals.
3. Ensure all section copy is backed by PDF-derived source content.
4. Add navigation and clean section linking for scanning and action.

## Phase 5: Digital Assistant (OpenRouter via Backend Relay)
1. Implement secure backend endpoint (Next.js route handler):
   - Server-side call to OpenRouter
   - Use model: `openai/gpt-oss-120b:free`
   - Read `OPENROUTER_API_KEY` only on server
2. Add domain-constrained prompting:
   - Assistant can answer based on DT Handel content only
   - Graceful fallback when answer is not in provided context
3. Build chat UI component:
   - conversation window
   - input + send flow
   - loading/error states
4. Add defensive error handling:
   - API failures/timeouts
   - empty input
   - friendly retry UX

## Phase 6: Quality, Safety, and Validation
1. Functional validation:
   - page renders correctly
   - responsive checks
   - chat endpoint and UI flow work
2. Security validation:
   - API key not exposed client-side
   - no sensitive logs
3. UX validation:
   - readable typography
   - accessible contrast/focus states
   - smooth interaction states
4. Run lint/build and fix blocking issues.

## Phase 7: Documentation + Handoff
1. Write `README.md` with:
   - setup
   - `.env` requirements
   - local run commands
   - assistant behavior/limits
2. Provide a concise implementation summary and known limitations.

## Execution Order
1. Foundation
2. Content extraction + confirmation checkpoint
3. Visual system
4. Website sections
5. Digital Assistant integration
6. Validation
7. Documentation

## Acceptance Criteria
1. Next.js site runs locally and is production-style in look and structure.
2. Design reflects PDF cues while remaining modern, light, and responsive.
3. Company information from the catalog is present in clear sections.
4. Digital Assistant works end-to-end through backend OpenRouter relay.
5. Model used is exactly `openai/gpt-oss-120b:free`.
6. API key remains server-only via `.env`.
