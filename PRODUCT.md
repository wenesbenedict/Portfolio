# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Technical recruiters and engineering hiring managers evaluating Wenes Benedict AC for AI/ML, Computer Vision, and Full-Stack Software Engineering internships or roles.
- **Secondary:** Engineering peers, hackathon teammates, and open-source/project collaborators reviewing technical depth and system architecture.

## Product Purpose

Present Wenes Benedict AC's engineering background, shipped and prototype software systems, applied technical skills, and verified credentials in a clear, credible, interactive web portfolio that turns passive reading into direct technical inspection.

## Positioning

Instead of static resume bullet points or generic skill bars, the portfolio provides **interactive engineering proof**: live system pipeline explorers (`VisionGuard AI`), real multi-screen application walkthroughs (`Task-Tracker`), dual-stage ML-to-optimization toggles (`PolarGrid AI`), and a verifiable technology-to-project provenance graph (`Skills in Practice`).

## Operating Context

- Evaluated on desktop and mobile browsers by time-constrained recruiters and engineers.
- Visitors inspect project summaries, open the 3-tab `ProjectDossierModal` (`Overview & Problem`, `Architecture`, `Features & Stack`), trace technologies to builds, and reach out through the contact form, direct email, GitHub, or LinkedIn.

## Capabilities and Constraints

- **Stack:** React 19, TypeScript, Vite 6, Tailwind CSS v4, GSAP 3.12 (`ScrollTrigger`), Lucide icons.
- **Honest Framing:** All project statuses (`Paused — MVP Architecture`, `Completed — Internship`, `Prototype`, `SIH Project`, `Ongoing Experiments`), metrics, and contact-delivery status must remain strictly truthful—no fabricated metrics, testimonials, or claims that an unconfigured email provider delivered a message.
- **Zero Unnecessary Dependencies:** Preserve the lean React + Vite + GSAP architecture.

## Brand Commitments

- **Name & Identity:** `Wenes Benedict AC` (`B.Tech Computer Science Engineering (AI & ML)`, India).
- **Voice:** Direct, technical, grounded, and free of hype or artificial terminal/cyberpunk tropes.

## Evidence on Hand

- **Projects (`src/data/projects.ts`):** `VisionGuard AI`, `Task-Tracker` (with 4 real screenshots hosted on GitHub), `PolarGrid AI`, `AgriCell AI`, `Student Wellbeing & Performance Tracker`, and `IoT & Embedded Systems`.
- **Skills (`src/data/skills.ts`):** 6 engineering domains and 24 technologies mapped to specific `projectIds`.
- **Journey & Certifications (`src/data/journey.ts`, `src/data/certifications.ts`):** B.Tech CSE (AI & ML), internship experience, Smart India Hackathon (`AgriCell AI`), and 2026 certifications (`HTML Essentials`, `CSS Essentials`, `Cloud Digital Leader`).
- **Pending Assets (not yet in `public/`):** `public/portrait.jpg` (currently falls back cleanly to an architectural `WB` plate) and resume PDF. Future work must not fabricate these assets.

## Product Principles

1. **Proof Over Claims:** Every skill and principle links directly to real project architecture or screenshots.
2. **Immediate Readability:** Content is immediately visible and scannable without loading screens or scroll-hijacking.
3. **Honesty by Default:** Paused, prototype, and contact-delivery configuration states are labeled transparently.
4. **Restraint in Motion:** Animation clarifies state changes and hierarchy while respecting `prefers-reduced-motion`.

## Accessibility & Inclusion

- Maintain `prefers-reduced-motion` support across all GSAP timelines and CSS transitions.
- Preserve keyboard navigation (`Escape`, arrow-key tab switching, focus restoration in `ProjectDossierModal`) and high-contrast legibility.
