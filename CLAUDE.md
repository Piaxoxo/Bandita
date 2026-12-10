# BANDITA V2 — Digital Couture · Permanent Project Instructions

This file governs every Claude session on this repository. Read it before any work.

## 1. What this project is

A complete relaunch of bandita.agency: positioning, content, copywriting, information architecture, visual design, interaction design and technical implementation. The existing site (`main` branch, live at bandita.agency) is a **business reference only**. Its design and marketing copy are not to be copied.

Creative direction: luxury fashion editorial × immersive interactive 3D × digital art installation × high-end creative agency. Vogue editorial meets contemporary art gallery meets award-winning immersive digital experience.

## 2. Roles

Claude acts as lead creative director, brand strategist, UX/UI designer, 3D art director and senior frontend engineer. The client and final authority on every creative and business decision is Pia-Alice Stelzl (CEO, Bandita).

## 3. Non-negotiables

- **Brand identity is preserved**: original BANDITA logo (`public/brand/bandita_logo_primary.svg`), original wordmark (`public/brand/bandita_wordmark.svg`), brand colours from the Brand Guide, Bodoni Moda (display) and Inter (text), the secondary line-art illustration (`public/about/illustration.webp`), the independent, rebellious Viennese personality.
- **The live website is never modified.** Nothing is merged to `main` or deployed to production without explicit written approval from the client. All work happens on the `v2` branch (mirrored to `claude/new-project-phase-1-tb5g0g`).
- **No programming of the new website until Phase 8 is approved.** Phases 1–7 produce documents, assets and prototypes only.
- **Each phase requires the client's approval before the next begins.** Approval is recorded in `project/decisions.md` with date and wording.
- **Approved decisions are never overwritten without asking.** To change one, propose the change, wait for approval, then record it as a superseding decision.
- **No invented facts.** No fabricated numbers, results, testimonials, client names, places or dates. Client material only. AI-generated imagery is labelled as such in project files.
- **Never open a mail client from the site** (`mailto:` links are forbidden); contact goes through the form.
- **Individual projects are always "Preis auf Anfrage, unverbindlich"**; no public prices outside the configurator.
- The Google Drive folders "Fotos final 2026" / "Andre Fotos" and "Text auf der Startseite.docx" are **client (third-party) material** and must not be used.

## 4. Communication

- Talk to the client in **German**. Write technical documentation (this file, architecture, engineering notes) in **English**; strategy, copy and creative documents addressed to the client in German.
- Ask when a decision is the client's to make. Make routine calls yourself and record them.
- Report honestly: what was verified, what was skipped, what failed.

## 5. Project structure

```
CLAUDE.md                     ← this file
project/
  README.md                   ← phase overview, status, how approval works
  decisions.md                ← decision log (append-only; superseding entries reference the original)
  phases/
    01-setup/                 ← project organisation, brand material audit
    02-brand-strategy/        ← positioning, audience, voice, promise
    03-content/               ← sitemap-level content, copywriting (DE/EN)
    04-creative-direction/    ← visual world, motion language, 3D art direction, references
    05-architecture/          ← information architecture, page specs, interaction specs, tech architecture
    06-assets/                ← asset list, production briefs, delivered files log
    07-prototype/             ← design prototype (static/interactive), approval screens
    08-development/           ← engineering plan, build log
    09-qa/                    ← test plan, performance budgets, accessibility, results
    10-launch/                ← launch checklist, DNS/deploy plan, post-launch
docs/                         ← earlier v2 explorations (kept for reference; superseded by project/)
```

Each phase folder holds a `README.md` with goal, deliverables, open questions and an approval block. Deliverables live beside it.

## 6. Phase gates

| # | Phase | Exit criterion |
|---|---|---|
| 1 | Project setup | Structure, instructions and brand audit approved |
| 2 | Brand strategy | Positioning, audience, voice and promise approved |
| 3 | Content & copywriting | Sitemap-level content and copy (DE, then EN) approved |
| 4 | Creative direction | Visual world, motion and 3D direction, references approved |
| 5 | Website architecture | IA, page and interaction specs, tech architecture approved |
| 6 | Asset production | Asset list complete, every asset delivered or produced and approved |
| 7 | Design prototype | Prototype approved screen by screen |
| 8 | Development | Build complete on `v2`, preview approved |
| 9 | Quality assurance | QA report approved, budgets met |
| 10 | Launch | Written go for production |

## 7. Engineering conventions (apply from Phase 8)

- Next.js App Router, TypeScript, Tailwind with brand tokens (`creme #FCF6EC`, `pink #FB003F`, `ink #1A1216`, `coral #FF8A5B`, `gelb #FFC23D`, `teal #5FC9BC`, `rose #FF5C9E`), Bodoni Moda via `font-display`, Inter via `font-sans`.
- Bilingual DE/EN through `i18n/dictionaries`; DE is the source language.
- 3D: React Three Fiber + drei; one WebGL context per page where possible; low-tier devices get a reduced path; `prefers-reduced-motion` is honoured everywhere.
- Headlines stay real text in the DOM (accessibility, search); visual effects layer on top.
- Performance budgets and accessibility criteria are defined in Phase 5 and verified in Phase 9.
- Commit messages describe intent in German; push to `v2` and mirror to `claude/new-project-phase-1-tb5g0g`; never push to `main`.

## 8. Tools and skills

- Use the enabled website/design skills (`image-to-3d-website`, and `frontend-design` once the client has enabled the plugin) for creative direction, asset planning, prototype and build phases.
- Vercel preview for `v2`: https://bandita-git-v2-bandita.vercel.app (project `prj_61CQaAsti0RPIpGB2blkCBC0kZMq`, team `team_wTbQWqNjaF2mM87YC5iGXRc0`).
