"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Pause, Play } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

/**
 * Fixed top scroll-progress hairline.
 * Uses native CSS Scroll-Driven Animations when supported, with passive scroll fallback.
 */
export function ScrollProgressRail() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (CSS.supports("animation-timeline", "scroll()")) return;

    const bar = barRef.current;
    if (!bar) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${pct})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] w-full bg-transparent"
    >
      <div
        ref={barRef}
        className="kinetic-progress-bar h-full w-full bg-foreground"
      />
    </div>
  );
}

/**
 * Masked architectural display line reveal.
 * Runs immediately when immediate=true (for Hero), or triggers via GSAP ScrollTrigger on scroll.
 */
export function KineticLineReveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const inner = innerRef.current;
      const trigger = containerRef.current;
      if (!inner || !trigger) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      if (immediate) {
        gsap.fromTo(
          inner,
          { yPercent: 108, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.72,
            delay,
            ease: "power4.out",
            clearProps: "transform",
          }
        );
      } else {
        gsap.fromTo(
          inner,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.68,
            delay,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger,
              start: "top 88%",
              once: true,
            },
          }
        );
      }
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <div ref={innerRef}>{children}</div>
    </div>
  );
}

/**
 * Scroll-scrubbed word-by-word illumination statement (Awwwards kinetic reading band).
 */
export function ScrollScrubStatement({
  text,
  eyebrow,
  className = "",
}: {
  text: string;
  eyebrow?: string;
  className?: string;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const words = text.split(" ");

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const wordNodes = el.querySelectorAll<HTMLElement>("[data-scrub-word]");
      if (!wordNodes.length) return;

      gsap.fromTo(
        wordNodes,
        { opacity: 0.16, y: 6 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.04,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            end: "bottom 48%",
            scrub: 0.6,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <div ref={sectionRef} className={className}>
      {eyebrow && (
        <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          {eyebrow}
        </p>
      )}
      <p className="font-display text-[clamp(1.65rem,3.8vw,3.35rem)] font-medium leading-[1.12] tracking-[-0.03em] text-foreground">
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            data-scrub-word
            className="mr-[0.26em] inline-block will-change-[opacity,transform]"
          >
            {word}
          </span>
        ))}
      </p>
    </div>
  );
}

/**
 * Scroll-linked parallax media frame with curtain reveal and inner depth travel.
 */
export function ScrollParallaxPlate({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const frame = frameRef.current;
      const media = mediaRef.current;
      if (!frame || !media) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        frame,
        { clipPath: "inset(8% 0% 0% 0% round 12px)", opacity: 0.6 },
        {
          clipPath: "inset(0% 0% 0% 0% round 12px)",
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: frame,
            start: "top 90%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        media,
        { yPercent: -4, scale: 1.08 },
        {
          yPercent: 4,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: frame,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    },
    { scope: frameRef }
  );

  return (
    <div ref={frameRef} className={`relative overflow-hidden ${className}`}>
      <div ref={mediaRef} className="relative h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}

/**
 * Scroll-triggered stagger container using GSAP ScrollTrigger.batch().
 * Children marked with [data-reveal-item] cascade smoothly on viewport enter.
 */
export function ScrollRevealGroup({
  children,
  className = "",
  stagger = 0.06,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const groupRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = groupRef.current;
      if (!container) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const items = container.querySelectorAll<HTMLElement>("[data-reveal-item]");
      if (!items.length) return;

      gsap.set(items, { opacity: 0, y: 24 });

      ScrollTrigger.batch(items, {
        start: "top 90%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger,
            ease: "power3.out",
            overwrite: true,
            clearProps: "transform",
          });
        },
      });
    },
    { scope: groupRef }
  );

  return (
    <div ref={groupRef} className={className}>
      {children}
    </div>
  );
}

/**
 * Sticky-stacking deck card wrapper.
 * On desktop, each card pins at a staggered top offset and softly scales back
 * as the user scrolls deeper past it.
 */
export function StickyDeckCard({
  children,
  index,
  total,
  className = "",
}: {
  children: React.ReactNode;
  index: number;
  total: number;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const card = cardRef.current;
      if (!card || index === total - 1) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.to(card, {
          scale: 0.945,
          opacity: 0.72,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: `top ${88 + index * 20}px`,
            end: "+=520",
            scrub: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: cardRef, dependencies: [index, total] }
  );

  return (
    <div
      ref={cardRef}
      style={{
        top: `${84 + index * 20}px`,
        zIndex: index + 1,
      }}
      className={`lg:sticky will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Scroll-velocity-reactive kinetic monochrome marquee with WCAG 2.2.2 Pause/Play control.
 */
export function VelocityMarquee({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPaused(true);
      return;
    }

    const track = trackRef.current;
    if (!track) return;

    const ctx = gsap.context(() => {
      const tween = gsap.to(track, {
        xPercent: -50,
        duration: 28,
        ease: "none",
        repeat: -1,
      });
      tweenRef.current = tween;

      ScrollTrigger.create({
        onUpdate: (self) => {
          if (!tweenRef.current || tweenRef.current.paused()) return;
          const velocityBoost = Math.min(3.2, Math.abs(self.getVelocity()) / 450);
          const dir = self.direction === -1 ? -1 : 1;
          gsap.to(tweenRef.current, {
            timeScale: dir * (1 + velocityBoost),
            duration: 0.25,
            overwrite: true,
          });
          gsap.to(tweenRef.current, {
            timeScale: dir,
            duration: 0.9,
            delay: 0.25,
            overwrite: "auto",
          });
        },
      });
    }, trackRef);

    return () => {
      tweenRef.current = null;
      ctx.revert();
    };
  }, []);

  const togglePause = () => {
    const next = !paused;
    setPaused(next);
    if (tweenRef.current) {
      if (next) tweenRef.current.pause();
      else tweenRef.current.resume();
    }
  };

  const repeated = [...items, ...items];

  return (
    <div
      className={`relative flex w-full items-center overflow-hidden border-y border-border bg-card py-4 ${className}`}
    >
      <div className="flex w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex w-max shrink-0 items-center gap-8 pr-8 will-change-transform"
        >
          {repeated.map((label, idx) => (
            <div key={`${label}-${idx}`} className="flex items-center gap-8">
              <span className="font-display text-lg font-semibold uppercase tracking-[-0.02em] text-foreground sm:text-xl md:text-2xl">
                {label}
              </span>
              <span
                aria-hidden="true"
                className="font-mono text-xs text-muted-foreground"
              >
                /
              </span>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={togglePause}
        aria-label={paused ? "Play scrolling capabilities ticker" : "Pause scrolling capabilities ticker"}
        className="kinetic-press absolute right-3 z-10 flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background/95 text-foreground backdrop-blur-sm hover:bg-muted sm:right-5"
      >
        {paused ? (
          <Play aria-hidden="true" className="h-3.5 w-3.5" />
        ) : (
          <Pause aria-hidden="true" className="h-3.5 w-3.5" />
        )}
      </button>
    </div>
  );
}
