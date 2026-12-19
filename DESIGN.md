# Design Direction: nawfal.site

Reading this as: Personal engineering portfolio and monochrome UI component hub for hiring engineers, hackathon judges, and web developers, in an editorial monochrome workbench style, dial ENERGY 2 / RHYTHM 2 / MOTION 1.

Dial: ENERGY 2 / RHYTHM 2 / MOTION 1

## Identity & Character
- **Product:** Personal software engineering portfolio of Nawfal Irfan Ramadhan (`https://nawfal.site/`) and the Nawfal UI Kit component library (`nawfal-ui`).
- **Visual Language:** Editorial monochrome engineering workbench. High-contrast ink on paper in light mode; carbon and zinc surfaces with hairline borders in dark mode.
- **Identity Motif:** Thin `1px` structural hairlines dividing sections and metadata rails, paired with restrained monospace labels strictly for technical metadata (versions, CLI commands, keyboard shortcuts, and code).

## Palette (WCAG AA+ Verified)
- **Light Mode:**
  - Canvas (`--background`): `#FFFFFF`
  - Surface (`--muted` / `--secondary`): `#F4F4F5`
  - Primary Ink (`--foreground`): `#09090B` (19.9:1 on `#FFFFFF`)
  - Muted Ink (`--muted-foreground`): `#52525B` (7.56:1 on `#FFFFFF`, 6.88:1 on `#F4F4F5`)
  - Primary Control (`--primary` / `--primary-foreground`): `#111111` / `#FAFAFA` (18.9:1)
  - Hairline Border (`--border`): `#E4E4E7`
- **Dark Mode:**
  - Canvas (`--background`): `#0A0A0A`
  - Surface (`--card` / `--muted`): `#141414` / `#262626`
  - Primary Ink (`--foreground`): `#F5F5F5` (18.1:1 on `#0A0A0A`)
  - Muted Ink (`--muted-foreground`): `#A1A1AA` (7.71:1 on `#0A0A0A`, 5.90:1 on `#262626`)
  - Primary Control (`--primary` / `--primary-foreground`): `#F5F5F5` / `#0A0A0A` (18.9:1)
  - Hairline Border (`--border`): `#27272A`
- **Functional Accent (State Only):**
  - Live/Online status dot: `#16A34A` (static, never pulsing)
  - Destructive/Error state: `#DC2626`

## Typography
- **UI & Display (`Geist Sans`):** Chosen for crisp geometric clarity at both large portfolio headings and dense documentation copy.
- **Technical Metadata (`Geist Mono`):** Reserved strictly for CLI commands, version tags, URLs, and keyboard shortcuts. Never used for decorative hero headlines.

## Dials & Motion Rules
- **ENERGY 2 (Balanced):** Clear single focal point per viewport, crisp ink buttons, zero neon glows or gradient walls.
- **RHYTHM 2 (Consistent with breaks):** Structured hairline grid with deliberate full-width dividers and asymmetric split sections (bio + experience, featured list + accordion).
- **MOTION 1 (Purposeful transitions):** Hover, focus, accordion, and dialog transitions only (`150-220ms`). Zero perpetual `animate-ping` or `animate-pulse` loops. All non-essential motion disabled under `prefers-reduced-motion: reduce`.
