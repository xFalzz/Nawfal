"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { KineticLineReveal } from "@/components/motion/kinetic-scroll";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const FRAMES = [
  { src: "/images/Photography/2121.jpg", title: "Frame 01 // Street Geometry", location: "Yogyakarta" },
  { src: "/images/Photography/IMG_9417.jpg", title: "Frame 02 // Golden Study", location: "Yogyakarta" },
  { src: "/images/Photography/Kampungku 2.jpg", title: "Frame 03 // Kampung Light II", location: "DIY" },
  { src: "/images/Photography/Kampungku 2_1.jpg", title: "Frame 04 // Quiet Alley", location: "DIY" },
  { src: "/images/Photography/Kampungku.jpg", title: "Frame 05 // Evening Rhythm", location: "DIY" },
  { src: "/images/Photography/Tetangga.jpg", title: "Frame 06 // Neighborhood Study I", location: "Yogyakarta" },
  { src: "/images/Photography/Tetangga111.jpg", title: "Frame 07 // Neighborhood Study II", location: "Yogyakarta" },
  { src: "/images/Photography/anjay.png", title: "Frame 08 // Visual Composition", location: "Archive" },
];

export function HorizontalGallery() {
  const pinSectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeFrame, setActiveFrame] = useState(0);
  const [progress, setProgress] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useGSAP(
    () => {
      const section = pinSectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 120);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 0.7,
            start: "top 64px",
            end: () => `+=${getScrollDistance()}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              setProgress(self.progress);
              const idx = Math.min(
                FRAMES.length - 1,
                Math.round(self.progress * (FRAMES.length - 1))
              );
              setActiveFrame(idx);
            },
          },
        });
      });

      return () => mm.revert();
    },
    { scope: pinSectionRef }
  );

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      else if (e.key === "ArrowRight")
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % FRAMES.length
        );
      else if (e.key === "ArrowLeft")
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + FRAMES.length) % FRAMES.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx]);

  return (
    <section className="flex w-full flex-col bg-background text-foreground">
      {/* Exhibition Header */}
      <header className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="kinetic-grid-bg pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_80%)]"
        />
        <div className="pad-x relative z-10 flex flex-col justify-between gap-6 py-12 md:flex-row md:items-end md:py-16 lg:py-20">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              Visual Archive // 08 Plates
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,6.4vw,5.4rem)] font-bold uppercase leading-[0.94] tracking-[-0.04em] text-foreground">
              <KineticLineReveal immediate>
                <span className="block">Photography</span>
              </KineticLineReveal>
              <KineticLineReveal immediate delay={0.08}>
                <span className="block text-muted-foreground">
                  &amp; Street Frames.
                </span>
              </KineticLineReveal>
            </h1>
          </div>

          <div className="flex flex-col items-start gap-3 md:items-end">
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground md:text-right">
              Scroll vertically on desktop to glide horizontally across framed visual studies, or click any frame to inspect full size.
            </p>
            <a
              href="https://www.instagram.com/nawfaljr__"
              target="_blank"
              rel="noopener noreferrer"
              className="kinetic-press inline-flex min-h-[42px] items-center gap-2 rounded-md border border-border bg-card px-4 py-2 font-mono text-xs uppercase tracking-wider text-foreground hover:bg-muted"
            >
              <span>Instagram @nawfaljr__</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Desktop Pinned Horizontal Scroll Track */}
      <div
        ref={pinSectionRef}
        className="hidden overflow-hidden border-b border-border bg-background py-10 lg:flex lg:min-h-[calc(100vh-64px)] lg:flex-col lg:justify-between"
      >
        <div className="pad-x flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          <span>Horizontal Exhibition Rail · Scroll to Explore</span>
          <span className="tabular-nums text-foreground">
            {String(activeFrame + 1).padStart(2, "0")} /{" "}
            {String(FRAMES.length).padStart(2, "0")}
          </span>
        </div>

        <div
          ref={trackRef}
          className="pad-l flex w-max items-center gap-8 py-6 will-change-transform"
        >
          {FRAMES.map((frame, index) => (
            <button
              key={frame.src}
              type="button"
              onClick={() => setLightboxIdx(index)}
              onContextMenu={(e) => e.preventDefault()}
              className="group flex w-[540px] shrink-0 select-none flex-col overflow-hidden rounded-xl border border-border bg-card text-left transition-colors hover:border-foreground/40 xl:w-[620px]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                <Image
                  src={frame.src}
                  alt={frame.title}
                  fill
                  sizes="620px"
                  priority={index < 3}
                  draggable={false}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between border-t border-border px-4 py-3 font-mono text-[11px]">
                <span className="font-semibold text-foreground">
                  {frame.title}
                </span>
                <span className="uppercase tracking-wider text-muted-foreground">
                  {frame.location}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Horizontal Progress Scrubber Readout */}
        <div className="pad-x flex items-center gap-4">
          <div className="h-[2px] flex-1 overflow-hidden bg-border">
            <div
              className="h-full bg-foreground transition-transform duration-75"
              style={{
                transformOrigin: "0% 50%",
                transform: `scaleX(${Math.max(0.06, progress)})`,
              }}
            />
          </div>
          <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
            {Math.round(progress * 100)}%
          </span>
        </div>
      </div>

      {/* Mobile & Tablet Responsive Exhibition Grid */}
      <div className="pad-x grid grid-cols-1 gap-5 py-10 md:grid-cols-2 lg:hidden">
        {FRAMES.map((frame, index) => (
          <button
            key={frame.src}
            type="button"
            onClick={() => setLightboxIdx(index)}
            onContextMenu={(e) => e.preventDefault()}
            className="kinetic-view-card group flex select-none flex-col overflow-hidden rounded-xl border border-border bg-card text-left"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
              <Image
                src={frame.src}
                alt={frame.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                priority={index < 2}
                draggable={false}
                className="object-cover"
              />
            </div>
            <div className="flex items-center justify-between border-t border-border px-4 py-3 font-mono text-[11px]">
              <span className="font-semibold text-foreground">{frame.title}</span>
              <span className="text-muted-foreground">{frame.location}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={FRAMES[lightboxIdx].title}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-4 backdrop-blur-sm md:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-border bg-card shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="font-mono text-xs">
                <span className="font-semibold text-foreground">
                  {FRAMES[lightboxIdx].title}
                </span>
                <span className="ml-3 text-muted-foreground">
                  {FRAMES[lightboxIdx].location}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="kinetic-press flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-foreground hover:bg-muted"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <div
              onContextMenu={(e) => e.preventDefault()}
              className="relative aspect-[16/10] w-full select-none bg-muted"
            >
              <Image
                src={FRAMES[lightboxIdx].src}
                alt={FRAMES[lightboxIdx].title}
                fill
                sizes="90vw"
                draggable={false}
                className="object-contain p-2"
              />
            </div>

            <div className="flex items-center justify-between border-t border-border px-4 py-2.5">
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + FRAMES.length) % FRAMES.length
                  )
                }
                className="kinetic-press inline-flex min-h-[38px] items-center gap-1 rounded-md border border-border bg-background px-3 py-1.5 font-mono text-xs text-foreground hover:bg-muted"
              >
                <ChevronLeft aria-hidden="true" className="h-3.5 w-3.5" />
                <span>Prev</span>
              </button>
              <span className="font-mono text-xs tabular-nums text-muted-foreground">
                {String(lightboxIdx + 1).padStart(2, "0")} /{" "}
                {String(FRAMES.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % FRAMES.length)}
                className="kinetic-press inline-flex min-h-[38px] items-center gap-1 rounded-md border border-border bg-background px-3 py-1.5 font-mono text-xs text-foreground hover:bg-muted"
              >
                <span>Next</span>
                <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
