"use client";

import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";
import { TbBrandInstagram, TbBrandTwitter, TbBrandYoutube } from "react-icons/tb";

import BTKP from "@/public/images/logos/BTKP.jpeg";
import UBSI from "@/public/images/logos/UBSI.jpeg";
import MicrosoftLogo from "@/public/images/logos/microsoft.svg";
import { Inspiration } from "@/lib/constants";
import { openCalMeeting } from "@/lib/cal";
import {
  KineticLineReveal,
  ScrollRevealGroup,
  ScrollScrubStatement,
} from "@/components/motion/kinetic-scroll";

interface TimelineEntry {
  org: string;
  role: string;
  period: string;
  detail: string;
  logo?: StaticImageData;
  monogram?: string;
}

const EXPERIENCE: TimelineEntry[] = [
  {
    org: "Fiverr",
    role: "Freelance Web Developer · Remote",
    period: "Nov 2025 - Present",
    detail:
      "Delivering fullstack web applications, custom React/Next.js interfaces, and clean design systems for clients.",
    monogram: "FV",
  },
  {
    org: "Microsoft Elevate Training Center",
    role: "AI Engineering Apprenticeship · Remote",
    period: "Oct 2025 - Mar 2026 · 6 mos",
    detail:
      "Applied engineering track focused on Generative AI on Azure, Microsoft Fabric, and intelligent enterprise workflows.",
    logo: MicrosoftLogo,
  },
  {
    org: "Balai Teknologi Komunikasi Pendidikan DIY",
    role: "Multimedia Intern · On-site",
    period: "Mar 2024 - Aug 2024 · 6 mos",
    detail:
      "Produced visual assets, motion graphics, and interactive digital educational media for regional learning programs.",
    logo: BTKP,
  },
  {
    org: "Kopvie Film Community",
    role: "Video Editor & Second Cameraman · Hybrid",
    period: "Sep 2023 - Jun 2024 · 10 mos",
    detail:
      "Handled narrative pacing, cinematography framing, and post-production workflows that inform my web motion craft.",
    monogram: "KF",
  },
];

const EDUCATION: TimelineEntry[] = [
  {
    org: "Universitas Bina Sarana Informatika",
    role: "Bachelor of Science, Information Systems",
    period: "2025 - 2029 · GPA 3.89 / 4.00",
    detail:
      "Focused on software architecture, database systems, web development, and applied AI engineering.",
    logo: UBSI,
  },
  {
    org: "SMK Negeri 2 Sewon",
    role: "Multimedia Engineering",
    period: "Jul 2022 - May 2025",
    detail:
      "Built a multidisciplinary foundation across visual design, typography, 3D pipelines, and digital production.",
    monogram: "S2",
  },
];

const METRICS = [
  { label: "Academic GPA", value: "3.89 / 4.00" },
  { label: "Verified Credentials", value: "58 Certs & Awards" },
  { label: "Shipped Archive", value: "13 Projects" },
  { label: "Open Source UI Kit", value: "56 Components" },
];

export default function AboutKinetic() {
  return (
    <section id="about" className="flex w-full flex-col bg-background text-foreground">
      {/* Clean Header */}
      <header className="border-b border-border/80">
        <div className="pad-x grid grid-cols-1 gap-10 py-14 md:py-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              About
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.4rem,5.8vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-foreground">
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

          <div className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 lg:col-span-5">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-border bg-muted">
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
                <p className="font-display text-sm font-semibold text-foreground">
                  Nawfal Irfan Ramadhan
                </p>
                <p className="text-xs text-muted-foreground">
                  Information Systems · GPA 3.89 / 4.00
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Combining a multimedia background with fullstack engineering to craft scalable web systems, procedural 3D WebGL interfaces, and grounded AI applications.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => openCalMeeting()}
                className="kinetic-press inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground hover:opacity-90"
              >
                <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
                <span>Book a Meeting</span>
              </button>
              <a
                href="https://www.linkedin.com/in/nawfal-irfan/"
                target="_blank"
                rel="noopener noreferrer"
                className="kinetic-press inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-border bg-background px-4 py-2 text-xs font-medium text-foreground hover:bg-muted"
              >
                <span>LinkedIn</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
              <Link
                href="/certificate"
                className="kinetic-press inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-border bg-background px-4 py-2 text-xs font-medium text-foreground hover:bg-muted"
              >
                <span>58 Certs</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Metrics Strip */}
      <div className="grid grid-cols-2 border-b border-border/80 bg-card/60 sm:grid-cols-4">
        {METRICS.map((m, idx) => (
          <div
            key={m.label}
            className={`pad-x flex flex-col gap-1 py-6 ${
              idx % 2 === 1 ? "border-l border-border/80" : ""
            } ${idx >= 2 ? "border-t border-border/80 sm:border-l sm:border-t-0" : ""}`}
          >
            <span className="font-mono text-[11px] text-muted-foreground">
              {m.label}
            </span>
            <span className="font-display text-lg font-semibold tabular-nums text-foreground sm:text-xl">
              {m.value}
            </span>
          </div>
        ))}
      </div>

      {/* Scroll-Scrubbed Philosophy */}
      <div className="pad-x border-b border-border/80 py-20 md:py-28">
        <div className="mx-auto max-w-4xl">
          <ScrollScrubStatement
            eyebrow="Approach"
            text="I do not just assemble components. I design end-to-end systems where visual discipline, scroll choreography, and backend reliability reinforce each other."
          />
        </div>
      </div>

      {/* Experience */}
      <div className="pad-x border-b border-border/80 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              Career
            </p>
            <KineticLineReveal>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
                Experience
              </h2>
            </KineticLineReveal>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Freelance client builds, applied AI apprenticeship, and multimedia production.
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
                    <span className="font-display text-sm font-semibold text-foreground">
                      {item.monogram}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {item.org}
                    </h3>
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-foreground/80">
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

      {/* Education */}
      <div className="pad-x border-b border-border/80 py-16 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              Academic
            </p>
            <KineticLineReveal>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
                Education
              </h2>
            </KineticLineReveal>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Information Systems study combined with multimedia foundations.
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
                      <span className="font-display text-sm font-semibold text-foreground">
                        {item.monogram}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    {item.period}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {item.org}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-foreground/80">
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

      {/* Inspirations */}
      <div className="pad-x py-16 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              Influences
            </p>
            <KineticLineReveal>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
                Inspiration
              </h2>
            </KineticLineReveal>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Engineers and creators who shaped my craft.
            </p>
          </div>

          <ScrollRevealGroup className="flex flex-wrap content-start gap-2.5 lg:col-span-8">
            {Inspiration.map((inspo, index) => (
              <div
                key={index}
                data-reveal-item
                className="flex min-h-[42px] items-center gap-x-2.5 rounded-lg border border-border bg-card px-3.5 py-2 text-foreground"
              >
                <span className="font-display text-xs font-medium sm:text-sm">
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
