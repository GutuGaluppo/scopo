---
name: Brief Builder
description: A brick build-instruction book that walks non-technical people through a project brief, one placed piece at a time.
world: "games-toys-physics-play-brick-build-instructions"
colors:
  sky: "#9fd6f2"
  sky-pale: "#d7eef9"
  sky-deep: "#7cc3e8"
  paper: "#ffffff"
  ink: "#111418"
  ink-soft: "#1f3442"
  ink-muted: "#3d5768"
  red: "#e5392b"
  red-ink: "#c52a1e"
  red-pressed: "#a92216"
  yellow: "#ffcb1f"
  yellow-pale: "#fff1bf"
  blue: "#1e63d6"
  blue-ink: "#174fb0"
  plate: "#c9ced4"
typography:
  display:
    fontFamily: "Anybody, Arial Narrow, sans-serif"
    fontSize: "clamp(2.375rem, 3.9vw, 3.75rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 108"
  numeral:
    fontFamily: "Anybody, Arial Narrow, sans-serif"
    fontSize: "clamp(9rem, 17vw, 15.5rem)"
    fontWeight: 900
    lineHeight: 0.74
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Anybody, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 3.25rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 106"
  title:
    fontFamily: "Anybody, Arial Narrow, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 104"
  body:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.4
  code:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.8125rem"
    lineHeight: 1.7
rounded:
  s: "8px"
  m: "12px"
  l: "18px"
  pill: "999px"
spacing:
  stud: "24px"
  gutter: "clamp(1.25rem, 3.5vw, 3rem)"
  page-max: "86rem"
  content-max: "58rem"
  sidebar: "18rem"
components:
  button-primary:
    backgroundColor: "{colors.red-ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.m}"
    padding: "0 22px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.red-pressed}"
  button-ghost:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.m}"
    padding: "0 22px"
    height: "52px"
  button-ghost-hover:
    backgroundColor: "{colors.yellow-pale}"
  button-small:
    rounded: "{rounded.m}"
    padding: "0 14px"
    height: "40px"
  input-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.m}"
    padding: "12px 16px"
    height: "52px"
  option-tile:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.m}"
    padding: "14px 16px"
  option-tile-selected:
    backgroundColor: "{colors.yellow}"
  callout:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.m}"
    padding: "8px 10px 6px"
  spread:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.l}"
  plain-page:
    backgroundColor: "{colors.yellow}"
    rounded: "{rounded.l}"
  sidebar-item-active:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.s}"
    height: "40px"
---

# Design System: Brief Builder

## Overview

**Creative North Star: "The Build-Instruction Book"**

Every screen is a page of a brick instruction booklet. A sky-blue page, white call-out boxes, huge step numerals, and one isometric model that gets built piece by piece. Flat plastic faces, one ink keyline around everything, dashed accent-blue arrows that say where a piece goes. The brief a person is writing is the model; each answered step is a piece placed.

The system has two registers. Landing is the full booklet: stud-dotted sky, a large numeral, hero build, four-frame spread, a yellow page, a keyed result page. The app ("Operate") is the same material made restrained: paler sky ground with no stud dots, white panels with keylines, yellow for the current and chosen thing, and almost no illustration. Plain words lead, for non-technical users; jargon appears only as secondary detail.

Illustration is authored isometric SVG, never raster. Bricks are drawn only where a piece is placed or counted: scenes, call-outs that list what a step adds, the inventory, the progress strip. They are never decorative bullets or icons, which keeps the system from sliding into toy trade dress.

**Key Characteristics:**
- Ink keyline (2px, 3px for page-scale frames) on every drawn thing
- Flat faces: no gradients on surfaces, no soft shadows on cards
- Colour is plastic: red, blue, yellow, white, plate gray; sky is the page
- Wide, heavy Anybody for numerals and headings; Figtree for reading
- Motion is one idea: a piece drops, settles 2px, rests

## Colors

A saturated primary-plastic palette on a sky page, with near-black ink doing all the structural work.

### Primary
- **Hero Red** (#e5392b): the first piece, the stud fill in a chosen option mark, the text caret. Step 1 is red everywhere.
- **Pressed Red Ink** (#c52a1e): primary button fill (white text), hover goes to #a92216.

### Secondary
- **Guide Blue** (#1e63d6): dashed guide arrows, focus outline (3px, 3px offset), number badges, help-chip dot, hint icons.
- **Label Blue Ink** (#174fb0): small blue text such as card labels and document headings in the result page.
- **Piece Yellow** (#ffcb1f): selected and current states (chosen option, active sidebar item, tags), the "plain words" page, input focus halo (4px), text selection.
- **Pale Yellow** (#fff1bf): hover tint and the conditional-question pill.

### Neutral
- **Booklet Sky** (#9fd6f2): the page. **Pale Sky** (#d7eef9): the contained app ground, key bars, example wells. **Deep Sky** (#7cc3e8): reserved depth tone.
- **Paper** (#ffffff): every panel, call-out, input, and tile.
- **Ink** (#111418): text and every keyline. **Soft Ink** (#1f3442): body copy on colour. **Muted Ink** (#3d5768): hints and captions.
- **Plate Gray** (#c9ced4): the gray brick colour.
- Brick faces are drawn with three tones per colour (top, left, right) in Brick.tsx, e.g. red #e5392b / #c22a1e / #9e2017.

### Named Rules
**The Step One Red Rule.** The first step is red in every surface; later steps cycle blue, yellow, white. Colour tells pieces apart and carries no meaning beyond that.

**The Yellow Means Chosen Rule.** In the app, yellow marks what is current or selected. Hover is pale yellow or pale sky, never a new hue.

## Typography

**Display Font:** Anybody (variable, wdth 50-150, wght 100-900, self-hosted) with Arial Narrow
**Body Font:** Figtree (variable 300-900, self-hosted) with system sans
**Label/Mono Font:** system monospace, used only for the document preview lines

**Character:** Anybody is pushed wide (wdth 104-108) and heavy for a printed-booklet voice; Figtree stays friendly and plain for instructions.

### Hierarchy
- **Numeral** (900, clamp 9-15.5rem, 0.74): the step number on hero and final page; 4.5rem in the spread frames, 3.25rem on small screens.
- **Display** (800, clamp 2.375-3.75rem, 1, wdth 108): hero h1, max 15ch.
- **Headline** (800, clamp 2-3.25rem, 1.02, wdth 106): landing section headings.
- **Title** (800, 1.5rem, 1.15, wdth 104): app question headings, max 34ch; 1.25rem frame titles.
- **Body** (400, 1rem, 1.55): help text capped at 62ch; hero lead 1.0625-1.1875rem.
- **Label** (700, 0.8125-0.9375rem): buttons are 700 at 1rem; pills, call-out counts, form labels. Sentence case, no tracking.

### Named Rules
**The No Kicker Rule.** Headings are not preceded by small caps labels or eyebrows. The numeral and call-out do that job.

**The Plain Words Rule.** Copy names things the way a non-technical person would; the technical term, if needed, is secondary detail beneath.

## Layout

The stud grid rules alignment: a 24px module drawn as 2.5px dots at 55% white on the landing sky (`.stud-grid`). Pages are centred to 86rem with a fluid gutter (1.25-3rem); landing sections are separated by clamp(5-8.5rem). Hero is a two-column page (0.95fr copy, 1.05fr build) at full viewport height minus the 3.5rem sticky header, collapsing to one column at 56rem. The inventory sits top-left of the hero build because the hovering hero block occupies the top right.

The how-it-works spread is one bordered page cut into four frames (four, two, then one column below 68rem and 40rem). On phones each frame compacts to a row of numeral and scene. App screens use an 18rem white sidebar (hidden below 53.75rem, replaced by the mobile header) and a content column up to 58rem. The app ground is pale sky with no stud dots because the app is contained.

**The Booklet Grammar.** One model grows across the four frames, prior assembly is ghosted (dashed ink, 28% white fill), and each call-out lists exactly the pieces added in that frame.

## Elevation & Depth

Flat. Depth is drawn, not cast: isometric brick faces in three tones and the keyline. Cards, tiles, and panels have no shadow at rest. The only shadow-like treatments are a 4px yellow halo ring on focused inputs and the hero field, and one soft drop under the guide modal (`0 24px 60px -24px rgba(17,20,24,0.55)`) to lift it off the page; this is the single exception.

### Named Rules
**The Flat Faces Rule.** No gradients on surfaces. The only radial pattern is the stud dot field. No hard offset shadows.

## Shapes

Moulded plastic, softly rounded: 8px (small items, nav links, tags), 12px (buttons, inputs, tiles, call-outs), 18px (booklet pages and spreads), full pill for counts and chips, circles for stud sockets and number badges. Keylines are 2px, with 3px on page-scale frames and the hero field; dashed keylines mean "not placed yet" (ghost pieces, recommended options, empty progress slots, example wells).

## Components

### Buttons
- **Shape:** 12px radius, 2px ink keyline, 52px tall (40px small), 700 weight.
- **Primary:** red ink fill, white text. Hover darkens to #a92216 (pointer devices only).
- **Ghost:** white, hover pale yellow. **Quiet:** transparent, underlined 2px.
- **Press:** pushes down 2px in 120ms, seating onto the studs; none under reduced motion. Focus is a 3px blue outline, 3px offset.
- CSS load order: global.css is imported before App in src/main.tsx so component rules override the generic `.btn`.

### Option Tiles
White tile, 2px ink keyline, 12px radius, with a round stud-socket mark at left that fills red when selected. Selected tile turns yellow; the recommended tile is dashed until chosen. Scales are one bordered row with ink dividers. Press is 2px down; no stagger.

### Inputs / Fields
52px, white, 2px ink keyline, 12px radius, placeholder #5d7585. Focus replaces the outline with a 4px yellow halo. Free-form tags are yellow 8px chips that drop in 8px.

### Call-outs and Inventory
White box, 2px keyline, 12px radius, holding BrickIcons with a count in Anybody 800. Each call-out lists exactly the pieces its step adds. The inventory (12.75rem, top-left of the hero build) lists the full parts with a ruled summary below.

### Sidebar and Progress
White column with a 2px right keyline. Fifteen progress slots: dashed and empty until a step is answered, then filled with that step's plastic colour and dropped in. Active item: yellow with ink keyline.

### Booklet Pages
The spread (white, 3px keyline, 18px radius), the plain-words page (yellow fill, 3px keyline), and the result page, where blue numbered pins on the finished model key to sections of the sample document.

### Signature Interaction: The Hero Drop
Focusing or typing the project name drops the red hero block along its dashed accent-blue arrow onto its ghost seat. The seat and arrow then fade; the next-piece hint fades in.

### Motion Grammar
Pieces descend with an ease-out drop (cubic-bezier 0.2, 0.9, 0.3, 1) and a 2px settle; everything else is still. Pieces are drawn by default: only frames below the fold at load get `data-pending`, then drop on reveal. Reduced motion swaps drops for 200ms fades. In the app: one directional step entrance (`screen-in`, 0.75rem rise), options press down 2px, no stagger.

## Do's and Don'ts

### Do:
- **Do** give every drawn thing an ink keyline (2px; 3px at page scale).
- **Do** use bricks only where a piece is placed or counted: scenes, call-outs, inventory, progress.
- **Do** use yellow for current and chosen states and red-ink for the single primary action.
- **Do** write in plain words first; put jargon in secondary detail.
- **Do** keep step 1 red and draw ghosts as dashed ink with a 28% white fill.
- **Do** keep the app on pale sky with no stud dots; reserve stud dots for landing pages.

### Don't:
- **Don't** use bricks as decorative bullets or icons; that reads as toy trade dress.
- **Don't** use gradients, hard offset shadows, or soft card shadows.
- **Don't** add kickers or eyebrows above headings.
- **Don't** stagger or choreograph app motion; only pieces drop, and only once.
- **Don't** animate pieces that are above the fold on load to a hidden state; draw them by default.
