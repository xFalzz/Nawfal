"use client";

import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TbBrandInstagram, TbBrandTwitter, TbBrandYoutube } from "react-icons/tb";

import BTKP from "@/public/images/logos/BTKP.jpeg";
import UBSI from "@/public/images/logos/UBSI.jpeg";
import MicrosoftLogo from "@/public/images/logos/microsoft.svg";
import { Inspiration } from "@/lib/constants";
import {
  KineticLineReveal,
  ScrollRevealGroup,
  ScrollScrubStatement,
} from "@/components/motion/kinetic-scroll";

interface TimelineEntry {
  index: string;
  org: string;
  role: string;
  period: string;
  detail: string;
  logo?: StaticImageData;
  monogram?: string;
}

const EXPERIENCE: TimelineEntry[] = [
  {
    index: "01",
    org: "Fiverr",
    role: "Freelance Web Developer · Remote",
    period: "Nov 2025 - Present",
    detail:
      "Delivering production fullstack web applications, custom React/Next.js interfaces, and modern monochrome design systems for clients.",
    monogram: "FV",
  },
  {
    index: "02",
    org: "Microsoft Elevate Training Center",
    role: "AI Engineering Apprenticeship · Remote",
    period: "Oct 2025 - Mar 2026 · 6 mos",
    detail:
      "Intensive applied engineering track focused on Generative AI on Azure, Microsoft Fabric, and intelligent enterprise workflows.",
    logo: MicrosoftLogo,
  },
  {
    index: "03",
    org: "Balai Teknologi Komunikasi Pendidikan DIY",
    role: "Multimedia Intern · On-site",
    period: "Mar 2024 - Aug 2024 · 6 mos",
    detail:
      "Produced visual assets, motion graphics, and interactive digital educational media for regional education technology initiatives.",
    logo: BTKP,
  },
  {
    index: "04",
    org: "Kopvie Film Community",
    role: "Video Editor & Second Cameraman · Hybrid",
    period: "Sep 2023 - Jun 2024 · 10 mos",
    detail:
      "Handled narrative pacing, cinematography framing, and post-production workflows that shape my motion and visual rhythm on the web.",
    monogram: "KF",
  },
];

const EDUCATION: TimelineEntry[] = [
  {
    index: "01",
    org: "Universitas Bina Sarana Informatika",
    role: "Bachelor of Science, Information Systems",
    period: "2025 - 2029 · GPA 3.78 / 4.00",
    detail:
      "Focused on software architecture, systems analysis, databases, AI applications, and UI/UX engineering.",
    logo: UBSI,
  },
  {
    index: "02",
    org: "SMK Negeri 2 Sewon",
    role: "Multimedia Engineering",
    period: "Jul 2022 - May 2025",
    detail:
      "Built a multidisciplinary foundation across visual design, typography, 3D pipelines, and interactive digital production.",
    monogram: "S2",
  },
];

const METRICS = [
  { label: "Academic GPA", value: "3.78 / 4.00" },
  { label: "Verified Credentials", value: "58 Certs & Awards" },
  { label: "Shipped Archive", value: "13 Projects" },
  { label: "Open Source UI Kit", value: "56 Components" },
];

export default function AboutKinetic() {
  return (
    <section id="about" className="flex w-full flex-col bg-background text-foreground">
      {/* Header Band */}
      <header className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="kinetic-grid-bg pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_80%)]"
        />
        <div className="pad-x relative z-10 grid grid-cols-1 gap-10 py-12 md:py-16 lg:grid-cols-12 lg:items-end lg:py-20">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              01 // Biography &amp; Profile
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.4rem,6vw,5rem)] font-bold uppercase leading-[0.94] tracking-[-0.04em] text-foreground">
              <KineticLineReveal immediate>
                <span className="block">Software Engineer</span>
              </KineticLineReveal>
              <KineticLineReveal immediate delay={0.08}>
                <span className="block text-muted-foreground">
                  Building Fullstack &amp; Spatial AI.
                </span>
              </KineticLineReveal>
            </h1>
          </div>

          <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6 lg:col-span-5">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
                <Image
                  src="/images/falz.jpg"
                  alt="Nawfal Irfan Ramadhan"
                  fill
                  priority
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-foreground">
                  Nawfal Irfan Ramadhan
                </p>
                <p className="font-mono text-xs text-muted-foreground">
                  Yogyakarta, Indonesia
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Combining a multimedia foundation with modern fullstack engineering to ship scalable web applications, procedural 3D WebGL experiences, and grounded AI products.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href="https://www.linkedin.com/in/nawfal-irfan/"
                target="_blank"
                rel="noopener noreferrer"
                className="kinetic-press inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-primary px-4 py-2 font-display text-xs font-semibold uppercase tracking-wide text-primary-foreground hover:opacity-90"
              >
                <span>LinkedIn</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
              <Link
                href="/certificate"
                className="kinetic-press inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-border bg-background px-4 py-2 font-mono text-xs uppercase tracking-wider text-foreground hover:bg-muted"
              >
                <span>58 Credentials</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Metrics Strip */}
      <div className="grid grid-cols-2 border-b border-border bg-card sm:grid-cols-4">
        {METRICS.map((m, idx) => (
          <div
            key={m.label}
            className={`pad-x flex flex-col gap-1 py-5 ${
              idx % 2 === 1 ? "border-l border-border" : ""
            } ${idx >= 2 ? "border-t border-border sm:border-l sm:border-t-0" : ""}`}
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              {m.label}
            </span>
            <span className="font-display text-lg font-bold tabular-nums tracking-tight text-foreground sm:text-xl">
              {m.value}
            </span>
          </div>
        ))}
      </div>

      {/* Scroll-Scrubbed Philosophy Band */}
      <div className="pad-x border-b border-border py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <ScrollScrubStatement
            eyebrow="02 // Approach"
            text="I do not just assemble components. I design end-to-end systems where visual discipline, scroll choreography, and backend reliability reinforce each other."
          />
        </div>
      </div>

      {/* Chapter 03: Experience Timeline */}
      <div className="pad-x border-b border-border py-16 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              03 // Career Track
            </p>
            <KineticLineReveal>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-foreground sm:text-4xl">
                Experience
              </h2>
            </KineticLineReveal>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Freelance client builds, applied AI apprenticeship, and multimedia production work.
            </p>
          </div>

          <ScrollRevealGroup className="flex flex-col gap-4 lg:col-span-8">
            {EXPERIENCE.map((item) => (
              <div
                key={item.org}
                data-reveal-item
                className="kinetic-card-lift flex flex-col gap-4 rounded-xl border border-border bg-card p-5 sm:flex-row sm:items-start sm:p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-background p-2">
                  {item.logo ? (
                    <Image
                      src={item.logo}
                      alt={item.org}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <span className="font-display text-sm font-bold tracking-tight text-foreground">
                      {item.monogram}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold tracking-tight text-foreground">
                      {item.org}
                    </h3>
                    <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                      {item.period}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-foreground/80">
                    {item.role}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </ScrollRevealGroup>
        </div>
      </div>

      {/* Chapter 04: Education */}
      <div className="pad-x border-b border-border py-16 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              04 // Academic
            </p>
            <KineticLineReveal>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-foreground sm:text-4xl">
                Education
              </h2>
            </KineticLineReveal>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Formal Information Systems engineering combined with hands-on multimedia craft.
            </p>
          </div>

          <ScrollRevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {EDUCATION.map((item) => (
              <div
                key={item.org}
                data-reveal-item
                className="kinetic-card-lift flex flex-col justify-between gap-4 rounded-xl border border-border bg-card p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-background p-2">
                    {item.logo ? (
                      <Image
                        src={item.logo}
                        alt={item.org}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <span className="font-display text-sm font-bold tracking-tight text-foreground">
                        {item.monogram}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                    {item.period}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold tracking-tight text-foreground">
                    {item.org}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-foreground/80">
                    {item.role}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </ScrollRevealGroup>
        </div>
      </div>

      {/* Chapter 05: Inspirations & Influences */}
      <div className="pad-x py-16 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              05 // Influences
            </p>
            <KineticLineReveal>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-foreground sm:text-4xl">
                Inspiration
              </h2>
            </KineticLineReveal>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Engineers, creators, and thinkers who shaped my craft in software, design systems, and life.
            </p>
          </div>

          <ScrollRevealGroup className="flex flex-wrap content-start gap-2.5 lg:col-span-8">
            {Inspiration.map((inspo, index) => (
              <div
                key={index}
                data-reveal-item
                className="flex min-h-[42px] items-center gap-x-2.5 rounded-lg border border-border bg-card px-3.5 py-2 text-foreground"
              >
                <span className="font-display text-xs font-semibold sm:text-sm">
                  {inspo.name}
                </span>
                <div className="flex items-center gap-x-2 border-l border-border pl-2.5">
                  {inspo.twitter && (
                    <a
                      href={`https://twitter.com/${inspo.twitter}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${inspo.name} on X`}
                    >
                      <TbBrandTwitter
                        size={14}
                        className="text-muted-foreground transition-colors hover:text-foreground"
                      />
                    </a>
                  )}
                  {inspo.youtube && (
                    <a
                      href={`https://youtube.com/${inspo.youtube}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${inspo.name} on YouTube`}
                    >
                      <TbBrandYoutube
                        size={14}
                        className="text-muted-foreground transition-colors hover:text-foreground"
                      />
                    </a>
                  )}
                  {inspo.instagram && (
                    <a
                      href={`https://instagram.com/${inspo.instagram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${inspo.name} on Instagram`}
                    >
                      <TbBrandInstagram
                        size={14}
                        className="text-muted-foreground transition-colors hover:text-foreground"
                      />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </ScrollRevealGroup>
        </div>
      </div>
    </section>
  );
}
