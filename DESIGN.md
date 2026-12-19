# DESIGN.md - Nawfal Irfan Ramadhan Portfolio (Strict Monochrome Kinetic v6.0)

## 1. Aesthetic Direction & Core Posture
- **Archetype**: Strict Monochrome Kinetic Studio (Architectural Hairline Grid + Scroll-Driven Exhibition Storytelling)
- **Visual Rules**:
  - Zero classical serif typography (`Instrument Serif` removed globally).
  - Zero rainbow gradients, zero neon blurs, zero decorative emojis, zero star/sparkles icons.
  - Elevation expressed strictly through stepped luminance surfaces + `1px` structural hairlines.
  - Light & Dark themes both first-class; Dark uses true obsidian `#050505` canvas with `#0D0D0D` cards, Light uses gallery chalk `#FAFAFA` canvas with `#FFFFFF` cards.
  - Only one restrained semantic dot (`emerald`) allowed exclusively for real live availability/connection status.

## 2. Typography Architecture (`next/font/google`)
- **Display (`--font-display`)**: `Space Grotesk` (weights `400`, `500`, `600`, `700`)
  - Hero Display: `clamp(2.85rem, 7.6vw, 6.75rem)`, `line-height: 0.92`, `letter-spacing: -0.045em`, `font-weight: 700`
  - Section H2: `clamp(2rem, 4.2vw, 3.5rem)`, `line-height: 0.98`, `letter-spacing: -0.035em`, `font-weight: 600`
  - Card/Item H3: `1.25rem - 1.875rem`, `line-height: 1.1`, `letter-spacing: -0.025em`, `font-weight: 600`
- **UI & Body (`--font-sans`)**: `Plus Jakarta Sans` (weights `400`, `500`, `600`, `700`)
  - Body Copy: `0.9375rem - 1.0625rem` (`15px - 17px`), `line-height: 1.65`, optimal measure `58-70ch`
- **Technical Mono (`--font-mono`)**: `JetBrains Mono` (weights `400`, `500`, `600`)
  - Indices, telemetry, coordinates, stack tags, dates, counters: `0.6875rem - 0.75rem` (`11px - 12px`), `font-variant-numeric: tabular-nums`, `letter-spacing: 0.08em - 0.14em` for uppercase eyebrows.

## 3. Color & Surface Tokens (`:root` / `.dark`)
```css
:root {
  --background: 0 0% 98%;          /* #FAFAFA Canvas */
  --foreground: 0 0% 3.5%;         /* #090909 Primary Ink */
  --card: 0 0% 100%;               /* #FFFFFF Elevated Surface */
  --card-foreground: 0 0% 3.5%;
  --popover: 0 0% 100%;
  --popover-foreground: 0 0% 3.5%;
  --primary: 0 0% 4%;              /* #0A0A0A High-Contrast Action */
  --primary-foreground: 0 0% 98%;
  --secondary: 0 0% 94%;           /* #F0F0F0 Subtle Fill */
  --secondary-foreground: 0 0% 9%;
  --muted: 0 0% 94%;
  --muted-foreground: 0 0% 34%;    /* #575757 (>= 7:1 AA/AAA on #FAFAFA) */
  --accent: 0 0% 92%;
  --accent-foreground: 0 0% 5%;
  --border: 0 0% 87%;              /* #DEDEDE Hairline */
  --input: 0 0% 82%;
  --ring: 0 0% 8%;
  --radius: 0.5rem;
}

.dark {
  --background: 0 0% 2%;           /* #050505 Deep Obsidian */
  --foreground: 0 0% 96%;          /* #F5F5F5 Primary Ink */
  --card: 0 0% 5.5%;               /* #0E0E0E Surface */
  --card-foreground: 0 0% 96%;
  --popover: 0 0% 5.5%;
  --popover-foreground: 0 0% 96%;
  --primary: 0 0% 96%;
  --primary-foreground: 0 0% 3%;
  --secondary: 0 0% 10.5%;         /* #1B1B1B Elevated Control */
  --secondary-foreground: 0 0% 96%;
  --muted: 0 0% 10.5%;
  --muted-foreground: 0 0% 64%;    /* #A3A3A3 (>= 7.5:1 AA/AAA on #050505) */
  --accent: 0 0% 13%;
  --accent-foreground: 0 0% 98%;
  --border: 0 0% 14.5%;            /* #252525 Hairline */
  --input: 0 0% 18%;
  --ring: 0 0% 88%;
}
```

## 4. Kinetic Scroll & Motion Grammar
- **Motion Curves**:
  - `--ease-out-expo: cubic-bezier(0.22, 1, 0.36, 1)` (entrances, masked headline reveals)
  - `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (snappy UI interactions under 240ms)
  - `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` (curtain/clip transitions)
- **Scroll Primitives (`components/motion/kinetic-scroll.tsx`)**:
  1. **ScrollProgressRail**: Native CSS `animation-timeline: scroll()` hairline bar at top edge with passive scroll listener fallback.
  2. **KineticLineReveal**: Masked vertical line reveal (`overflow-hidden`, `yPercent: 108 -> 0`) on hero mount or scroll enter.
  3. **ScrollScrubStatement**: GSAP ScrollTrigger word-by-word opacity scrub (`0.16 -> 1`, `scrub: 0.6`) as user scrolls through manifesto copy.
  4. **ScrollParallaxPlate**: Scroll-scrubbed media depth (`scale: 1.08 -> 1`, `yPercent: -4 -> 4`) + curtain reveal inside clipped frame.
  5. **StickyStackShowcase**: Desktop `position: sticky` exhibition card deck where underlying cards subtly scale down (`1 -> 0.94`) and soften as the next card glides over them.
  6. **VelocityMarquee**: Scroll-velocity-reactive horizontal kinetic ticker with accessible Pause/Play toggle (WCAG 2.2.2).
  7. **ScrollBatchReveal**: `ScrollTrigger.batch()` staggered GPU-composited reveal for grids, lists, and archive cards.
  8. **HorizontalScrollGallery**: GSAP ScrollTrigger pinned horizontal scroll rail (`ease: "none"`, `pin: true`, `scrub: 0.8`) on `/photography` desktop, falling back cleanly to responsive grid on mobile & reduced motion.
- **Tactile & Accessibility Guardrails**:
  - Press feedback `transform: scale(0.97)` on interactive buttons (`<= 160ms`).
  - Zero animation on keyboard-triggered Command Palette open/close.
  - Hover transforms strictly gated behind `@media (hover: hover) and (pointer: fine)`.
  - Full `prefers-reduced-motion` compliance: removes spatial movement while keeping final visible states intact.

## 5. Protected Boundaries
- `components/intro/intro-page.tsx` remains untouched per user instruction.
- Git rollback points preserved at `backup/pre-awwwards-redesign` (`v5.3.2-pre-redesign`) and `backup/pre-kinetic-rebuild` (`v5.4.0-pre-kinetic-rebuild`).
