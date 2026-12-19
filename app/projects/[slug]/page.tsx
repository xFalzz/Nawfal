import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Code2, Layers, Terminal } from "lucide-react";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/lib/case-studies";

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
      images: study.image ? [{ url: study.image, alt: study.imageAlt }] : undefined,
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
  const nextStudy = CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length];

  return (
    <article className="flex w-full flex-col bg-background text-foreground">
      {/* Top Breadcrumb Rail */}
      <div className="pad-x border-b py-4">
        <Link
          href="/projects"
          className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
          <span>Back to All Projects</span>
        </Link>
      </div>

      {/* Editorial Header */}
      <header className="pad-x py-10 md:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              {study.index} / {study.context} ({study.year})
            </p>
            <h1 className="mt-3 font-serif text-5xl font-normal leading-[0.96] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              {study.title}
              {study.nativeScript && (
                <span className="ml-4 font-sans text-2xl font-normal text-muted-foreground sm:text-3xl">
                  {study.nativeScript}
                </span>
              )}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {study.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <a
              href={study.liveUrl}
              target={study.liveUrl.startsWith("https://nawfal.site") ? "_self" : "_blank"}
              rel={study.liveUrl.startsWith("https://nawfal.site") ? undefined : "noopener noreferrer"}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <span>Open Live Project</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <a
              href={study.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <Code2 aria-hidden="true" className="h-4 w-4" />
              <span>Source Code</span>
            </a>
            {study.extraUrl && (
              <a
                href={study.extraUrl.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                <span>{study.extraUrl.label}</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Metadata Strip */}
      <div className="grid grid-cols-2 border-y sm:grid-cols-4">
        {study.highlights.map((item, idx) => (
          <div
            key={item.label}
            className={`pad-x flex flex-col gap-1 py-5 ${
              idx % 2 === 1 ? "border-l" : ""
            } ${idx >= 2 ? "border-t sm:border-t-0 sm:border-l" : ""}`}
          >
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              {item.label}
            </span>
            <span className="text-sm font-semibold text-foreground sm:text-base">
              {item.value}
            </span>
          </div>
        ))}
      </div>

      {/* Exhibition Visual Plate */}
      <section className="pad-x py-10 md:py-14">
        {study.image ? (
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-border bg-card">
            <Image
              src={study.image}
              alt={study.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 84vw"
              className="object-cover object-top"
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 rounded-xl border border-border bg-card p-6 md:grid-cols-2 md:p-10">
            <div className="flex flex-col justify-between gap-4">
              <div className="inline-flex w-fit items-center gap-2 rounded border border-border bg-muted px-2.5 py-1 font-mono text-xs text-foreground">
                <Layers aria-hidden="true" className="h-3.5 w-3.5" />
                <span>56 Source-Owned Primitives</span>
              </div>
              <div>
                <h2 className="font-serif text-3xl text-foreground sm:text-4xl">
                  Copy into your repo. Own every line.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Export directly to React TypeScript, React JavaScript, Vue 3 SFC, or Vanilla HTML + Tailwind from the live studio workbench.
                </p>
              </div>
              <Link
                href="/components"
                className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-md bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <span>Open Interactive Workbench</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="flex flex-col justify-center rounded-lg border border-border bg-background p-5 font-mono text-xs leading-relaxed text-foreground">
              <div className="mb-3 flex items-center gap-2 border-b border-border pb-2 text-muted-foreground">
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
      <section className="pad-x border-t py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              The Problem
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground">
              {study.problem}
            </p>
          </div>
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              Engineering Solution
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground">
              {study.solution}
            </p>
          </div>
        </div>
      </section>

      {/* Architecture & Stack Breakdown */}
      <section className="pad-x border-t py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-serif text-3xl text-foreground sm:text-4xl">
              System Architecture
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Role: <span className="font-medium text-foreground">{study.role}</span>
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {study.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-border bg-card px-2.5 py-1 font-mono text-xs text-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
            {study.architecture.map((block, idx) => (
              <div
                key={block.title}
                className="flex flex-col gap-2 border-t border-border pt-4"
              >
                <span className="font-mono text-xs text-muted-foreground">
                  0{idx + 1}
                </span>
                <h3 className="text-base font-semibold text-foreground">
                  {block.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {block.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Trade-Offs */}
      <section className="pad-x border-t py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-serif text-3xl text-foreground sm:text-4xl">
              Design &amp; Technical Trade-offs
            </h2>
          </div>
          <ul className="flex flex-col gap-4 lg:col-span-8">
            {study.tradeoffs.map((item) => (
              <li
                key={item}
                className="border-l-2 border-foreground/30 pl-4 text-sm leading-relaxed text-foreground sm:text-base"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Next Case Study Navigation */}
      <section className="pad-x border-t py-12 md:py-16">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          Next Case Study
        </p>
        <Link
          href={`/projects/${nextStudy.slug}`}
          className="group mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <h2 className="font-serif text-4xl text-foreground transition-opacity group-hover:opacity-75 sm:text-6xl">
              {nextStudy.title}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              {nextStudy.subtitle}
            </p>
          </div>
          <span className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-wider text-foreground">
            <span>Read Case Study</span>
            <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </Link>
      </section>
    </article>
  );
}
