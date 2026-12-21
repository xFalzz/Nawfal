import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Code2, Layers, Terminal } from "lucide-react";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/lib/case-studies";
import {
  KineticLineReveal,
  ScrollParallaxPlate,
  ScrollRevealGroup,
} from "@/components/motion/kinetic-scroll";

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const study = getCaseStudyBySlug(params.slug);
  if (!study) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: `${study.title} Case Study`,
    description: study.summary,
    alternates: {
      canonical: `/projects/${study.slug}`,
    },
    openGraph: {
      title: `${study.title} | Case Study by Nawfal Irfan Ramadhan`,
      description: study.summary,
      url: `https://nawfal.site/projects/${study.slug}`,
      images: study.image
        ? [{ url: study.image, alt: study.imageAlt }]
        : undefined,
    },
  };
}

export default function CaseStudyPage({
  params,
}: {
  params: { slug: string };
}) {
  const study = getCaseStudyBySlug(params.slug);
  if (!study) notFound();

  const currentIndex = CASE_STUDIES.findIndex((s) => s.slug === study.slug);
  const prevStudy =
    CASE_STUDIES[(currentIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length];
  const nextStudy = CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length];

  return (
    <article className="flex w-full flex-col bg-background text-foreground">
      {/* Top Breadcrumb Rail */}
      <div className="pad-x flex items-center justify-between gap-3 border-b border-border py-3.5">
        <Link
          href="/projects"
          className="kinetic-press inline-flex min-h-[40px] items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
          <span>Back to All Projects</span>
        </Link>
        <span className="font-mono text-xs tabular-nums text-muted-foreground">
          Case Study {study.index} / {String(CASE_STUDIES.length).padStart(2, "0")}
        </span>
      </div>

      {/* Clean Header */}
      <header className="border-b border-border/80">
        <div className="pad-x grid grid-cols-1 gap-8 py-14 md:py-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs text-muted-foreground">
              {study.context} · {study.year}
            </p>
            <h1 className="mt-3 font-sans text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-foreground">
              <KineticLineReveal immediate>
                <span className="inline-block">
                  {study.title}
                  {study.nativeScript && (
                    <span className="ml-4 font-sans text-2xl font-normal text-muted-foreground sm:text-3xl">
                      {study.nativeScript}
                    </span>
                  )}
                </span>
              </KineticLineReveal>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {study.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 lg:col-span-4 lg:justify-end">
            {study.liveUrl && (
              <a
                href={study.liveUrl}
                target={
                  study.liveUrl.startsWith("https://nawfal.site")
                    ? "_self"
                    : "_blank"
                }
                rel={
                  study.liveUrl.startsWith("https://nawfal.site")
                    ? undefined
                    : "noopener noreferrer"
                }
                className="kinetic-press inline-flex min-h-[44px] items-center gap-2 rounded-md bg-primary px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-wide text-primary-foreground hover:opacity-90"
              >
                <span>Open Live Project</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            )}
            {study.repoUrl && (
              <a
                href={study.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`kinetic-press inline-flex min-h-[44px] items-center gap-2 rounded-md px-4 py-2.5 text-xs font-medium ${
                  study.liveUrl
                    ? "border border-border bg-card text-foreground hover:bg-muted"
                    : "bg-primary font-sans font-semibold uppercase tracking-wide text-primary-foreground hover:opacity-90"
                }`}
              >
                <Code2 aria-hidden="true" className="h-4 w-4" />
                <span>Source Code</span>
              </a>
            )}
            {study.extraUrl && (
              <a
                href={study.extraUrl.href}
                target="_blank"
                rel="noopener noreferrer"
                className="kinetic-press inline-flex min-h-[44px] items-center gap-2 rounded-md border border-border bg-card px-4 py-2.5 text-xs font-medium text-foreground hover:bg-muted"
              >
                <span>{study.extraUrl.label}</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Metadata Strip */}
      <div className="grid grid-cols-2 border-b border-border bg-card sm:grid-cols-4">
        {study.highlights.map((item, idx) => (
          <div
            key={item.label}
            className={`pad-x flex flex-col gap-1 py-5 ${
              idx % 2 === 1 ? "border-l border-border" : ""
            } ${idx >= 2 ? "border-t border-border sm:border-l sm:border-t-0" : ""}`}
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              {item.label}
            </span>
            <span className="font-sans text-sm font-bold text-foreground sm:text-base">
              {item.value}
            </span>
          </div>
        ))}
      </div>

      {/* Exhibition Visual Plate with Scroll Parallax */}
      <section className="pad-x py-10 md:py-16">
        {study.image ? (
          <ScrollParallaxPlate className="aspect-[16/9] w-full rounded-xl border border-border bg-card">
            <Image
              src={study.image}
              alt={study.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 84vw"
              className="object-cover object-top"
            />
          </ScrollParallaxPlate>
        ) : (
          <div className="grid grid-cols-1 gap-6 rounded-xl border border-border bg-card p-6 md:grid-cols-2 md:p-10">
            <div className="flex flex-col justify-between gap-4">
              <div className="inline-flex w-fit items-center gap-2 rounded border border-border bg-background px-2.5 py-1 font-mono text-xs text-foreground">
                <Layers aria-hidden="true" className="h-3.5 w-3.5" />
                <span>92 Source-Owned Primitives</span>
              </div>
              <div>
                <h2 className="font-sans text-3xl font-bold uppercase tracking-[-0.03em] text-foreground sm:text-4xl">
                  Copy into your repo. Own every line.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Export directly to React TypeScript, React JavaScript, Vue 3 SFC, or Vanilla HTML + Tailwind from the live studio workbench.
                </p>
              </div>
              <Link
                href="/components"
                className="kinetic-press inline-flex min-h-[44px] w-fit items-center gap-2 rounded-md bg-primary px-4 py-2 font-sans text-xs font-semibold uppercase tracking-wide text-primary-foreground hover:opacity-90"
              >
                <span>Open Interactive Workbench</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="flex flex-col justify-center rounded-lg border border-border bg-neutral-950 p-5 font-mono text-xs leading-relaxed text-neutral-100">
              <div className="mb-3 flex items-center gap-2 border-b border-neutral-800 pb-2 text-neutral-400">
                <Terminal aria-hidden="true" className="h-3.5 w-3.5" />
                <span>CLI Distribution Flow</span>
              </div>
              <pre className="overflow-x-auto text-[11px] leading-6 sm:text-xs">
                <code>{`# Initialize configuration
npx nawfal-ui@latest init

# Add components in your stack
npx nawfal-ui add ai-reasoning-accordion
npx nawfal-ui add voice-orb-visualizer --vue
npx nawfal-ui add spotlight-bento-grid --html`}</code>
              </pre>
            </div>
          </div>
        )}
      </section>

      {/* Problem & Solution Split */}
      <section className="pad-x border-t border-border py-12 md:py-16">
        <ScrollRevealGroup className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
          <div data-reveal-item className="rounded-xl border border-border bg-card p-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              The Problem
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-foreground sm:text-base">
              {study.problem}
            </p>
          </div>
          <div data-reveal-item className="rounded-xl border border-border bg-card p-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              Engineering Solution
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-foreground sm:text-base">
              {study.solution}
            </p>
          </div>
        </ScrollRevealGroup>
      </section>

      {/* Architecture & Stack Breakdown */}
      <section className="pad-x border-t border-border py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              Architecture
            </p>
            <KineticLineReveal>
              <h2 className="mt-2 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
                System Architecture
              </h2>
            </KineticLineReveal>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Role: <span className="font-medium text-foreground">{study.role}</span>
            </p>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {study.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <ScrollRevealGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
            {study.architecture.map((block, idx) => (
              <div
                key={block.title}
                data-reveal-item
                className="kinetic-card-lift flex flex-col gap-2 rounded-xl border border-border bg-card p-5"
              >
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  0{idx + 1}
                </span>
                <h3 className="font-sans text-base font-bold text-foreground">
                  {block.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {block.detail}
                </p>
              </div>
            ))}
          </ScrollRevealGroup>
        </div>
      </section>

      {/* Key Trade-Offs */}
      <section className="pad-x border-t border-border py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              Decisions
            </p>
            <KineticLineReveal>
              <h2 className="mt-2 font-sans text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
                Technical Trade-offs
              </h2>
            </KineticLineReveal>
          </div>
          <ScrollRevealGroup className="flex flex-col gap-4 lg:col-span-8">
            {study.tradeoffs.map((item) => (
              <div
                key={item}
                data-reveal-item
                className="rounded-lg border border-border bg-card p-4 pl-5 text-sm leading-relaxed text-foreground sm:text-base"
              >
                {item}
              </div>
            ))}
          </ScrollRevealGroup>
        </div>
      </section>

      {/* Previous / Next Case Study Navigation */}
      <section className="pad-x border-t border-border bg-card py-14 md:py-20">
        <div className="mb-8 flex items-center justify-between border-b border-border pb-4 font-mono text-xs text-muted-foreground">
          <Link
            href={`/projects/${prevStudy.slug}`}
            className="inline-flex min-h-[36px] items-center gap-1.5 hover:text-foreground"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Prev: {prevStudy.title}</span>
          </Link>
          <span className="tabular-nums">
            {study.index} / {String(CASE_STUDIES.length).padStart(2, "0")}
          </span>
        </div>

        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          Next Case Study
        </p>
        <Link
          href={`/projects/${nextStudy.slug}`}
          className="group mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <h2 className="font-sans text-3xl font-bold uppercase tracking-[-0.035em] text-foreground transition-opacity group-hover:opacity-75 sm:text-5xl lg:text-6xl">
              {nextStudy.title}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              {nextStudy.subtitle}
            </p>
          </div>
          <span className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-wider text-foreground">
            <span>Read Case Study</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </Link>
      </section>
    </article>
  );
}
