"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowUpRight,
  Calendar,
  Check,
  Code2,
  Copy,
  Terminal,
} from "lucide-react";

import {
  KineticLineReveal,
  ScrollParallaxPlate,
  ScrollRevealGroup,
  ScrollScrubStatement,
  StickyDeckCard,
  Tilt3DSurface,
  VelocityMarquee,
} from "@/components/motion/kinetic-scroll";
import { SpatialMonolith3D } from "@/components/motion/spatial-monolith-3d";
import { openCalMeeting } from "@/lib/cal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface IndexWork {
  index: string;
  name: string;
  context: string;
  stack: string;
  year: string;
  href: string;
  image: string;
  summary: string;
}

const MARQUEE_ITEMS = [
  "Fullstack Architecture",
  "Procedural 3D WebGL",
  "Meta SAM 3.1 & Gemini AI",
  "Next.js 15 & Svelte 5",
  "Source-Owned UI Systems",
  "58 Verified Credentials",
];

const INDEX_WORKS: IndexWork[] = [
  {
    index: "04",
    name: "Hijara",
    context: "Google #JuaraVibeCoding",
    stack: "Gemini Vision, Cloud Run, Next.js 15",
    year: "2025",
    href: "https://hijara.vercel.app/",
    image: "/images/projects/hijara.png",
    summary:
      "Serverless sustainability platform integrating Gemini Vision for waste classification and recycling tracking.",
  },
  {
    index: "05",
    name: "KURA",
    context: "897k+ Games Catalog",
    stack: "Next.js, TypeScript, RAWG API, Firebase",
    year: "2025",
    href: "https://kuraa.vercel.app",
    image: "/images/projects/kura.png",
    summary:
      "Large-scale game discovery catalog with real-time filtering and community collections.",
  },
  {
    index: "06",
    name: "Particle Flow Squash",
    context: "3D Hand-Tracking Physics",
    stack: "MediaPipe, React Three Fiber, Three.js",
    year: "2025",
    href: "https://particleflowsquash.vercel.app/",
    image: "/images/projects/particleflowsquash.png",
    summary:
      "15,000-particle WebGL simulation controlled via real-time hand landmarks.",
  },
  {
    index: "07",
    name: "macOS Sequoia Clone",
    context: "Web Desktop Environment",
    stack: "TypeScript, Preact, SCSS",
    year: "2025",
    href: "https://github.com/xFalzz/MacOS-clone",
    image: "/images/projects/MacOS-clone.jpg",
    summary:
      "Draggable window manager, dock magnification, and interactive desktop utilities.",
  },
  {
    index: "08",
    name: "nexus-vision",
    context: "Python AI Studio",
    stack: "Python, OpenCV, MediaPipe",
    year: "2025",
    href: "https://github.com/xFalzz/nexus-vision",
    image: "/images/projects/nexus-vision.png",
    summary:
      "Computer-vision workspace combining hand gesture triggers with OpenCV automation.",
  },
];

const STACK_GROUPS = [
  {
    title: "Frontend & 3D",
    items: [
      "Next.js 15",
      "React 19",
      "Svelte 5",
      "TypeScript",
      "Three.js / WebGL",
      "GSAP ScrollTrigger",
      "Tailwind CSS",
    ],
  },
  {
    title: "AI & Vision",
    items: [
      "Gemini API",
      "Meta SAM 3.1",
      "Meta AI",
      "MediaPipe Hands",
      "Okapi BM25",
      "Python & OpenCV",
    ],
  },
  {
    title: "Backend & Cloud",
    items: [
      "Node.js",
      "PostgreSQL & Prisma",
      "Supabase",
      "Firebase",
      "Google Cloud Run",
      "Vercel Edge",
    ],
  },
];

const TIMELINE = [
  {
    period: "Nov 2025 - Present",
    role: "Freelance Web Developer",
    org: "Fiverr (Remote)",
  },
  {
    period: "Oct 2025 - Mar 2026",
    role: "AI Engineering Apprenticeship",
    org: "Microsoft Elevate Training Center",
  },
  {
    period: "2025 - 2029",
    role: "B.Sc. Information Systems (GPA 3.89 / 4.00)",
    org: "Universitas Bina Sarana Informatika",
  },
  {
    period: "Mar 2024 - Aug 2024",
    role: "Multimedia & Web Intern",
    org: "Balai Teknologi Komunikasi Pendidikan DIY",
  },
];

export default function EditorialHome() {
  const heroRef = useRef<HTMLElement>(null);
  const heroInnerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [copiedCli, setCopiedCli] = useState(false);
  const [previewRadius, setPreviewRadius] = useState<number>(10);
  const [previewDensity, setPreviewDensity] = useState<"compact" | "airy">("airy");

  const activeWork = INDEX_WORKS[activeIndex];

  useGSAP(
    () => {
      const hero = heroRef.current;
      const inner = heroInnerRef.current;
      if (!hero || !inner) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.to(inner, {
        yPercent: 8,
        opacity: 0.45,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: heroRef }
  );

  const handleCopyCli = () => {
    navigator.clipboard?.writeText("npx nawfal-ui@latest init");
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 2000);
  };

  return (
    <div className="flex w-full flex-col bg-background text-foreground">
      {/* ─── BAND 1: SPACIOUS HERO WITH INTERACTIVE 3D MONOLITH ───────────── */}
      <section
        id="home"
        ref={heroRef}
        className="relative flex min-h-[82svh] items-center overflow-hidden border-b border-border/80"
      >
        <div
          aria-hidden="true"
          className="kinetic-grid-bg pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_78%)]"
        />

        <div
          ref={heroInnerRef}
          className="pad-x relative z-10 grid w-full grid-cols-1 items-center gap-12 py-14 will-change-transform md:py-20 lg:grid-cols-12 lg:gap-10"
        >
          {/* Left 7 Columns: Calm, Clean Hierarchy */}
          <div className="flex flex-col items-start gap-7 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-emerald-500"
              />
              Open for work
            </span>

            <h1 className="font-display text-[clamp(2.75rem,6.8vw,5.75rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-foreground">
              <KineticLineReveal immediate>
                <span className="block">Fullstack Engineer</span>
              </KineticLineReveal>
              <KineticLineReveal immediate delay={0.08}>
                <span className="block text-muted-foreground">
                  &amp; Spatial AI Systems.
                </span>
              </KineticLineReveal>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Building production fullstack web applications, procedural 3D WebGL experiences, and source-owned UI systems.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#selected-works"
                className="kinetic-press inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                <span>View Selected Works</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => openCalMeeting()}
                className="kinetic-press inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-border bg-card px-5 py-3 text-sm font-medium text-foreground hover:border-foreground/25 hover:bg-muted"
              >
                <Calendar aria-hidden="true" className="h-4 w-4 text-muted-foreground" />
                <span>Book a Meeting</span>
              </button>
            </div>
          </div>

          {/* Right 5 Columns: Interactive 3D Spatial Sculpture */}
          <div className="mx-auto flex w-full max-w-[420px] items-center justify-center lg:col-span-5 lg:max-w-none">
            <SpatialMonolith3D className="max-h-[440px]" />
          </div>
        </div>
      </section>

      {/* ─── BAND 2: VELOCITY CAPABILITY TICKER ───────────────────────────── */}
      <VelocityMarquee items={MARQUEE_ITEMS} />

      {/* ─── BAND 3: SCROLL-SCRUBBED MANIFESTO ────────────────────────────── */}
      <section className="pad-x border-b border-border/80 py-24 md:py-32 lg:py-40">
        <div className="mx-auto max-w-4xl">
          <ScrollScrubStatement
            eyebrow="Approach"
            text="I design and engineer end-to-end digital products where crisp architecture, spatial 3D depth, and tactile motion reinforce real utility."
          />
        </div>
      </section>

      {/* ─── BAND 4: STICKY-STACKING 3D FLAGSHIP DECK ─────────────────────── */}
      <section
        id="selected-works"
        className="pad-x flex flex-col gap-12 py-20 md:gap-16 md:py-28"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              Selected Works
            </p>
            <KineticLineReveal>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">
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
              <article className="grid grid-cols-1 gap-8 rounded-2xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-10">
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
                    <h3 className="font-display text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
                      Kelir{" "}
                      <span className="font-sans text-xl font-normal text-muted-foreground">
                        ꦏꦼꦭꦶꦂ
                      </span>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      Procedural 3D WebGL exhibition mapping five Indonesian heritage artifacts into spatial rooms with CAD anatomy inspection, MediaPipe hand gestures, and Pamomong AI.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {["Svelte 5", "Three.js WebGL", "MediaPipe", "Gemini + BM25"].map(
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
              <article className="grid grid-cols-1 gap-8 rounded-2xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-10">
                <div className="order-2 flex flex-col gap-5 lg:order-1 lg:col-span-5">
                  <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
                    <span>02 · Meta Global AI Hackathon</span>
                    <span>2026</span>
                  </div>

                  <div>
                    <h3 className="font-display text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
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
              <article className="grid grid-cols-1 gap-8 rounded-2xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-10">
                <div className="flex aspect-[16/10] w-full flex-col justify-between rounded-xl border border-border bg-background p-6 font-mono text-xs text-foreground lg:col-span-7">
                  <div className="flex items-center justify-between border-b border-border pb-3 text-muted-foreground">
                    <span className="inline-flex items-center gap-2">
                      <Terminal aria-hidden="true" className="h-3.5 w-3.5" />
                      nawfal-ui@5.3.2
                    </span>
                    <span>56 Components</span>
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
                    <h3 className="font-display text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
                      Nawfal UI Kit
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      56 monochrome components, interactive Design Studio workbench, and multi-framework CLI dropping clean editable source directly into your repo.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {["56 Modules", "CLI Engine", "Design Studio", "Multi-Framework"].map(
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
                  </div>
                </div>
              </article>
            </Tilt3DSurface>
          </StickyDeckCard>
        </div>
      </section>

      {/* ─── BAND 5: INTERACTIVE WORKS INDEX ──────────────────────────────── */}
      <section className="pad-x border-t border-border/80 py-20 md:py-28">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              More Projects
            </p>
            <KineticLineReveal>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">
                Platforms &amp; Experiments
              </h2>
            </KineticLineReveal>
          </div>
          <p className="max-w-xs text-sm text-muted-foreground">
            Hover any project to preview, or click to launch.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <ScrollRevealGroup className="flex flex-col border-t border-border lg:col-span-7">
            {INDEX_WORKS.map((work, idx) => {
              const isSelected = activeIndex === idx;
              return (
                <a
                  key={work.index}
                  data-reveal-item
                  href={work.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className={`group flex min-h-[82px] flex-col justify-between gap-2 border-b border-border px-3 py-5 transition-colors sm:flex-row sm:items-center ${
                    isSelected ? "bg-card" : "hover:bg-card/60"
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
                      {work.index}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl">
                        {work.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {work.context}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4 pl-8 sm:justify-end sm:pl-0">
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
                      {work.year}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                    />
                  </div>
                </a>
              );
            })}
          </ScrollRevealGroup>

          <div className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block">
            <Tilt3DSurface>
              <div className="overflow-hidden rounded-2xl border border-border bg-card">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-muted">
                  <Image
                    key={activeWork.index}
                    src={activeWork.image}
                    alt={`${activeWork.name} preview`}
                    fill
                    sizes="36vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex flex-col gap-2 p-5">
                  <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                    <span>{activeWork.context}</span>
                    <span>{activeWork.year}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-foreground">
                    {activeWork.summary}
                  </p>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    {activeWork.stack}
                  </p>
                </div>
              </div>
            </Tilt3DSurface>
          </div>
        </div>
      </section>

      {/* ─── BAND 6: LIVE TOKEN SPECIMEN ──────────────────────────────────── */}
      <section className="pad-x border-t border-border/80 bg-card/50 py-20 md:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col gap-4 lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              Interactive Specimen
            </p>
            <KineticLineReveal>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">
                Built to be owned, not rented.
              </h2>
            </KineticLineReveal>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              Inspect geometry tokens live before installing Nawfal UI Kit into your codebase.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/components"
                className="kinetic-press inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                <span>Open 56 Components</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-2xl border border-border bg-background p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
              <span className="font-mono text-xs text-muted-foreground">
                Radius &amp; Density
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <div
                  role="group"
                  aria-label="Choose preview border radius"
                  className="flex items-center gap-1"
                >
                  {[0, 10, 18].map((r) => (
                    <button
                      key={r}
                      type="button"
                      aria-pressed={previewRadius === r}
                      onClick={() => setPreviewRadius(r)}
                      className={`kinetic-press min-h-[34px] min-w-[42px] rounded-md border px-2 font-mono text-[11px] ${
                        previewRadius === r
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {r}px
                    </button>
                  ))}
                </div>
                <div
                  role="group"
                  aria-label="Choose density"
                  className="flex items-center gap-1"
                >
                  {(["compact", "airy"] as const).map((d) => (
                    <button
                      key={d}
                      type="button"
                      aria-pressed={previewDensity === d}
                      onClick={() => setPreviewDensity(d)}
                      className={`kinetic-press min-h-[34px] rounded-md border px-2.5 font-mono text-[11px] capitalize ${
                        previewDensity === d
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div
              style={{ borderRadius: `${previewRadius}px` }}
              className={`flex flex-col gap-3 border border-border bg-card transition-all duration-200 ${
                previewDensity === "compact" ? "p-4" : "p-6"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-medium text-foreground">
                  nawfal-ui@5.3.2
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {previewRadius}px · {previewDensity}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyCli}
                aria-label="Copy CLI command npx nawfal-ui@latest init"
                style={{ borderRadius: `${Math.max(6, previewRadius - 4)}px` }}
                className="kinetic-press flex min-h-[44px] w-full items-center justify-between border border-border bg-background px-3.5 py-2 font-mono text-xs text-foreground hover:bg-muted"
              >
                <span className="flex items-center gap-2 truncate">
                  <Terminal
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-muted-foreground"
                  />
                  <span className="truncate">npx nawfal-ui@latest init</span>
                </span>
                <span className="shrink-0 text-muted-foreground">
                  {copiedCli ? (
                    <Check
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-emerald-500"
                    />
                  ) : (
                    <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── BAND 7: BACKGROUND & 2026 STACK ──────────────────────────────── */}
      <section className="pad-x border-t border-border/80 py-20 md:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              Background
            </p>
            <KineticLineReveal>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">
                Experience &amp; Stack
              </h2>
            </KineticLineReveal>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">
              Information Systems student (GPA 3.89 / 4.00) with 58 verified credentials &amp; awards across Microsoft, Google Cloud, IBM SkillsBuild, AWS, and RevoU.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link
                href="/about"
                className="kinetic-press inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2 text-xs font-medium text-foreground hover:bg-muted"
              >
                <span>About</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/certificate"
                className="kinetic-press inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2 text-xs font-medium text-foreground hover:bg-muted"
              >
                <span>58 Certificates</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/photography"
                className="kinetic-press inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2 text-xs font-medium text-foreground hover:bg-muted"
              >
                <span>Photography</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-12 lg:col-span-7">
            <ScrollRevealGroup className="flex flex-col border-t border-border">
              {TIMELINE.map((item) => (
                <div
                  key={item.role}
                  data-reveal-item
                  className="flex flex-col justify-between gap-1 border-b border-border py-4 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <p className="font-display text-base font-medium text-foreground">
                      {item.role}
                    </p>
                    <p className="text-sm text-muted-foreground">{item.org}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                    {item.period}
                  </span>
                </div>
              ))}
            </ScrollRevealGroup>

            <ScrollRevealGroup className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {STACK_GROUPS.map((group) => (
                <div
                  key={group.title}
                  data-reveal-item
                  className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5"
                >
                  <h3 className="font-display text-sm font-semibold text-foreground">
                    {group.title}
                  </h3>
                  <ul className="flex flex-col gap-1.5 border-t border-border pt-3">
                    {group.items.map((tech) => (
                      <li
                        key={tech}
                        className="font-mono text-xs text-muted-foreground"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </ScrollRevealGroup>
          </div>
        </div>
      </section>
    </div>
  );
}
