"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Command } from "lucide-react";

import { StatusWidget } from "./status-widget";
import NavLink from "./nav-link";
import NavDrop from "./nav-drop";
import { NavItems } from "@/lib/constants";

const Navbar = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled(y > 16);
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((y / max) * 100))) : 0;
      setScrollPct(pct);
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
  }, [pathname]);

  const openCommandPalette = () => {
    const evt = new KeyboardEvent("keydown", {
      key: "k",
      ctrlKey: true,
      metaKey: true,
      bubbles: true,
    });
    window.dispatchEvent(evt);
  };

  return (
    <header
      className={`pad-x sticky top-0 z-40 flex w-full items-center justify-between border-b transition-[padding,background-color,border-color] duration-200 ${
        scrolled
          ? "border-border bg-background/85 py-2.5 backdrop-blur-md"
          : "border-border/80 bg-background py-4"
      }`}
    >
      <div className="flex min-w-0 items-center gap-4">
        <Link
          href="/"
          className="kinetic-press flex shrink-0 items-center gap-2 rounded-sm font-display text-sm font-bold uppercase tracking-[-0.03em] text-foreground"
        >
          <span>NAWFAL</span>
          <span className="hidden font-mono text-[10px] font-medium text-muted-foreground lg:inline">
            {"// 26"}
          </span>
        </Link>
        <div className="hidden h-3.5 w-[1px] bg-border md:block" />
        <div className="hidden md:flex">
          <StatusWidget />
        </div>
      </div>

      <nav aria-label="Primary navigation" className="flex items-center gap-2 sm:gap-4">
        <ul className="flex items-center gap-x-2 sm:gap-x-4 md:gap-x-6">
          {NavItems.map((item, index) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);
            return (
              <li key={index} className="hidden sm:block">
                <NavLink href={item.href} name={item.name} isActive={Boolean(active)} />
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-2 border-l border-border pl-3 lg:flex">
          <span
            aria-label={`Scroll progress ${scrollPct} percent`}
            className="w-9 text-right font-mono text-[11px] tabular-nums text-muted-foreground"
          >
            {String(scrollPct).padStart(2, "0")}%
          </span>
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command palette (Ctrl+K)"
            className="kinetic-press inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 font-mono text-[11px] text-muted-foreground hover:border-foreground/30 hover:text-foreground"
          >
            <Command aria-hidden="true" className="h-3 w-3" />
            <span>K</span>
          </button>
        </div>

        <NavDrop />
      </nav>
    </header>
  );
};

export default Navbar;
