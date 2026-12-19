import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import {
  TbBrandDiscord,
  TbBrandGithub,
  TbBrandInstagram,
  TbBrandLinkedin,
} from "react-icons/tb";

import {
  HoverCard,
  HoverItem,
  HoverItems,
  HoverLinks,
  HoverTitle,
} from "./hover-card";

import Email from "./email-form";
import { Command } from "@/components/macro/command-dialog";

const SOCIAL_CHANNELS = [
  {
    name: "Instagram",
    handle: "@nawfaljr__",
    href: "https://www.instagram.com/nawfaljr__",
    icon: TbBrandInstagram,
  },
  {
    name: "GitHub",
    handle: "xFalzz",
    href: "https://github.com/xFalzz",
    icon: TbBrandGithub,
  },
  {
    name: "LinkedIn",
    handle: "nawfal-irfan",
    href: "https://www.linkedin.com/in/nawfal-irfan/",
    icon: TbBrandLinkedin,
  },
  {
    name: "Discord",
    handle: "Community",
    href: "https://discord.gg/v6dgnKCpuM",
    icon: TbBrandDiscord,
  },
];

const Footer = () => {
  return (
    <footer className="z-40 flex h-fit w-full flex-col border-t border-border bg-background text-foreground">
      {/* Top Social Strip */}
      <div className="grid grid-cols-2 border-b border-border lg:grid-cols-12">
        <div className="col-span-2 flex items-center justify-between border-b border-border px-4 py-5 md:px-[6%] lg:col-span-4 lg:border-b-0 lg:border-r lg:px-8">
          <div className="flex flex-col gap-0.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Channels // 04
            </span>
            <p className="font-display text-sm font-semibold uppercase tracking-[-0.02em] text-foreground">
              Connect Online
            </p>
          </div>
          <span className="font-mono text-xs text-muted-foreground">
            YOGYAKARTA, ID
          </span>
        </div>

        <div className="col-span-2 grid grid-cols-2 sm:grid-cols-4 lg:col-span-8">
          {SOCIAL_CHANNELS.map((social, idx) => {
            const Icon = social.icon;
            return (
              <Link
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.name} (${social.handle})`}
                className={`kinetic-press group flex min-h-[76px] flex-col justify-between p-4 transition-colors hover:bg-primary hover:text-primary-foreground sm:p-5 ${
                  idx % 2 === 1 ? "border-l border-border" : ""
                } ${idx >= 2 ? "border-t border-border sm:border-l sm:border-t-0" : ""}`}
              >
                <div className="flex items-center justify-between">
                  <Icon
                    aria-hidden="true"
                    className="h-5 w-5 text-foreground transition-colors group-hover:text-primary-foreground"
                  />
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-foreground"
                  />
                </div>
                <div className="mt-4">
                  <p className="font-display text-xs font-semibold uppercase tracking-wide">
                    {social.name}
                  </p>
                  <p className="font-mono text-[10px] text-muted-foreground group-hover:text-primary-foreground/75">
                    {social.handle}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Main Split: Architectural Matrix + Direct Contact */}
      <div className="grid h-fit grow grid-cols-1 md:grid-cols-2">
        <div className="grid h-full grid-cols-1 grid-rows-3 border-b border-border md:border-b-0 md:border-r">
          <HoverCard className="border-b border-border">
            <HoverTitle>Navigation</HoverTitle>
            <HoverItem header="Routes">
              <HoverLinks href="/">Home</HoverLinks>
              <HoverLinks href="/about">About</HoverLinks>
              <HoverLinks href="/projects">Projects</HoverLinks>
              <HoverLinks href="/components">UI Kit</HoverLinks>
              <HoverLinks href="/certificate">Certificates</HoverLinks>
              <HoverLinks href="/photography">Photography</HoverLinks>
              <HoverLinks href="/chat">AI Chat</HoverLinks>
            </HoverItem>
          </HoverCard>
          <HoverCard className="border-b border-border">
            <HoverTitle>Ecosystem</HoverTitle>
            <HoverItem header="Links">
              <HoverLinks href="/projects/kelir">Kelir 3D</HoverLinks>
              <HoverLinks href="/projects/verdara">Verdara AI</HoverLinks>
              <HoverLinks href="/projects/nawfal-ui">Nawfal UI</HoverLinks>
              <HoverLinks
                href="https://www.npmjs.com/package/nawfal-ui"
                target="_blank"
              >
                NPM Registry
              </HoverLinks>
            </HoverItem>
          </HoverCard>
          <HoverCard>
            <HoverTitle>Shortcuts</HoverTitle>
            <HoverItem header="Kbd">
              <HoverItems>
                <Command />
              </HoverItems>
            </HoverItem>
          </HoverCard>
        </div>

        <div className="mx-auto flex h-full w-full flex-col justify-center px-4 py-10 md:px-10 lg:px-16 xl:px-24">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Direct Contact // Response &lt; 24h
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase leading-[0.96] tracking-[-0.035em] text-foreground sm:text-4xl lg:text-5xl">
            Let&apos;s build something real.
          </h2>
          <p className="mb-7 mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Have a fullstack product, hackathon collaboration, or software engineering role to discuss? Send a direct note below.
          </p>
          <Email />
        </div>
      </div>

      {/* Colophon Bottom Bar */}
      <div className="pad-x flex flex-col items-center justify-between gap-2 border-t border-border py-6 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground sm:flex-row">
        <span>© {new Date().getFullYear()} Nawfal Irfan Ramadhan</span>
        <span className="text-foreground/70">NAWFAL.SITE // STRICT MONOCHROME KINETIC</span>
        <span>All rights reserved</span>
      </div>
    </footer>
  );
};

export default Footer;
