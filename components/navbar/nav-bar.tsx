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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const openCommandPalette = () => {
    window.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "k",
        ctrlKey: true,
        metaKey: true,
        bubbles: true,
      })
    );
  };

  return (
    <header
      className={`pad-x sticky top-0 z-40 flex w-full items-center justify-between border-b transition-[padding,background-color,border-color] duration-200 ${
        scrolled
          ? "border-border/80 bg-background/80 py-3 backdrop-blur-md"
          : "border-transparent bg-background py-5"
      }`}
    >
      <div className="flex min-w-0 items-center gap-5">
        <Link
          href="/"
          className="kinetic-press shrink-0 font-display text-base font-semibold tracking-[-0.03em] text-foreground"
        >
          Nawfal
        </Link>
        <div className="hidden lg:flex">
          <StatusWidget />
        </div>
      </div>

      <nav
        aria-label="Primary navigation"
        className="flex items-center gap-2 sm:gap-5"
      >
        <ul className="flex items-center gap-x-2 sm:gap-x-5 md:gap-x-7">
          {NavItems.map((item, index) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);
            return (
              <li key={index} className="hidden sm:block">
                <NavLink
                  href={item.href}
                  name={item.name}
                  isActive={Boolean(active)}
                />
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={openCommandPalette}
          aria-label="Open command palette (Ctrl+K)"
          className="kinetic-press hidden h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 font-mono text-[11px] text-muted-foreground hover:border-foreground/25 hover:text-foreground lg:inline-flex"
        >
          <Command aria-hidden="true" className="h-3 w-3" />
          <span>K</span>
        </button>

        <NavDrop />
      </nav>
    </header>
  );
};

export default Navbar;
