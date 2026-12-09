---
version: 1
slug: "src-components-landingpage-landingpage-tsx"
primary_target: "src/components/LandingPage/LandingPage.tsx"
related_targets: ["src/components/FlowScreen/FlowScreen.tsx","src/components/ReviewScreen/ReviewScreen.tsx","src/components/BriefScreen/BriefScreen.tsx"]
---

# Landing — Brief Builder

Scope: landing page (Persuade). The app screens (flow, review, brief, modal) inherit the same world in a contained Operate register.
Audience: business owners and freelancers/agencies about to start a website project. Job: understand in seconds that plain answers become a developer-ready brief, then start.
Action: start the brief — in working form: the first question (project name) lives in the first viewport and starts the flow with it filled.
Proof: the real generated PROJECT_BRIEF.md of the sample answers; the real 15 steps.
Constraints: no fabricated testimonials or numbers; not SaaS-template, not caricatured/childish, clear to a non-technical visitor, light on low-end phones.

## Direction contract

THESIS: The brief is an instruction booklet: 15 numbered steps, each answer a piece that clicks onto a website model. Refuses the split hero + mockup + feature-card row.
OWN-WORLD: Sky-blue instruction-page ground ruled by a white stud-dot grid; 2–3px ink keylines on everything; flat brick red (the new piece / primary action), build yellow, accent blue, plate gray, paper white. Isometric keyline bricks drawn in SVG; 1:1 call-out boxes with "1x"; dashed wordless arrows; giant step numerals in Anybody 900; body in Figtree. No gradients, no soft cards, no kickers.
STORY: Visitor sees a site being assembled from pieces, reads that every technical decision becomes a plain question, types the project name (the first piece clicks down), presses Passo 1. Lower: four step frames, the plain-words zoom call-out, the finished build = real PROJECT_BRIEF.md, final step.
FIRST VIEWPORT: Left column: step numeral "1" huge, headline, one line of copy, the working name field + red "Passo 1" button, secondary "ver exemplo montado". Right: isometric baseplate with bricks landing in sequence; the red piece hovers on a dashed arrow and drops when the field is focused/filled. Top-right corner: parts inventory call-out (15 peças). Thin booklet header with brand, section links, language.
FORM: brick build-instruction book, challenger (catalog games-toys-physics-play-brick-build-instructions), chosen over assigned index 5 by the user; seed:04da268b5ea6f1a4
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

Signature interaction: the first answer is the first piece — focusing/typing the project name drops the red brick along its arrow and it clicks flush onto the plate.
Motion grammar: pieces descend along their arrows with an ease-out drop and a 2px settle; prior assembly is ghosted (dashed, no fill) until its step is done; everything else is still. App screens: one step entrance, option selection clicks down (translateY 2px), no stagger.
