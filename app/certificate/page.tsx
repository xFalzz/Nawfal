import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CERTIFICATES, CERTIFICATE_CATEGORIES } from "@/lib/certificates";
import CertificateGrid from "@/components/doc/certificate/certificate-grid";
import { KineticLineReveal } from "@/components/motion/kinetic-scroll";

export const metadata: Metadata = {
  title: "Licenses & 58 Verified Certifications",
  description:
    "58 verified technical licenses, competition awards, and professional credentials earned by Nawfal Irfan Ramadhan across Microsoft Elevate AI, Google Cloud, IBM SkillsBuild, AWS, RevoU, Dicoding, and HIMASI.",
  keywords: [
    "Nawfal Irfan Ramadhan Certifications",
    "Microsoft Elevate Nawfal Irfan Ramadhan",
    "IBM SkillsBuild AI Agent Nawfal",
    "Google Cloud Nawfal Irfan",
    "RevoU Data Analytics Nawfal",
    "Juara 3 UI UX Design HIMASI Nawfal",
    "Dicoding Certificates Nawfal",
    "Nawfal Irfan Credentials",
    "Fullstack Certifications",
  ],
  alternates: {
    canonical: "/certificate",
  },
  openGraph: {
    title: "Licenses & 58 Verified Certifications | Nawfal Irfan Ramadhan",
    description:
      "58 verified technical credentials and competition awards earned by Nawfal Irfan Ramadhan from Microsoft, Google Cloud, IBM SkillsBuild, AWS, RevoU, and Dicoding.",
    url: "https://nawfal.site/certificate",
  },
};

export default function CertificatePage() {
  const issuerCount = CERTIFICATE_CATEGORIES.length - 1;
  const awardCount = CERTIFICATES.filter(
    (c) =>
      c.distinction === "Competition Award" ||
      c.distinction === "Competition Honor"
  ).length;
  const aiCloudCount = CERTIFICATES.filter(
    (c) =>
      c.domain === "AI & Machine Learning" || c.domain === "Cloud & DevOps"
  ).length;

  return (
    <section
      id="certificate"
      className="flex h-full w-full grow flex-col bg-background text-foreground"
    >
      {/* Editorial Header Matching /projects Architecture */}
      <header className="border-b border-border/80">
        <div className="pad-x grid grid-cols-1 gap-8 py-14 md:py-20 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.9fr)] lg:items-end lg:gap-12">
          <div className="flex flex-col gap-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              Verified Credentials · 2024 to 2026
            </p>
            <h1 className="font-sans text-[clamp(2.4rem,5.8vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-foreground">
              <KineticLineReveal immediate>
                <span className="block">Licenses &amp; Certifications</span>
              </KineticLineReveal>
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {CERTIFICATES.length} verified certificates, skill badges, and
              competition awards earned across AI engineering, cloud
              infrastructure, data analytics, UI/UX design, and cybersecurity
              from Microsoft, Google Cloud, IBM SkillsBuild, AWS, RevoU,
              Dicoding, and HIMASI.
            </p>
          </div>

          {/* Verified Quantitative Ledger (100% computed from CERTIFICATES) */}
          <div className="flex flex-col gap-4 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <dl className="grid grid-cols-3 gap-4">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  Verified
                </dt>
                <dd className="mt-1 font-sans text-2xl font-semibold tabular-nums tracking-tight text-foreground sm:text-3xl">
                  {String(CERTIFICATES.length).padStart(2, "0")}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  Issuers
                </dt>
                <dd className="mt-1 font-sans text-2xl font-semibold tabular-nums tracking-tight text-foreground sm:text-3xl">
                  {String(issuerCount).padStart(2, "0")}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  AI &amp; Cloud
                </dt>
                <dd className="mt-1 font-sans text-2xl font-semibold tabular-nums tracking-tight text-foreground sm:text-3xl">
                  {String(aiCloudCount).padStart(2, "0")}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                Includes {String(awardCount).padStart(2, "0")} competition honors
              </span>
              <a
                href="https://www.linkedin.com/in/nawfal-irfan/details/certifications/"
                target="_blank"
                rel="noopener noreferrer"
                className="kinetic-press inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-border bg-card px-3.5 py-1.5 font-mono text-xs text-foreground hover:bg-muted"
              >
                <span>Verify on LinkedIn</span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Interactive Credential Showcase */}
      <div className="py-10 md:py-14">
        <CertificateGrid certificates={CERTIFICATES} />
      </div>

      {/* Bottom Cross-Navigation & Verification Bar */}
      <div className="mt-auto border-t border-border/80">
        <div className="pad-x flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-muted-foreground">
            Every PDF and badge on this page is served directly from archived
            original documents and cross-listed on{" "}
            <a
              href="https://www.linkedin.com/in/nawfal-irfan/details/certifications/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-foreground underline-offset-4 hover:underline"
            >
              <span>LinkedIn Certifications</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
            .
          </div>

          <Link
            href="/projects"
            className="kinetic-press inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-md bg-primary px-4 py-2 font-sans text-xs font-semibold uppercase tracking-wide text-primary-foreground hover:opacity-90"
          >
            <span>View Engineering Projects</span>
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
