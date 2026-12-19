"use client";

import React, { useEffect, useRef } from "react";

import Link from "next/link";

interface NavLinkProps {
  href?: string;
  name?: string;
  isLive?: boolean;
}

const NavLink: React.FC<NavLinkProps> = ({ href = "/", name = "Link", isLive = false }) => {
  const letters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ,.!?@#$%^&*()_+-=<>{}[]|/\\";
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const handleMouseOver = (
    event: React.MouseEvent<HTMLSpanElement, MouseEvent>
  ) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let iteration = 0;

    if (intervalRef.current) clearInterval(intervalRef.current);

    const targetEl = event.currentTarget;
    const originalValue = targetEl.dataset.value || "";

    intervalRef.current = setInterval(() => {
      targetEl.innerText = originalValue
        .split("")
        .map((_letter: string, index: number) => {
          if (index < iteration) {
            return originalValue[index];
          }

          return letters[Math.floor(Math.random() * 52)];
        })
        .join("");

      if (iteration >= originalValue.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
      }

      iteration += 1 / 3;
    }, 30);
  };

  return (
    <Link
      href={href}
      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm px-1 group"
    >
      <span
        data-value={name}
        onMouseOver={handleMouseOver}
        className="font-medium text-sm uppercase font-mono text-muted-foreground hover:text-foreground transition-colors"
      >
        {name}
      </span>
      {isLive && (
        <span
          aria-hidden="true"
          className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-500"
        />
      )}
    </Link>
  );
};
export default NavLink;
