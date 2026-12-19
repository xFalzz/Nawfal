"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowUpRight,
  Award,
  Check,
  Code2,
  Copy,
  Layers,
  Terminal,
} from "lucide-react";

import SubLinks from "@/components/macro/sub-links";
import {
  KineticLineReveal,
  ScrollParallaxPlate,
  ScrollRevealGroup,
  ScrollScrubStatement,
  StickyDeckCard,
  VelocityMarquee,
} from "@/components/motion/kinetic-scroll";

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
  external: boolean;
  image?: string;
  summary: string;
}

const MARQUEE_ITEMS = [
  "FULLSTACK ARCHITECTURE",
  "PROCEDURAL 3D WEBGL",
  "META SAM 3.1 & GEMINI AI",
  "NEXT.JS 15 & SVELTE 5",
  "SOURCE-OWNED UI KITS",
  "58 VERIFIED CREDENTIALS",
  "JUARA 3 UI/UX HIMASI",
];

const INDEX_WORKS: IndexWork[] = [
  {
    index: "04",
    name: "Hijara",
    context: "Google #JuaraVibeCoding",
    stack: "Gemini Vision, Google Cloud Run, Next.js 15",
    year: "2025",
    href: "https://hijara.vercel.app/",
    external: true,
    image: "/images/projects/hijara.png",
    summary:
      "Serverless sustainability platform integrating Gemini Vision for waste classification and recycling tracking.",
  },
  {
    index: "05",
    name: "KURA",
    context: "897k+ Games Encyclopedia",
    stack: "Next.js, TypeScript, RAWG API, Firebase",
    year: "2025",
    href: "https://kuraa.vercel.app",
    external: true,
    image: "/images/projects/kura.png",
    summary:
      "Large-scale game discovery catalog with real-time search, filtering, and community collections.",
  },
  {
    index: "06",
    name: "Particle Flow Squash",
    context: "3D Hand-Tracking Physics",
    stack: "MediaPipe, React Three Fiber, Three.js",
    year: "2025",
    href: "https://particleflowsquash.vercel.app/",
    external: true,
    image: "/images/projects/particleflowsquash.png",
    summary:
      "Browser-based 15,000-particle WebGL simulation controlled via real-time hand gesture landmarks.",
  },
  {
    index: "07",
    name: "macOS Sequoia Clone",
    context: "Web Desktop Environment",
    stack: "TypeScript, Preact, SCSS",
    year: "2025",
    href: "https://github.com/xFalzz/MacOS-clone",
    external: true,
    image: "/images/projects/MacOS-clone.jpg",
    summary:
      "Draggable window manager, dock magnification, and interactive desktop apps in the browser.",
  },
  {
    index: "08",
    name: "nexus-vision",
    context: "Python AI Productivity Studio",
    stack: "Python, OpenCV, MediaPipe, AI",
    year: "2025",
    href: "https://github.com/xFalzz/nexus-vision",
    external: true,
    image: "/images/projects/nexus-vision.png",
    summary:
      "Computer-vision desktop workspace combining gesture triggers and real-time OpenCV automation.",
  },
];

const STACK_GROUPS = [
  {
    index: "01",
    title: "Frontend & Spatial 3D",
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
    index: "02",
    title: "AI & Computer Vision",
    items: [
      "Gemini API",
      "Meta SAM 3.1",
      "Meta AI",
      "MediaPipe Hands",
      "Okapi BM25",
      "Python",
      "OpenCV",
    ],
  },
  {
    index: "03",
    title: "Backend & Cloud",
    items: [
      "Node.js",
      "PostgreSQL",
      "Prisma",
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
    role: "B.Sc. Information Systems (GPA 3.78 / 4.00)",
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
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);
  const [previewRadius, setPreviewRadius] = useState<number>(8);
  const [previewDensity, setPreviewDensity] = useState<"compact" | "airy">("airy");

  const activeWork = INDEX_WORKS[activeIndex];

  useGSAP(
    () => {
      const hero = heroRef.current;
      const inner = heroInnerRef.current;
      if (!hero || !inner) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.to(inner, {
        yPercent: 10,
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

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("nawfalirfan005@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyCli = () => {
    navigator.clipboard?.writeText("npx nawfal-ui@latest init");
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 2000);
  };

  return (
    <div className="flex w-full flex-col bg-background text-foreground">
      {/* ─── BAND 1: MONUMENTAL KINETIC HERO ──────────────────────────────── */}
      <section
        id="home"
        ref={heroRef}
        className="relative overflow-hidden border-b border-border"
      >
        {/* Subtle Architectural Grid Backdrop */}
        <div
          aria-hidden="true"
          className="kinetic-grid-bg pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_80%)]"
        />

        <div
          ref={heroInnerRef}
          className="pad-x relative z-10 flex w-full flex-col gap-10 pb-12 pt-10 will-change-transform md:pb-16 md:pt-16 lg:pb-20 lg:pt-20"
        >
          {/* Telemetry Top Rail */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 font-semibold text-foreground">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-500"
                />
                Open for work
              </span>
              <span aria-hidden="true" className="text-border">/</span>
              <span>Nawfal Irfan Ramadhan</span>
              <span aria-hidden="true" className="hidden text-border sm:inline">/</span>
              <span className="hidden sm:inline">Yogyakarta, Indonesia</span>
            </div>
            <div className="flex items-center gap-3 tabular-nums">
              <span>58 Credentials</span>
              <span aria-hidden="true" className="text-border">/</span>
              <span>56 UI Modules</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            {/* Left 8 Columns: Monumental Space Grotesk Display */}
            <div className="flex flex-col gap-7 lg:col-span-8">
              <h1 className="font-display text-[clamp(2.85rem,7.8vw,6.75rem)] font-bold uppercase leading-[0.92] tracking-[-0.045em] text-foreground">
                <KineticLineReveal immediate>
                  <span className="block">Fullstack</span>
                </KineticLineReveal>
                <KineticLineReveal immediate delay={0.07}>
                  <span className="block">Engineer &amp;</span>
                </KineticLineReveal>
                <KineticLineReveal immediate delay={0.14}>
                  <span className="block text-muted-foreground">
                    Spatial AI Systems.
                  </span>
                </KineticLineReveal>
              </h1>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#selected-works"
                  className="kinetic-press inline-flex min-h-[48px] items-center gap-2 rounded-md bg-primary px-6 py-3 font-display text-sm font-semibold uppercase tracking-wide text-primary-foreground hover:opacity-90"
                >
                  <span>Selected Works</span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
                <Link
                  href="/components"
                  className="kinetic-press inline-flex min-h-[48px] items-center gap-2 rounded-md border border-border bg-card px-5 py-3 font-display text-sm font-semibold uppercase tracking-wide text-foreground hover:border-foreground/30 hover:bg-muted"
                >
                  <Layers aria-hidden="true" className="h-4 w-4" />
                  <span>Nawfal UI Kit</span>
                </Link>
                <Link
                  href="/certificate"
                  className="kinetic-press inline-flex min-h-[48px] items-center gap-2 rounded-md border border-border bg-background px-4 py-3 font-mono text-xs uppercase tracking-wider text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                >
                  <Award aria-hidden="true" className="h-4 w-4" />
                  <span>58 Certs</span>
                </Link>
              </div>
            </div>

            {/* Right 4 Columns: Architectural Portrait & Direct Bio */}
            <div className="flex flex-col gap-5 rounded-xl border border-border bg-card p-5 lg:col-span-4">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
                  <Image
                    src="/images/falz.jpg"
                    alt="Portrait of Nawfal Irfan Ramadhan"
                    fill
                    priority
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold tracking-tight text-foreground">
                    Nawfal Irfan Ramadhan
                  </p>
                  <p className="font-mono text-xs text-muted-foreground">
                    @xFalzz // nawfal.site
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    UBSI IS · GPA 3.78
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">
                Engineering production fullstack applications, procedural 3D WebGL exhibitions, and source-owned component architectures backed by 58 verified credentials &amp; competition awards.
              </p>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address nawfalirfan005@gmail.com"
                className="kinetic-press inline-flex min-h-[44px] w-full items-center justify-between gap-2 rounded-md border border-border bg-background px-3.5 py-2 font-mono text-xs text-foreground hover:border-foreground/30 hover:bg-muted"
              >
                <span className="truncate">nawfalirfan005@gmail.com</span>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-muted-foreground">
                  {copiedEmail ? (
                    <>
                      <Check
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-500"
                      />
                      <span className="text-emerald-600 dark:text-emerald-500">
                        Copied
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── BAND 2: QUICK UTILITY RAIL ───────────────────────────────────── */}
      <SubLinks />

      {/* ─── BAND 3: SCROLL-VELOCITY KINETIC MARQUEE ──────────────────────── */}
      <VelocityMarquee items={MARQUEE_ITEMS} />

      {/* ─── BAND 4: SCROLL-SCRUBBED MANIFESTO ────────────────────────────── */}
      <section className="pad-x border-b border-border py-20 md:py-28 lg:py-36">
        <div className="mx-auto max-w-5xl">
          <ScrollScrubStatement
            eyebrow="00 // Engineering Manifesto"
            text="I architect fullstack web systems, procedural 3D WebGL exhibitions, and source-owned component kits engineered to load fast, scale cleanly, and feel tactile on every scroll."
          />
        </div>
      </section>

      {/* ─── BAND 5: STICKY-STACKING FLAGSHIP EXHIBITION (01 - 03) ────────── */}
      <section
        id="selected-works"
        className="pad-x flex flex-col gap-10 py-16 md:gap-14 md:py-24"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              01 // Flagship Deck
            </p>
            <KineticLineReveal>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-[0.96] tracking-[-0.035em] text-foreground sm:text-5xl">
                Featured Systems
              </h2>
            </KineticLineReveal>
          </div>
          <Link
            href="/projects"
            className="kinetic-press inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground"
          >
            <span>Browse All 13 Projects</span>
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Stacking Cards Container */}
        <div className="flex flex-col gap-8 lg:gap-12">
          {/* Deck Card 01: KELIR */}
          <StickyDeckCard index={0} total={3}>
            <article className="grid grid-cols-1 gap-8 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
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
                <div className="flex items-center justify-between border-b border-border pb-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  <span>01 / Competition Project</span>
                  <span>2026</span>
                </div>

                <div>
                  <h3 className="font-display text-3xl font-bold uppercase tracking-[-0.03em] text-foreground sm:text-4xl">
                    Kelir{" "}
                    <span className="font-sans text-xl font-normal normal-case text-muted-foreground">
                      ꦏꦼꦭꦶꦂ
                    </span>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                    Procedural 3D WebGL exhibition mapping five Indonesian heritage artifacts (keris, gamelan saron, batik, joglo, and wayang kulit) into five spatial rooms with CAD anatomy inspection, 21-point MediaPipe hand gestures, 86 Hanacaraka characters, and the Pamomong Nusantara AI agent.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Svelte 5",
                    "Three.js WebGL",
                    "MediaPipe Hands",
                    "Gemini + BM25",
                    "Offline PWA",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <Link
                    href="/projects/kelir"
                    className="kinetic-press inline-flex min-h-[44px] items-center gap-2 rounded-md bg-primary px-4 py-2 font-display text-xs font-semibold uppercase tracking-wide text-primary-foreground hover:opacity-90"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href="https://kelir-phi.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kinetic-press inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border bg-background px-4 py-2 text-xs font-medium text-foreground hover:bg-muted"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://github.com/xFalzz/kelir"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kinetic-press inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground hover:bg-muted"
                  >
                    <Code2 aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </article>
          </StickyDeckCard>

          {/* Deck Card 02: VERDARA */}
          <StickyDeckCard index={1} total={3}>
            <article className="grid grid-cols-1 gap-8 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
              <div className="order-2 flex flex-col gap-5 lg:order-1 lg:col-span-5">
                <div className="flex items-center justify-between border-b border-border pb-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  <span>02 / Meta Global AI Hackathon</span>
                  <span>2026</span>
                </div>

                <div>
                  <h3 className="font-display text-3xl font-bold uppercase tracking-[-0.03em] text-foreground sm:text-4xl">
                    Verdara
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                    Built for the Meta Global AI Hackathon by Cerebral Valley. Renders residential plots as an interactive 3D living eco-town combining Meta SAM 3.1 spatial segmentation, ERAG physics calibration across 105+ countries, and three Meta AI specialists.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Meta SAM 3.1",
                    "Meta AI",
                    "Three.js",
                    "Next.js 15",
                    "105+ Countries",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <Link
                    href="/projects/verdara"
                    className="kinetic-press inline-flex min-h-[44px] items-center gap-2 rounded-md bg-primary px-4 py-2 font-display text-xs font-semibold uppercase tracking-wide text-primary-foreground hover:opacity-90"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href="https://verdaraa.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kinetic-press inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border bg-background px-4 py-2 text-xs font-medium text-foreground hover:bg-muted"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://github.com/xFalzz/verdara"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kinetic-press inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground hover:bg-muted"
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
          </StickyDeckCard>

          {/* Deck Card 03: NAWFAL UI KIT */}
          <StickyDeckCard index={2} total={3}>
            <article className="grid grid-cols-1 gap-8 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
              <div className="flex aspect-[16/10] w-full flex-col justify-between rounded-xl border border-border bg-neutral-950 p-6 font-mono text-xs text-neutral-100 lg:col-span-7">
                <div className="flex items-center justify-between border-b border-neutral-800 pb-3 text-neutral-400">
                  <span className="inline-flex items-center gap-2">
                    <Terminal aria-hidden="true" className="h-3.5 w-3.5" />
                    nawfal-ui@5.3.2
                  </span>
                  <span>56 Source-Owned Primitives</span>
                </div>

                <div className="my-auto space-y-2.5 text-[11px] sm:text-xs">
                  <p className="text-neutral-500"># Initialize workspace registry</p>
                  <p className="text-white">$ npx nawfal-ui@latest init</p>
                  <p className="pt-1 text-neutral-500">
                    # Export native source for React, Vue 3, or Vanilla HTML
                  </p>
                  <p className="text-neutral-200">
                    $ npx nawfal-ui add ai-reasoning-accordion --ts
                  </p>
                  <p className="text-neutral-200">
                    $ npx nawfal-ui add voice-orb-visualizer --vue
                  </p>
                  <p className="text-neutral-200">
                    $ npx nawfal-ui add spotlight-bento-grid --html
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-neutral-800 pt-3 text-[11px] text-neutral-400">
                  <span>TSX / JSX / Vue 3 / HTML5</span>
                  <span>MIT Open Source</span>
                </div>
              </div>

              <div className="flex flex-col gap-5 lg:col-span-5">
                <div className="flex items-center justify-between border-b border-border pb-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  <span>03 / Open Source Design System</span>
                  <span>2026</span>
                </div>

                <div>
                  <h3 className="font-display text-3xl font-bold uppercase tracking-[-0.03em] text-foreground sm:text-4xl">
                    Nawfal UI Kit
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                    56 strict monochrome React components, interactive Design Studio workbench, 19 layout templates, and multi-framework CLI exporting clean source code directly into your repository.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {[
                    "56 Components",
                    "Multi-Framework CLI",
                    "Design Studio",
                    "Next.js / Vue / HTML",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <Link
                    href="/components"
                    className="kinetic-press inline-flex min-h-[44px] items-center gap-2 rounded-md bg-primary px-4 py-2 font-display text-xs font-semibold uppercase tracking-wide text-primary-foreground hover:opacity-90"
                  >
                    <span>Open Studio</span>
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/projects/nawfal-ui"
                    className="kinetic-press inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border bg-background px-4 py-2 text-xs font-medium text-foreground hover:bg-muted"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href="https://github.com/xFalzz/nawfal-ui"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kinetic-press inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground hover:bg-muted"
                  >
                    <Code2 aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </article>
          </StickyDeckCard>
        </div>
      </section>

      {/* ─── BAND 6: INTERACTIVE WORKS INDEX (04 - 08) ────────────────────── */}
      <section className="pad-x border-t border-border py-16 md:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              02 // Selected Index
            </p>
            <KineticLineReveal>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-[0.96] tracking-[-0.035em] text-foreground sm:text-5xl">
                Platforms &amp; Experiments
              </h2>
            </KineticLineReveal>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Hover or focus any row to inspect the live preview frame, or open the shipped build directly.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <ScrollRevealGroup className="flex flex-col border-t border-border lg:col-span-7">
            {INDEX_WORKS.map((work, idx) => {
              const isSelected = activeIndex === idx;
              const rowClass = `group flex min-h-[82px] flex-col justify-between gap-2 border-b border-border px-3 py-5 transition-colors sm:flex-row sm:items-center ${
                isSelected ? "bg-card" : "hover:bg-card/60"
              }`;

              const inner = (
                <>
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
                      {work.index}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold uppercase tracking-[-0.02em] text-foreground sm:text-2xl">
                        {work.name}
                      </h3>
                      <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                        {work.context}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4 pl-8 sm:justify-end sm:pl-0">
                    <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                      {work.year}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                    />
                  </div>
                </>
              );

              return (
                <a
                  key={work.index}
                  data-reveal-item
                  href={work.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className={rowClass}
                >
                  {inner}
                </a>
              );
            })}
          </ScrollRevealGroup>

          {/* Sticky Kinetic Preview Frame */}
          <div className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block">
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-muted">
                {activeWork.image && (
                  <Image
                    key={activeWork.index}
                    src={activeWork.image}
                    alt={`${activeWork.name} preview`}
                    fill
                    sizes="36vw"
                    className="object-cover object-top"
                  />
                )}
              </div>
              <div className="flex flex-col gap-2.5 p-5">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  <span>
                    {activeWork.index} {"//"} {activeWork.year}
                  </span>
                  <span>{activeWork.context}</span>
                </div>
                <p className="text-sm leading-relaxed text-foreground">
                  {activeWork.summary}
                </p>
                <p className="font-mono text-[11px] text-muted-foreground">
                  {activeWork.stack}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── BAND 7: INTERACTIVE LIVE SPECIMEN WORKBENCH ──────────────────── */}
      <section className="pad-x border-t border-border bg-card py-16 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col gap-4 lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              03 // Live Token Specimen
            </p>
            <KineticLineReveal>
              <h2 className="font-display text-3xl font-bold uppercase leading-[0.98] tracking-[-0.035em] text-foreground sm:text-5xl">
                Built to be owned, not rented.
              </h2>
            </KineticLineReveal>
            <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
              Test geometry tokens directly below before installing. Every Nawfal UI Kit component ships as readable, editable source code with zero opaque runtime wrappers.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/components"
                className="kinetic-press inline-flex min-h-[44px] items-center gap-2 rounded-md bg-primary px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-wide text-primary-foreground hover:opacity-90"
              >
                <span>Explore 56 Components</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                href="/projects/nawfal-ui"
                className="kinetic-press inline-flex min-h-[44px] items-center gap-2 rounded-md border border-border bg-background px-4 py-2.5 text-xs font-medium text-foreground hover:bg-muted"
              >
                <span>Architecture Notes</span>
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-xl border border-border bg-background p-5 sm:p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-foreground">
                Geometry Controls
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <div
                  role="group"
                  aria-label="Choose preview border radius"
                  className="flex items-center gap-1"
                >
                  {[0, 8, 16].map((r) => (
                    <button
                      key={r}
                      type="button"
                      aria-pressed={previewRadius === r}
                      onClick={() => setPreviewRadius(r)}
                      className={`kinetic-press min-h-[34px] min-w-[42px] rounded border px-2 font-mono text-[11px] ${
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
                      className={`kinetic-press min-h-[34px] rounded border px-2.5 font-mono text-[11px] uppercase ${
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
                previewDensity === "compact" ? "p-3.5" : "p-6"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-foreground">
                  nawfal-ui@5.3.2
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  r:{previewRadius}px · {previewDensity}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Source files drop straight into{" "}
                <code className="text-foreground">components/uikit/</code> with full TypeScript, JSX, Vue 3, and HTML variants.
              </p>
              <button
                type="button"
                onClick={handleCopyCli}
                aria-label="Copy CLI command npx nawfal-ui@latest init"
                style={{ borderRadius: `${Math.max(4, previewRadius - 4)}px` }}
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
                      className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-500"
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

      {/* ─── BAND 8: STICKY CREDENTIALS & 2026 ENGINEERING STACK ──────────── */}
      <section className="pad-x border-t border-border py-16 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              04 // Track Record
            </p>
            <KineticLineReveal>
              <h2 className="font-display text-3xl font-bold uppercase leading-[0.98] tracking-[-0.035em] text-foreground sm:text-5xl">
                Systems, Credentials &amp; 2026 Stack.
              </h2>
            </KineticLineReveal>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              Bridging multimedia craft with fullstack architecture, 3D WebGL pipelines, and verified AI credentials across Microsoft, Google Cloud, IBM SkillsBuild, AWS, and RevoU.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link
                href="/about"
                className="kinetic-press inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border bg-card px-4 py-2 font-mono text-xs uppercase tracking-wider text-foreground hover:bg-muted"
              >
                <span>Biography</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/certificate"
                className="kinetic-press inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border bg-card px-4 py-2 font-mono text-xs uppercase tracking-wider text-foreground hover:bg-muted"
              >
                <span>58 Certificates</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/photography"
                className="kinetic-press inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border bg-card px-4 py-2 font-mono text-xs uppercase tracking-wider text-foreground hover:bg-muted"
              >
                <span>Photography</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-12 lg:col-span-7">
            <div>
              <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Experience &amp; Education
              </h3>
              <ScrollRevealGroup className="flex flex-col border-t border-border">
                {TIMELINE.map((item) => (
                  <div
                    key={item.role}
                    data-reveal-item
                    className="flex flex-col justify-between gap-1 border-b border-border py-4 sm:flex-row sm:items-baseline"
                  >
                    <div>
                      <p className="font-display text-base font-semibold text-foreground">
                        {item.role}
                      </p>
                      <p className="text-xs text-muted-foreground sm:text-sm">
                        {item.org}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                      {item.period}
                    </span>
                  </div>
                ))}
              </ScrollRevealGroup>
            </div>

            <div>
              <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Core Engineering Stack
              </h3>
              <ScrollRevealGroup className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                {STACK_GROUPS.map((group) => (
                  <div
                    key={group.title}
                    data-reveal-item
                    className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5"
                  >
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {group.index}
                    </span>
                    <h4 className="font-display text-sm font-bold uppercase tracking-tight text-foreground">
                      {group.title}
                    </h4>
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
        </div>
      </section>
    </div>
  );
}
