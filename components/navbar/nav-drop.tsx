"use client";

import { useEffect, useState } from "react";

// Components
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import DarkMode from "./dark-mode";
import { DividerHorizontal } from "@/components/ui/divider";
import Link from "next/link";

import { usePathname } from "next/navigation";

const NavDrop = () => {
  const [isOpen, setIsOpen] = useState(false);

  const pathname = usePathname();

  return (
    <>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          className="relative flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-md px-2 text-foreground transition-colors hover:bg-muted"
        >
          <span className="text-xs font-medium uppercase tracking-wider sm:hidden">
            Menu
          </span>
          <span
            aria-hidden="true"
            className="group flex w-6 flex-col items-end justify-center gap-y-1.5"
          >
            <span className="h-0.5 w-full bg-foreground transition-all" />
            <span
              className={`anim-fast h-0.5 bg-foreground group-hover:w-full ${
                isOpen ? "w-full" : "w-1/2"
              }`}
            />
          </span>
        </PopoverTrigger>
        <PopoverContent className="right-0 mt-2 flex w-[210px] flex-col gap-3 rounded-lg border bg-background p-3 shadow-sm">
          <div className="flex flex-col gap-y-1">
            <div className="flex flex-col gap-y-1 px-1 sm:hidden">
              <div className="mb-1 flex items-center px-2">
                <h3 className="whitespace-nowrap text-xs font-medium text-muted-foreground">
                  Navigation
                </h3>
              </div>
              <Link
                onClick={() => setIsOpen(false)}
                className={`anim group flex min-h-[44px] items-center rounded-sm px-2 hover:bg-muted ${
                  pathname === "/about" ? "bg-muted" : "bg-transparent"
                }`}
                href="/about"
              >
                <span
                  className={`whitespace-nowrap text-sm font-medium group-hover:text-foreground ${
                    pathname === "/about"
                      ? "text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  About
                </span>
              </Link>
              <Link
                onClick={() => setIsOpen(false)}
                className={`anim group flex min-h-[44px] items-center rounded-sm px-2 hover:bg-muted ${
                  pathname === "/projects" ? "bg-muted" : "bg-transparent"
                }`}
                href="/projects"
              >
                <span
                  className={`whitespace-nowrap text-sm font-medium group-hover:text-foreground ${
                    pathname === "/projects"
                      ? "text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  Projects
                </span>
              </Link>
              <Link
                onClick={() => setIsOpen(false)}
                className={`anim group flex min-h-[44px] items-center rounded-sm px-2 hover:bg-muted ${
                  pathname === "/components" ? "bg-muted" : "bg-transparent"
                }`}
                href="/components"
              >
                <span
                  className={`whitespace-nowrap text-sm font-medium group-hover:text-foreground ${
                    pathname === "/components"
                      ? "text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  Components
                </span>
              </Link>
              <Link
                onClick={() => setIsOpen(false)}
                className={`anim group flex min-h-[44px] items-center rounded-sm px-2 hover:bg-muted ${
                  pathname === "/certificate" ? "bg-muted" : "bg-transparent"
                }`}
                href="/certificate"
              >
                <span
                  className={`whitespace-nowrap text-sm font-medium group-hover:text-foreground ${
                    pathname === "/certificate"
                      ? "text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  Certificates
                </span>
              </Link>
              <Link
                onClick={() => setIsOpen(false)}
                className={`anim group flex min-h-[44px] items-center rounded-sm px-2 hover:bg-muted ${
                  pathname === "/photography" ? "bg-muted" : "bg-transparent"
                }`}
                href="/photography"
              >
                <span
                  className={`whitespace-nowrap text-sm font-medium group-hover:text-foreground ${
                    pathname === "/photography"
                      ? "text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  Photography
                </span>
              </Link>
            </div>

            <DividerHorizontal className="sm:hidden" />

            <div className="flex min-h-[44px] items-center justify-between gap-x-6 px-2">
              <span className="whitespace-nowrap text-xs font-medium md:text-sm">
                Theme
              </span>
              <DarkMode />
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
};
export default NavDrop;
