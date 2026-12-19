"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Code2, Layers, Terminal } from "lucide-react";
import SubLinks from "@/components/macro/sub-links";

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

const INDEX_WORKS: IndexWork[] = [
  {
    index: "03",
    name: "Nawfal UI Kit v5.3",
    context: "Open Source Component Library & CLI",
    stack: "Next.js, React, Vue 3, HTML5, Framer Motion",
    year: "2026",
    href: "/projects/nawfal-ui",
    external: false,
    summary: "56 source-owned monochrome components with interactive studio and multi-framework CLI.",
  },
  {
    index: "04",
    name: "Hijara",
    context: "Google #JuaraVibeCoding",
    stack: "Gemini Vision, Google Cloud Run, Next.js",
    year: "2025",
    href: "https://hijara.vercel.app/",
    external: true,
    image: "/images/projects/hijara.png",
    summary: "Serverless sustainability platform integrating Gemini Vision for waste classification and tracking.",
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
    summary: "Large-scale game discovery catalog with real-time search, filtering, and community collections.",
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
    summary: "Browser-based 15,000-particle WebGL simulation controlled via real-time hand gesture landmarks.",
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
    summary: "Draggable window manager, dock magnification, and interactive desktop apps in the browser.",
  },
];

const STACK_GROUPS = [
  {
    title: "Frontend & Spatial 3D",
    items: ["Next.js 15", "React 19", "Svelte 5", "TypeScript", "Three.js / WebGL", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "AI & Computer Vision",
    items: ["Gemini API", "Meta SAM 3.1", "Meta AI", "MediaPipe Hands", "Okapi BM25", "Python", "OpenCV"],
  },
  {
    title: "Backend & Cloud",
    items: ["Node.js", "PostgreSQL", "Prisma", "Supabase", "Firebase", "Google Cloud Run", "Vercel Edge"],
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
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);
  const [previewRadius, setPreviewRadius] = useState<number>(8);

  const activeWork = INDEX_WORKS[activeIndex];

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

  const revealInitial = prefersReducedMotion ? false : { y: "100%", opacity: 0 };
  const revealAnimate = { y: "0%", opacity: 1 };

  return (
    <div className="flex w-full flex-col bg-background text-foreground">
      {/* ─── BAND 1: MONUMENTAL EDITORIAL HERO ─────────────────────────────── */}
      <section
        id="home"
        className="pad-x flex w-full flex-col justify-between gap-10 pb-10 pt-8 md:pb-14 md:pt-14 lg:pt-16"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          {/* Left 8 Columns: Monumental Serif Display */}
          <div className="flex flex-col gap-6 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2 text-foreground">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-500"
                />
                Open for work
              </span>
              <span aria-hidden="true" className="text-border">/</span>
              <span>Nawfal Irfan Ramadhan</span>
              <span aria-hidden="true" className="text-border">/</span>
              <span>Yogyakarta, ID</span>
            </div>

            <h1 className="font-serif text-[clamp(3.1rem,8.2vw,6.8rem)] font-normal leading-[0.94] tracking-[-0.02em] text-foreground">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={revealInitial}
                  animate={revealAnimate}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  Fullstack Engineer
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  className="block italic text-foreground/90"
                  initial={revealInitial}
                  animate={revealAnimate}
                  transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  &amp; Spatial AI Systems.
                </motion.span>
              </span>
            </h1>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#selected-works"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <span>View Selected Works</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <Link
                href="/components"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                <Layers aria-hidden="true" className="h-4 w-4" />
                <span>Open Nawfal UI Kit</span>
              </Link>
            </div>
          </div>

          {/* Right 4 Columns: Portrait, Bio, Copy Email */}
          <div className="flex flex-col gap-5 border-t border-border pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-border bg-card">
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
                <p className="text-sm font-semibold text-foreground">
                  Nawfal Irfan Ramadhan
                </p>
                <p className="font-mono text-xs text-muted-foreground">
                  @xFalzz / nawfal.site
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              I engineer fullstack web applications, procedural 3D WebGL exhibitions, and source-owned UI systems. Information Systems student at UBSI with 58 verified credentials & awards across Microsoft, Google Cloud, IBM SkillsBuild, and AWS.
            </p>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address nawfalirfan005@gmail.com"
              className="inline-flex min-h-[44px] w-full items-center justify-between gap-2 rounded-md border border-border bg-card px-3.5 py-2 font-mono text-xs text-foreground transition-colors hover:bg-muted"
            >
              <span className="truncate">nawfalirfan005@gmail.com</span>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-muted-foreground">
                {copiedEmail ? (
                  <>
                    <Check aria-hidden="true" className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-500">Copied</span>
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
      </section>

      {/* ─── BAND 2: QUICK UTILITY RAIL ────────────────────────────────────── */}
      <SubLinks />

      {/* ─── BAND 3: FLAGSHIP EXHIBITION PLATES (ASYMMETRIC 60/40 & 40/60) ─── */}
      <section id="selected-works" className="pad-x flex flex-col gap-16 py-16 md:gap-24 md:py-24">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              Featured Exhibition
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal leading-none tracking-tight text-foreground sm:text-5xl">
              Flagship Engineering Works
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
          >
            <span>Browse Full Archive (12)</span>
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Plate 01: KELIR (60% Visual / 40% Editorial Spec) */}
        <article className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <Link
            href="/projects/kelir"
            className="group relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-card lg:col-span-7"
          >
            <Image
              src="/images/projects/kelir.png"
              alt="Kelir 3D spatial Pendopo diorama showcasing five Indonesian cultural heritage artifacts"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </Link>

          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
              <span>01 / COMPETITION PROJECT</span>
              <span>2026</span>
            </div>

            <div>
              <h3 className="font-serif text-4xl font-normal leading-tight text-foreground sm:text-5xl">
                Kelir{" "}
                <span className="font-sans text-xl text-muted-foreground sm:text-2xl">
                  ꦏꦼꦭꦶꦂ
                </span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Procedural 3D WebGL exhibition mapping five Indonesian heritage artifacts (keris, gamelan saron, batik, joglo, and wayang kulit) into five spatial rooms with CAD anatomy inspection, local 21-point MediaPipe hand gestures, 86 Hanacaraka characters, and the Pamomong Nusantara AI agent.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {["Svelte 5", "Three.js WebGL", "MediaPipe Hands", "Gemini + BM25", "Offline PWA"].map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/projects/kelir"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <span>Read Case Study</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
              <a
                href="https://kelir-phi.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border bg-card px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              >
                <span>Live Demo</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://github.com/xFalzz/kelir"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border bg-card px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              >
                <Code2 aria-hidden="true" className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </article>

        {/* Plate 02: VERDARA (Reversed 40% Editorial Spec / 60% Visual) */}
        <article className="grid grid-cols-1 gap-8 border-t border-border pt-16 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pt-24">
          <div className="order-2 flex flex-col gap-5 lg:order-1 lg:col-span-5">
            <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
              <span>02 / META GLOBAL AI HACKATHON</span>
              <span>2026</span>
            </div>

            <div>
              <h3 className="font-serif text-4xl font-normal leading-tight text-foreground sm:text-5xl">
                Verdara
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Built for the Meta Global AI Hackathon by Cerebral Valley. Verdara renders residential plots as an interactive 3D living eco-town, combining Meta SAM 3.1 spatial segmentation, ERAG physics calibration across 105+ countries, and three Meta AI specialists to estimate solar, rainwater, and recycling savings.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {["Meta SAM 3.1", "Meta AI", "Three.js", "Next.js 15", "105+ Countries"].map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/projects/verdara"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <span>Read Case Study</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
              <a
                href="https://verdaraa.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border bg-card px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              >
                <span>Live Demo</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://github.com/xFalzz/verdara"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border bg-card px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              >
                <Code2 aria-hidden="true" className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <Link
            href="/projects/verdara"
            className="group relative order-1 aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-card lg:order-2 lg:col-span-7"
          >
            <Image
              src="/images/projects/verdara.png"
              alt="Verdara 3D living eco-town interface with Meta SAM 3.1 spatial segmentation"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </Link>
        </article>
      </section>

      {/* ─── BAND 4: INTERACTIVE SELECTED WORKS INDEX ──────────────────────── */}
      <section className="pad-x border-t border-border py-16 md:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              Works Index
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal leading-none text-foreground sm:text-5xl">
              Selected Platforms &amp; Systems
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Hover or focus a row on desktop to inspect the preview frame, or open any project directly.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Index Rows */}
          <div className="flex flex-col border-t border-border lg:col-span-7">
            {INDEX_WORKS.map((work, idx) => {
              const isSelected = activeIndex === idx;
              const rowClass = `group flex min-h-[76px] flex-col justify-between gap-2 border-b border-border py-5 transition-colors sm:flex-row sm:items-center ${
                isSelected ? "bg-muted/60 px-3 -mx-3 rounded-md" : "hover:bg-muted/40"
              }`;

              const inner = (
                <>
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-muted-foreground">
                      {work.index}
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl font-normal text-foreground sm:text-3xl">
                        {work.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {work.context}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4 pl-8 sm:justify-end sm:pl-0">
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {work.year}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                    />
                  </div>
                </>
              );

              if (work.external) {
                return (
                  <a
                    key={work.index}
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
              }

              return (
                <Link
                  key={work.index}
                  href={work.href}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className={rowClass}
                >
                  {inner}
                </Link>
              );
            })}
          </div>

          {/* Sticky Editorial Preview Frame (Desktop) */}
          <div className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block">
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-muted">
                {activeWork.image ? (
                  <Image
                    src={activeWork.image}
                    alt={`${activeWork.name} preview`}
                    fill
                    sizes="36vw"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between bg-neutral-950 p-6 font-mono text-xs text-neutral-100">
                    <div className="flex items-center justify-between border-b border-neutral-800 pb-3 text-neutral-400">
                      <span>nawfal-ui v5.3.2</span>
                      <span>56 Components</span>
                    </div>
                    <div className="my-auto space-y-2">
                      <p className="text-neutral-400">$ npx nawfal-ui@latest init</p>
                      <p className="text-neutral-200">$ npx nawfal-ui add voice-orb-visualizer --vue</p>
                      <p className="text-neutral-200">$ npx nawfal-ui add spotlight-bento-grid --html</p>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-neutral-400">
                      <span>TSX / JSX / Vue / HTML</span>
                      <span>MIT License</span>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex flex-col gap-2 p-5">
                <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                  <span>{activeWork.index} / {activeWork.year}</span>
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

      {/* ─── BAND 5: LIVE CRAFT STRIP (NAWFAL UI KIT SPECIMEN) ─────────────── */}
      <section className="pad-x border-t border-border bg-card py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col gap-4 lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              Open Source Engineering
            </p>
            <h2 className="font-serif text-4xl font-normal leading-[1.02] text-foreground sm:text-5xl">
              Nawfal UI Kit: built to be owned, not rented.
            </h2>
            <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
              56 monochrome React components and a CLI tool exporting clean source code to TypeScript, JavaScript, Vue 3, or Vanilla HTML. Inspect geometry live before installing.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/components"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <span>Open 56-Component Studio</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                href="/projects/nawfal-ui"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                <span>Architecture Notes</span>
              </Link>
            </div>
          </div>

          {/* Interactive Specimen Control */}
          <div className="flex flex-col gap-4 rounded-xl border border-border bg-background p-5 sm:p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
              <span className="font-mono text-xs font-medium text-foreground">
                Live Radius Token Preview
              </span>
              <div role="group" aria-label="Choose preview border radius" className="flex items-center gap-1.5">
                {[0, 8, 16].map((r) => (
                  <button
                    key={r}
                    type="button"
                    aria-pressed={previewRadius === r}
                    onClick={() => setPreviewRadius(r)}
                    className={`min-h-[36px] min-w-[44px] rounded border px-2.5 font-mono text-xs transition-colors ${
                      previewRadius === r
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {r}px
                  </button>
                ))}
              </div>
            </div>

            <div
              style={{ borderRadius: `${previewRadius}px` }}
              className="flex flex-col gap-3 border border-border bg-card p-5 transition-all duration-200"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-foreground">
                  nawfal-ui@5.3.2
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  radius: {previewRadius}px
                </span>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Source code drops directly into <code className="text-foreground">components/uikit/</code> with zero compiled wrapper lock-in.
              </p>
              <button
                type="button"
                onClick={handleCopyCli}
                aria-label="Copy CLI command npx nawfal-ui@latest init"
                style={{ borderRadius: `${Math.max(4, previewRadius - 4)}px` }}
                className="flex min-h-[44px] w-full items-center justify-between border border-border bg-background px-3.5 py-2 font-mono text-xs text-foreground transition-colors hover:bg-muted"
              >
                <span className="flex items-center gap-2 truncate">
                  <Terminal aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  <span className="truncate">npx nawfal-ui@latest init</span>
                </span>
                <span className="shrink-0 text-muted-foreground">
                  {copiedCli ? (
                    <Check aria-hidden="true" className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-500" />
                  ) : (
                    <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── BAND 6: STICKY CREDENTIALS & 2026 ENGINEERING STACK ───────────── */}
      <section className="pad-x border-t border-border py-16 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Sticky Left Heading */}
          <div className="flex flex-col gap-5 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              Background &amp; Capabilities
            </p>
            <h2 className="font-serif text-4xl font-normal leading-[1.02] text-foreground sm:text-5xl">
              Systems, Credentials &amp; 2026 Stack.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              Combining a multimedia foundation with fullstack systems engineering, 3D WebGL graphics, and applied AI workflows.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border bg-card px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              >
                <span>Full Biography</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/certificate"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border bg-card px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              >
                <span>58 Verified Certificates</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/chat"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-border bg-card px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              >
                <span>Ask Portfolio AI</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Scrolling Right Column: Experience + Grouped Stack */}
          <div className="flex flex-col gap-12 lg:col-span-7">
            <div>
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                Experience &amp; Education
              </h3>
              <div className="flex flex-col border-t border-border">
                {TIMELINE.map((item) => (
                  <div
                    key={item.role}
                    className="flex flex-col justify-between gap-1 border-b border-border py-4 sm:flex-row sm:items-baseline"
                  >
                    <div>
                      <p className="text-sm font-semibold text-foreground sm:text-base">
                        {item.role}
                      </p>
                      <p className="text-xs text-muted-foreground sm:text-sm">
                        {item.org}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-muted-foreground shrink-0">
                      {item.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                Core Engineering Stack
              </h3>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {STACK_GROUPS.map((group) => (
                  <div
                    key={group.title}
                    className="flex flex-col gap-3 border-t border-border pt-4"
                  >
                    <h4 className="text-sm font-semibold text-foreground">
                      {group.title}
                    </h4>
                    <ul className="flex flex-col gap-1.5">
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
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
