"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import DarkMode from "./dark-mode";
import { DividerHorizontal } from "@/components/ui/divider";

const MOBILE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/components", label: "UI Kit" },
  { href: "/certificate", label: "Certificates" },
  { href: "/photography", label: "Photography" },
  { href: "/chat", label: "AI Chat" },
];

const NavDrop = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        className="kinetic-press relative flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-md border border-transparent px-2 text-foreground hover:border-border hover:bg-card"
      >
        <span className="font-mono text-[11px] font-medium uppercase tracking-wider sm:hidden">
          Menu
        </span>
        <span
          aria-hidden="true"
          className="group flex w-5 flex-col items-end justify-center gap-y-1.5"
        >
          <span className="h-[1.5px] w-full bg-foreground transition-all" />
          <span
            className={`anim-fast h-[1.5px] bg-foreground group-hover:w-full ${
              isOpen ? "w-full" : "w-2/3"
            }`}
          />
        </span>
      </PopoverTrigger>
      <PopoverContent className="right-0 mt-2 flex w-[224px] flex-col gap-3 rounded-lg border border-border bg-card p-3 shadow-sm">
        <div className="flex flex-col gap-y-1">
          <div className="flex flex-col gap-y-0.5 sm:hidden">
            <div className="mb-1 px-2">
              <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                Routes
              </h3>
            </div>
            {MOBILE_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`kinetic-press flex min-h-[42px] items-center justify-between rounded-md px-2.5 font-display text-sm font-medium ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                  href={link.href}
                >
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          <DividerHorizontal className="sm:hidden" />

          <div className="flex min-h-[44px] items-center justify-between gap-x-6 px-2">
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Theme
            </span>
            <DarkMode />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default NavDrop;
