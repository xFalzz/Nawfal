# Design Direction: nawfal.site (Editorial Monograph v6)

Reading this as: Studio-grade editorial engineering portfolio and monochrome UI lab for hiring engineers, hackathon judges, and technical founders, in an Editorial Contrast Monochrome Gallery language, dial ENERGY 3 / RHYTHM 3 / MOTION 2.

Dial: ENERGY 3 / RHYTHM 3 / MOTION 2

## Identity & Character
- **Product:** Personal software engineering portfolio of Nawfal Irfan Ramadhan (`https://nawfal.site/`), Case Study Monograph (`/projects/[slug]`), and Nawfal UI Kit (`nawfal-ui`).
- **Visual Language:** Museum-grade monochrome gallery canvas paired with monumental serif display headlines and technical monospace indexing. All UI chrome stays monochrome so project photography and screenshots (`Kelir`, `Verdara`) carry the page's chromatic focus.
- **Identity Motif:** Architectural `1px` structural hairline grids, monumental `Instrument Serif` display typography paired with `Geist Mono` index numbers (`01`, `02`, `03`) strictly for ordered works.

## Palette (WCAG AA+ Verified)
- **Light Gallery Canvas (Auto System / Light):**
  - Canvas (`--background`): `#F7F7F5`
  - Elevated Surface (`--card` / `--popover`): `#FFFFFF`
  - Muted Surface (`--muted` / `--secondary`): `#ECECE8`
  - Primary Ink (`--foreground`): `#0A0A0A` (18.6:1 on `#F7F7F5`)
  - Muted Ink (`--muted-foreground`): `#4B4B52` (7.9:1 on `#F7F7F5`, 7.1:1 on `#ECECE8`)
  - Primary Control (`--primary` / `--primary-foreground`): `#0A0A0A` / `#FAFAFA` (19.1:1)
  - Hairline Border (`--border`): `#DFDFDA`
- **Dark Obsidian Studio (Auto System / Dark):**
  - Canvas (`--background`): `#080808`
  - Elevated Surface (`--card` / `--popover`): `#111111`
  - Muted Surface (`--muted` / `--secondary`): `#1C1C1C`
  - Primary Ink (`--foreground`): `#F5F5F5` (18.6:1 on `#080808`)
  - Muted Ink (`--muted-foreground`): `#A1A1AA` (7.9:1 on `#080808`, 6.5:1 on `#1C1C1C`)
  - Primary Control (`--primary` / `--primary-foreground`): `#F5F5F5` / `#080808` (18.6:1)
  - Hairline Border (`--border`): `#242424`
- **Functional Accent (Real State Only):**
  - Live / Availability indicator: `#16A34A` (static dot, never pulsing)
  - Destructive / Error state: `#DC2626`

## Typography
- **Display (`Instrument Serif`, 400 regular & italic):** Monumental editorial headlines (`clamp(2.85rem, 7.5vw, 6.75rem)`, leading `0.95`, tracking `-0.02em`) giving unmistakable gallery authority.
- **UI & Prose (`Geist Sans`):** Crisp neo-grotesque body copy, navigation, and controls.
- **Technical Index (`Geist Mono`):** Reserved strictly for ordered project indices (`01`, `02`), years, live WIB clock (`tabular-nums`), CLI commands, and code blocks.

## Dials & Motion Choreography
- **ENERGY 3 (Bold):** Monumental scale contrast between display serif headlines and compact monospace metadata rails; full-width alternating exhibition plates for flagship works.
- **RHYTHM 3 (Asymmetric, Mixed Compositions):** Monumental typographic hero -> alternating 60/40 & 40/60 flagship exhibition plates -> interactive works index table -> live Nawfal UI craft strip -> sticky-left/scrolling-right credentials & stack -> architectural footer.
- **MOTION 2 (Choreographed & Purposeful):** Single masked hero text reveal on load, scroll-linked subtle scale reveal on flagship plates, smooth hover/focus preview transitions on desktop index rows, and instant opt-out under `prefers-reduced-motion: reduce`.
