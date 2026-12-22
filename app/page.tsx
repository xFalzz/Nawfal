import Link from "next/link";

// Components
import {
  AccordionContent,
  Accordion,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import SubLinks from "@/components/macro/sub-links";
import Shine from "@/components/macro/shine";
import ProfileHeader from "@/components/macro/profile-header";

import KeyboardShortcutsBadge from "@/components/macro/keyboard-shortcuts-badge";
import { HomeScrollShowcase } from "@/components/home/home-scroll-showcase";

export default function Page() {
  return (
    <>
      <section
        id="home"
        className="flex h-full w-full flex-col pt-4 md:grow md:pt-8 lg:pt-12"
      >
        <ProfileHeader />
        <div className="pad-x relative w-full">
          <h1 className="text-balance text-left text-3xl font-semibold leading-[1.1] tracking-tight xs:text-4xl md:w-[60%] lg:text-5xl">
            Software Engineer
            <br />
            UI/UX Designer
          </h1>

          <KeyboardShortcutsBadge />
        </div>

        <SubLinks />

        <div className="pad-x flex w-full flex-col justify-center py-4 md:grow md:py-8 lg:py-12">
          <div className="grid grid-cols-1 items-end gap-x-6 md:grid-cols-2">
            <div className="flex flex-col justify-between">
              <Shine className="anim mb-2 inline-flex w-fit items-center justify-center gap-2 py-1">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-500" />
                <span>Open for work</span>
              </Shine>
              <h2 className="mb-3 w-full max-w-lg text-balance text-xl font-semibold text-foreground md:mb-4 md:text-2xl lg:text-3xl">
                I build fast, clear web applications and spatial 3D interfaces.
              </h2>
              <p className="text-balance text-base text-muted-foreground md:max-w-sm md:text-lg lg:max-w-lg">
                Hello, I&apos;m{" "}
                <span className="font-medium text-foreground">Nawfal</span>. I
                design and engineer fullstack web products, AI workflows, and open-source UI systems from Yogyakarta.
              </p>

              <h2 className="mt-8 text-sm font-semibold uppercase text-foreground md:text-base">
                Featured Projects
              </h2>
            </div>

            {/* Test */}
            <Accordion
              className="h-fit w-full md:ml-auto md:max-w-md lg:max-w-lg"
              type="single"
              collapsible
            >
              <AccordionItem value="item-kelir">
                <AccordionTrigger>Kelir - Spatial Cultural Heritage 3D</AccordionTrigger>
                <AccordionContent>
                  <p className="mb-4 text-muted-foreground">
                    Competition project mapping five Indonesian heritage artifacts (keris, gamelan saron, batik, joglo, and wayang kulit) into five procedural{" "}
                    <span className="text-foreground">WebGL 3D</span> rooms with{" "}
                    <span className="text-foreground">Svelte 5</span>, CAD anatomy inspection, 21-point{" "}
                    <span className="text-foreground">MediaPipe Hands</span> gesture control, 86 Hanacaraka characters, and the Pamomong Nusantara AI agent.
                  </p>
                  <div className="flex items-center justify-between gap-x-4">
                    <div className="flex items-center gap-x-2">
                      <Badge
                        variant="secondary"
                        className="relative flex w-fit items-center gap-x-2 rounded-full"
                      >
                        <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
                        Live
                      </Badge>
                      <Link
                        href="https://github.com/xFalzz/kelir"
                        target="_blank"
                        className="rounded-sm border bg-popover px-2 py-0.5 text-popover-foreground hover:bg-accent transition-colors"
                      >
                        <code className="text-xs font-medium">GitHub</code>
                      </Link>
                    </div>
                    <Link
                      href="https://kelir-phi.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-sm border bg-popover px-2.5 py-1 text-popover-foreground transition-colors hover:bg-muted"
                    >
                      <code className="text-xs font-medium md:text-sm">
                        Open Live Demo
                      </code>
                    </Link>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-verdara">
                <AccordionTrigger>Verdara - Spatial Eco-Twin</AccordionTrigger>
                <AccordionContent>
                  <p className="mb-4 text-muted-foreground">
                    Interactive 3D Living Eco-Town platform developed for the{" "}
                    <span className="text-foreground">Meta Global AI Hackathon</span> by Cerebral Valley. Features{" "}
                    <span className="text-foreground">Meta SAM 3.1</span> (Spatial AI Segmentation),{" "}
                    <span className="text-foreground">Meta AI Specialists</span>, and physics-calibrated solar, rainwater, and recycling simulation across 105+ countries.
                  </p>
                  <div className="flex items-center justify-between gap-x-4">
                    <div className="flex items-center gap-x-2">
                      <Badge
                        variant="secondary"
                        className="relative flex w-fit items-center gap-x-2 rounded-full"
                      >
                        <div className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-500" />
                        Live
                      </Badge>
                      <Link
                        href="https://github.com/xFalzz/verdara"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-sm border bg-popover px-2 py-0.5 text-popover-foreground hover:bg-accent transition-colors"
                      >
                        <code className="text-xs font-medium">GitHub</code>
                      </Link>
                    </div>
                    <Link
                      href="https://verdaraa.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-sm border bg-popover px-2.5 py-1 text-popover-foreground transition-colors hover:bg-muted"
                    >
                      <code className="text-xs font-medium md:text-sm">
                        Open Live Demo
                      </code>
                    </Link>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-0">
                <AccordionTrigger>Hijara - Sustainability Platform</AccordionTrigger>
                <AccordionContent>
                  <p className="mb-4 text-muted-foreground">
                    Sustainability web platform built for Google{" "}
                    <span className="text-foreground">#JuaraVibeCoding</span>. Integrates{" "}
                    <span className="text-foreground">Gemini Vision</span> for waste classification,{" "}
                    energy monitoring, and recycling tracking. Runs serverless on{" "}
                    <span className="text-foreground">Google Cloud Run</span>.
                  </p>
                  <div className="flex items-center justify-between gap-x-4">
                    <Badge
                      variant="secondary"
                      className="relative flex w-fit items-center gap-x-2 rounded-full"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-500" />
                      Live
                    </Badge>
                    <Link
                      href="https://hijara.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-sm border bg-popover px-2.5 py-1 text-popover-foreground transition-colors hover:bg-muted"
                    >
                      <code className="text-xs font-medium md:text-sm">
                        Open Live Demo
                      </code>
                    </Link>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-1">
                <AccordionTrigger>KURA - Game Encyclopedia</AccordionTrigger>
                <AccordionContent>
                  <p className="mb-4 text-muted-foreground">
                    Game catalog platform indexing 897,000+ titles. Built with{" "}
                    <span className="text-foreground">Next.js</span>,{" "}
                    <span className="text-foreground">TypeScript</span>,{" "}
                    <span className="text-foreground">Firebase</span>, and{" "}
                    <span className="text-foreground">RAWG API</span> with filtering, community lists, and real-time search.
                  </p>
                  <div className="flex items-center justify-between gap-x-4">
                    <Badge
                      variant="secondary"
                      className="relative flex w-fit items-center gap-x-2 rounded-full"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-500" />
                      Live
                    </Badge>
                    <Link
                      href="https://kuraa.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-sm border bg-popover px-2.5 py-1 text-popover-foreground transition-colors hover:bg-muted"
                    >
                      <code className="text-xs font-medium md:text-sm">
                        Open Live Demo
                      </code>
                    </Link>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>MacOS Clone</AccordionTrigger>
                <AccordionContent>
                  <p className="mb-4 text-muted-foreground">
                    Browser-based macOS desktop recreation built with{" "}
                    <span className="text-foreground">Next.js</span>,{" "}
                    <span className="text-foreground">TypeScript</span>, and{" "}
                    <span className="text-foreground">Tailwind CSS</span>, with a draggable window manager, dock, and menu bar.
                  </p>
                  <div className="flex items-center justify-between gap-x-4">
                    <Badge
                      variant="secondary"
                      className="relative flex w-fit items-center gap-x-2 rounded-full"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-500" />
                      Live
                    </Badge>
                    <Link
                      href="https://github.com/xFalzz/MacOS-clone"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-sm border bg-popover px-2.5 py-1 text-popover-foreground transition-colors hover:bg-muted"
                    >
                      <code className="text-xs font-medium md:text-sm">
                        View Repository
                      </code>
                    </Link>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>QRQuick</AccordionTrigger>
                <AccordionContent>
                  <p className="mb-4 text-muted-foreground">
                    Optical Print Proof QR Studio (14 QR types, A6/A4 PDF &amp; QRIS CRC-16 standees), Smart URL Shortener with analytics, Bulk CSV-to-ZIP, and Gemini AI built with{" "}
                    <span className="text-foreground">Next.js 16</span>,{" "}
                    <span className="text-foreground">React 19</span>,{" "}
                    <span className="text-foreground">Prisma 7 + PostgreSQL</span>, and{" "}
                    <span className="text-foreground">Better Auth</span>.
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge
                      variant="secondary"
                      className="relative flex w-fit items-center gap-x-2 rounded-full"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-500" />
                      Live · v5.0
                    </Badge>
                    <div className="flex items-center gap-2">
                      <Link
                        href="/projects/qrquick"
                        className="rounded-sm border bg-popover px-2.5 py-1 text-popover-foreground transition-colors hover:bg-muted"
                      >
                        <code className="text-xs font-medium md:text-sm">
                          Case Study
                        </code>
                      </Link>
                      <Link
                        href="https://qrquicks.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-sm border bg-popover px-2.5 py-1 text-popover-foreground transition-colors hover:bg-muted"
                      >
                        <code className="text-xs font-medium md:text-sm">
                          Open Live Demo
                        </code>
                      </Link>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3b">
                <AccordionTrigger>MoveiHub</AccordionTrigger>
                <AccordionContent>
                  <p className="mb-4 text-muted-foreground">
                    Bilingual (EN / ID) global cinema intelligence platform with a 90-film 100% legal ad-free Screening Room, Compare Studio, and MoveiBot AI Concierge built with{" "}
                    <span className="text-foreground">Next.js 15.5</span>,{" "}
                    <span className="text-foreground">React 19</span>,{" "}
                    <span className="text-foreground">Prisma + PostgreSQL</span>,{" "}
                    <span className="text-foreground">Vercel AI SDK</span>, and{" "}
                    <span className="text-foreground">hls.js</span>.
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge
                      variant="secondary"
                      className="relative flex w-fit items-center gap-x-2 rounded-full"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-500" />
                      Live · 26 Stars
                    </Badge>
                    <div className="flex items-center gap-2">
                      <Link
                        href="/projects/moveihub"
                        className="rounded-sm border bg-popover px-2.5 py-1 text-popover-foreground transition-colors hover:bg-muted"
                      >
                        <code className="text-xs font-medium md:text-sm">
                          Case Study
                        </code>
                      </Link>
                      <Link
                        href="https://moveihub.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-sm border bg-popover px-2.5 py-1 text-popover-foreground transition-colors hover:bg-muted"
                      >
                        <code className="text-xs font-medium md:text-sm">
                          Open Live Demo
                        </code>
                      </Link>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger>Particle Flow Squash</AccordionTrigger>
                <AccordionContent>
                  <p className="mb-4 text-muted-foreground">
                    Interactive 3D particle simulation using{" "}
                    <span className="text-foreground">MediaPipe</span>,{" "}
                    <span className="text-foreground">React Three Fiber</span>, and{" "}
                    <span className="text-foreground">TypeScript</span> with hand-gesture physics controls.
                  </p>
                  <div className="flex items-center justify-between gap-x-4">
                    <Badge
                      variant="secondary"
                      className="relative flex w-fit items-center gap-x-2 rounded-full"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-500" />
                      Live
                    </Badge>
                    <Link
                      href="https://particleflowsquash.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-sm border bg-popover px-2.5 py-1 text-popover-foreground transition-colors hover:bg-muted"
                    >
                      <code className="text-xs font-medium md:text-sm">
                        Open Live Demo
                      </code>
                    </Link>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      <HomeScrollShowcase />
    </>
  );
}
