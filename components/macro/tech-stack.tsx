"use client";

import {
  KineticLineReveal,
  ScrollRevealGroup,
} from "@/components/motion/kinetic-scroll";

const STACK_SECTIONS = [
  {
    index: "01",
    category: "Frontend & Spatial 3D",
    summary: "App architecture, kinetic scroll motion, and browser WebGL scenes.",
    items: [
      { name: "Next.js 15", role: "Fullstack React Framework" },
      { name: "React 19", role: "UI Architecture" },
      { name: "Svelte 5", role: "Compiled Reactive UI" },
      { name: "TypeScript", role: "Strict Static Typing" },
      { name: "Three.js / R3F", role: "Procedural WebGL & CAD" },
      { name: "GSAP ScrollTrigger", role: "Scrubbed Scroll Motion" },
      { name: "Tailwind CSS", role: "Design Token Styling" },
    ],
  },
  {
    index: "02",
    category: "AI & Computer Vision",
    summary: "Spatial segmentation, grounded retrieval, and local browser vision.",
    items: [
      { name: "Gemini API", role: "Multimodal Reasoning" },
      { name: "Meta SAM 3.1", role: "Spatial AI Segmentation" },
      { name: "Meta AI", role: "Multi-Specialist Workflows" },
      { name: "MediaPipe Hands", role: "21-Point Local Gestures" },
      { name: "Okapi BM25", role: "Lexical Reference Retrieval" },
      { name: "Python & OpenCV", role: "Vision & Automation" },
    ],
  },
  {
    index: "03",
    category: "Backend, Data & Cloud",
    summary: "Serverless APIs, relational schemas, and production infrastructure.",
    items: [
      { name: "Node.js", role: "Runtime & CLI Tooling" },
      { name: "PostgreSQL & Prisma", role: "Relational Data Layer" },
      { name: "Supabase", role: "Postgres & Auth Platform" },
      { name: "Firebase", role: "Firestore & Realtime Sync" },
      { name: "Google Cloud Run", role: "Serverless Containers" },
      { name: "Vercel", role: "Edge & Production Deploys" },
    ],
  },
];

const TechStack = () => {
  return (
    <section className="flex w-full flex-col gap-y-8 border-t border-border py-14 md:py-20">
      <div className="pad-x flex w-full flex-col gap-y-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          Core Capabilities
        </p>
        <KineticLineReveal>
          <h2 className="font-display text-3xl font-bold uppercase leading-[0.96] tracking-[-0.035em] text-foreground sm:text-5xl">
            2026 Engineering Stack
          </h2>
        </KineticLineReveal>
        <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Primary frameworks, 3D engines, AI models, and cloud infrastructure used across my production applications and competition builds.
        </p>
      </div>

      <ScrollRevealGroup className="pad-x grid w-full grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
        {STACK_SECTIONS.map((section) => (
          <div
            key={section.category}
            data-reveal-item
            className="kinetic-card-lift flex flex-col gap-5 rounded-xl border border-border bg-card p-6"
          >
            <div className="flex flex-col gap-1 border-b border-border pb-4">
              <span className="font-mono text-[11px] text-muted-foreground">
                {section.index}
              </span>
              <h3 className="font-display text-xl font-bold uppercase tracking-tight text-foreground">
                {section.category}
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {section.summary}
              </p>
            </div>

            <ul className="flex flex-col divide-y divide-border">
              {section.items.map((item) => (
                <li
                  key={item.name}
                  className="flex items-baseline justify-between gap-3 py-2.5"
                >
                  <span className="text-sm font-medium text-foreground">
                    {item.name}
                  </span>
                  <span className="text-right font-mono text-[11px] text-muted-foreground">
                    {item.role}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </ScrollRevealGroup>
    </section>
  );
};

export default TechStack;
