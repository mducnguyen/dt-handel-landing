# AGENTS.md

This repository builds and runs a professional local company website for **DT Handel**, based on the portfolio in `doc/catalog_dt_2025.pdf`.

## Project Objectives

1. Build a polished, production-style local website with a visual direction of:
   - enterprise-grade clarity
   - edgy, modern accents
   - Including Images and icons as appropriate
   - Sections for services, capabilities, proof points
   - Details text about everything that mention in the catalog
   - design should be responsive and has light theme
   - design cues derived from `doc/catalog_dt_2025.pdf`
2. Include company information from the catalog (services, capabilities, proof points, contact details)

3. Add a "Digital Assistant" chat feature that answers company questions.
4. Use OpenRouter for chat inference with:
   - API key from `.env`
   - model: `openai/gpt-oss-120b:free`

## Working Agreement

1. Plan first, then implement.
2. Keep architecture simple, maintainable, and local-first.
3. Avoid exposing secrets in frontend code.
4. Confirm PDF-derived content before locking final copy.
5. Validate locally before handoff.

## Deliverables

1. Local runnable website app.
2. Visual system aligned with catalog style.
3. Company content sections (services, capabilities, proof points, contact CTA).
4. Backend relay for OpenRouter requests.
5. Digital Assistant UI integrated into the website.
6. Documentation for setup and run.

## Constraints

1. Run locally on developer machine.
2. Use `.env` for sensitive config (`OPENROUTER_API_KEY`).
3. Use OpenRouter model `openai/gpt-oss-120b:free`.
4. Keep prompts and responses constrained to company domain context.

## Implementation Guardrails

1. Backend-only API key usage.
2. Graceful error handling and rate-limit-safe UX.
3. Defensive prompting to reduce hallucinations.
4. Keep design high-end but readable and performant.
5. Prioritize stable UX over flashy effects.
