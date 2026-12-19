"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Code2, Terminal } from "lucide-react";

import {
  KineticLineReveal,
  ScrollParallaxPlate,
  ScrollScrubStatement,
  StickyDeckCard,
  Tilt3DSurface,
} from "@/components/motion/kinetic-scroll";

export function HomeScrollShowcase() {
  return (
    <div className="flex w-full flex-col bg-background text-foreground">
      {/* Approach: Scroll-Scrubbed Text Animation */}
      <section className="pad-x border-t border-border py-20 md:py-28 lg:py-36">
        <div className="mx-auto max-w-4xl">
          <ScrollScrubStatement
            eyebrow="Approach"
            text="I design and engineer end-to-end digital products where crisp architecture, spatial 3D depth, and tactile motion reinforce real utility."
          />
        </div>
      </section>

      {/* Featured Systems: Sticky-Stacking Scroll Animation Cards */}
      <section
        id="featured-systems"
        className="pad-x flex flex-col gap-10 border-t border-border py-16 md:gap-14 md:py-24"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              Selected Works
            </p>
            <KineticLineReveal>
              <h2 className="mt-2 font-sans text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                Featured Systems
              </h2>
            </KineticLineReveal>
          </div>
          <Link
            href="/projects"
            className="kinetic-press inline-flex min-h-[42px] items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            <span>View all 13 projects</span>
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div className="flex flex-col gap-10 lg:gap-14">
          {/* Card 01: KELIR */}
          <StickyDeckCard index={0} total={3}>
            <Tilt3DSurface>
              <article className="grid grid-cols-1 gap-8 rounded-2xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
                <Link
                  href="/projects/kelir"
                  className="group block lg:col-span-7"
                  aria-label="Read Kelir Case Study"
                >
                  <ScrollParallaxPlate className="aspect-[16/10] w-full rounded-xl border border-border bg-muted">
                    <Image
                      src="/images/projects/kelir.png"
                      alt="Kelir 3D spatial Pendopo diorama showcasing five Indonesian cultural heritage artifacts"
                      fill
                      sizes="(max-width: 1024px) 100vw, 54vw"
                      className="object-cover object-top"
                    />
                  </ScrollParallaxPlate>
                </Link>

                <div className="flex flex-col gap-5 lg:col-span-5">
                  <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
                    <span>01 · Competition Project</span>
                    <span>2026</span>
                  </div>

                  <div>
                    <h3 className="font-sans text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                      Kelir{" "}
                      <span className="text-lg font-normal text-muted-foreground">
                        ꦏꦼꦭꦶꦂ
                      </span>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      Procedural 3D WebGL exhibition mapping five Indonesian heritage artifacts into spatial rooms with CAD anatomy inspection, MediaPipe hand gestures, and Pamomong AI.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {[
                      "Svelte 5",
                      "Three.js WebGL",
                      "MediaPipe",
                      "Gemini + BM25",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <Link
                      href="/projects/kelir"
                      className="kinetic-press inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground hover:opacity-90"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href="https://kelir-phi.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kinetic-press inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-border bg-background px-4 py-2 text-xs font-medium text-foreground hover:bg-muted"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href="https://github.com/xFalzz/kelir"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kinetic-press inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground hover:bg-muted"
                    >
                      <Code2 aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </article>
            </Tilt3DSurface>
          </StickyDeckCard>

          {/* Card 02: VERDARA */}
          <StickyDeckCard index={1} total={3}>
            <Tilt3DSurface>
              <article className="grid grid-cols-1 gap-8 rounded-2xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
                <div className="order-2 flex flex-col gap-5 lg:order-1 lg:col-span-5">
                  <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
                    <span>02 · Meta Global AI Hackathon</span>
                    <span>2026</span>
                  </div>

                  <div>
                    <h3 className="font-sans text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                      Verdara
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      Interactive 3D living eco-town combining Meta SAM 3.1 spatial segmentation, ERAG physics across 105+ countries, and three Meta AI specialists.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {["Meta SAM 3.1", "Meta AI", "Three.js", "Next.js 15"].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <Link
                      href="/projects/verdara"
                      className="kinetic-press inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground hover:opacity-90"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href="https://verdaraa.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kinetic-press inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-border bg-background px-4 py-2 text-xs font-medium text-foreground hover:bg-muted"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href="https://github.com/xFalzz/verdara"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kinetic-press inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground hover:bg-muted"
                    >
                      <Code2 aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>

                <Link
                  href="/projects/verdara"
                  className="group order-1 block lg:order-2 lg:col-span-7"
                  aria-label="Read Verdara Case Study"
                >
                  <ScrollParallaxPlate className="aspect-[16/10] w-full rounded-xl border border-border bg-muted">
                    <Image
                      src="/images/projects/verdara.png"
                      alt="Verdara 3D living eco-town interface with Meta SAM 3.1 spatial segmentation"
                      fill
                      sizes="(max-width: 1024px) 100vw, 54vw"
                      className="object-cover object-top"
                    />
                  </ScrollParallaxPlate>
                </Link>
              </article>
            </Tilt3DSurface>
          </StickyDeckCard>

          {/* Card 03: NAWFAL UI KIT */}
          <StickyDeckCard index={2} total={3}>
            <Tilt3DSurface>
              <article className="grid grid-cols-1 gap-8 rounded-2xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
                <div className="flex aspect-[16/10] w-full flex-col justify-between rounded-xl border border-border bg-background p-6 font-mono text-xs text-foreground lg:col-span-7">
                  <div className="flex items-center justify-between border-b border-border pb-3 text-muted-foreground">
                    <span className="inline-flex items-center gap-2">
                      <Terminal aria-hidden="true" className="h-3.5 w-3.5" />
                      nawfal-ui@5.5.0
                    </span>
                    <span>92 Components</span>
                  </div>

                  <div className="my-auto space-y-2.5 text-[11px] sm:text-xs">
                    <p className="text-muted-foreground"># Initialize registry</p>
                    <p className="font-medium text-foreground">
                      $ npx nawfal-ui@latest init
                    </p>
                    <p className="pt-1 text-muted-foreground">
                      # Export source to React, Vue 3, or HTML
                    </p>
                    <p className="text-foreground/85">
                      $ npx nawfal-ui add voice-orb-visualizer --vue
                    </p>
                    <p className="text-foreground/85">
                      $ npx nawfal-ui add spotlight-bento-grid --html
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-border pt-3 text-[11px] text-muted-foreground">
                    <span>TSX · JSX · Vue 3 · HTML5</span>
                    <span>MIT License</span>
                  </div>
                </div>

                <div className="flex flex-col gap-5 lg:col-span-5">
                  <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
                    <span>03 · Open Source UI Kit</span>
                    <span>2026</span>
                  </div>

                  <div>
                    <h3 className="font-sans text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                      Nawfal UI Kit
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      92 monochrome components, interactive Design Studio workbench, 32 templates, 10 dev tools, and multi-framework CLI dropping clean editable source directly into your repo.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {[
                      "92 Modules",
                      "CLI Engine",
                      "Design Studio",
                      "Multi-Framework",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <Link
                      href="/components"
                      className="kinetic-press inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground hover:opacity-90"
                    >
                      <span>Open Studio</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href="/projects/nawfal-ui"
                      className="kinetic-press inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-border bg-background px-4 py-2 text-xs font-medium text-foreground hover:bg-muted"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href="https://github.com/xFalzz/nawfal-ui"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kinetic-press inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground hover:bg-muted"
                    >
                      <Code2 aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </article>
            </Tilt3DSurface>
          </StickyDeckCard>
        </div>
      </section>
    </div>
  );
}
