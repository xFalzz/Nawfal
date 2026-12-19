"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, Check, Copy } from "lucide-react";
import {
  TbBrandDiscord,
  TbBrandGithub,
  TbBrandInstagram,
  TbBrandLinkedin,
} from "react-icons/tb";

import Email from "./email-form";
import { Command } from "@/components/macro/command-dialog";
import { openCalMeeting } from "@/lib/cal";

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    href: "https://github.com/xFalzz",
    icon: TbBrandGithub,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/nawfal-irfan/",
    icon: TbBrandLinkedin,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/nawfaljr__",
    icon: TbBrandInstagram,
  },
  {
    name: "Discord",
    href: "https://discord.gg/v6dgnKCpuM",
    icon: TbBrandDiscord,
  },
];

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "UI Kit", href: "/components" },
  { label: "Certificates", href: "/certificate" },
  { label: "Photography", href: "/photography" },
  { label: "AI Chat", href: "/chat" },
];

const Footer = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText("nawfalirfan005@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="z-40 w-full border-t border-border bg-card/40 text-foreground">
      <div className="pad-x py-16 md:py-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left: Calm CTA, Cal.com Meeting & Socials */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-6">
            <div className="flex flex-col gap-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                Contact
              </p>
              <h2 className="font-display text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-5xl">
                Let&apos;s build something meaningful together.
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
                Open for fullstack engineering roles, freelance web products, and creative technical collaborations.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => openCalMeeting()}
                  className="kinetic-press inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
                >
                  <Calendar aria-hidden="true" className="h-4 w-4" />
                  <span>Book a 20-min Meeting</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="kinetic-press inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 font-mono text-xs text-foreground hover:bg-muted"
                >
                  {copied ? (
                    <>
                      <Check
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-emerald-500"
                      />
                      <span>Copied email</span>
                    </>
                  ) : (
                    <>
                      <Copy aria-hidden="true" className="h-3.5 w-3.5 text-muted-foreground" />
                      <span>nawfalirfan005@gmail.com</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kinetic-press inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-medium text-muted-foreground hover:border-foreground/25 hover:text-foreground"
                  >
                    <Icon aria-hidden="true" className="h-4 w-4" />
                    <span>{social.name}</span>
                    <ArrowUpRight aria-hidden="true" className="h-3 w-3 opacity-60" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right: Direct Message Form */}
          <div className="flex flex-col justify-center rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-6">
            <h3 className="mb-5 font-display text-lg font-semibold text-foreground">
              Send a direct message
            </h3>
            <Email />
          </div>
        </div>
      </div>

      {/* Clean Bottom Rail */}
      <div className="border-t border-border">
        <div className="pad-x flex flex-col gap-6 py-7 lg:flex-row lg:items-center lg:justify-between">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-4">
            <Command />
          </div>
        </div>

        <div className="pad-x flex flex-col items-center justify-between gap-2 border-t border-border/70 py-5 text-xs text-muted-foreground sm:flex-row">
          <span>© {new Date().getFullYear()} Nawfal Irfan Ramadhan</span>
          <span>Yogyakarta, Indonesia</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
