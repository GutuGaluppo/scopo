# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences with equal weight:

- **Business owners** who want a website and do not speak the technical vocabulary. They fill in the brief themselves and hand the result to whoever will build the site.
- **Freelancers and agencies** who send the link to a client before a project, so the client describes the site in their own words and the professional receives a structured brief.

Both meet the product in the same moment: before a website project starts, when "what do you want?" has to become something a developer can act on.

## Product Purpose

Brief Builder turns plain-language answers into a technical website brief (`PROJECT_BRIEF.md`) plus a recommended architecture. Success is a brief a developer can start from on day one, produced by someone who never had to learn what a CMS, SEO or hosting is.

## Positioning

Every technical decision is translated into a question the person already knows how to answer. The mechanism is translation: plain words in, developer-ready spec out. The flow adapts (some answers open follow-up questions, irrelevant sections drop out) and every step has a plain-words explanation with everyday examples.

## Operating Context

- 15 question steps plus a final review (blueprint grouped by topic, editable), then the generated Markdown, copied or downloaded.
- About 12 minutes to complete. No sign-up. Progress saved in the browser (`localStorage`); answers are never sent to a server.
- Portuguese and English, switchable on every screen.
- A filled example (Clínica Aurora) lets visitors see the full result without answering.

## Capabilities and Constraints

- React + Vite, plain CSS per component with global tokens. Client-only; no backend.
- Vercel Web Analytics is installed.
- Question types: text, long text, tags, cards (single/multi, with max), scale; "Not sure — recommend for me" option on technical questions.
- Recommended architecture is derived from the answers (frontend, CMS, database, hosting, auth, analytics).

## Brand Commitments

- Name: **Brief Builder** (the repository folder "Scopo" is not the brand).
- Voice: plain, direct, reassuring; no jargon without an explanation.
- No visual identity is binding; the look can be fully reinvented.

## Evidence on Hand

- Real generated output from the sample answers (`src/data/sample.ts`) — usable as a genuine demonstration.
- Screenshots in `docs/screenshots/` (of the previous look).
- No testimonials, customers, usage numbers or press exist. Do not fabricate them.

## Product Principles

1. Translate, never lecture: the person answers in their words; the product carries the technical weight.
2. Show the result early: the brief is the proof, so let people see it before they commit.
3. Never trap anyone: "not sure" is always a valid answer and every answer stays editable.
4. Private by default: nothing leaves the device.

## Accessibility & Inclusion

The audience is explicitly non-technical. Labels and help must stay readable and plain. Keyboard operation, visible focus and reduced-motion support are part of the brief the product itself recommends (WCAG 2.2 AA), so the product should meet them too.
