import { ChevronRight } from "lucide-react";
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

const Footer = () => {
  return (
    <footer className="z-40 flex h-fit w-full flex-col bg-background text-foreground">
      <div className="grid grid-cols-2 border-t sm:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8">
        {/* Footer */}
        <div className="col-span-2 flex items-center justify-center border-b px-4 py-3 sm:col-span-1 md:border-r lg:col-span-2 lg:border-b-0 lg:py-4 xl:col-span-4">
          <p className="text-center text-sm font-semibold uppercase text-foreground">
            Follow me
          </p>
          <div className="relative mx-4 flex h-[2px] w-full max-w-12 items-center rounded-full bg-foreground xs:max-w-14 sm:max-w-16 md:max-w-32">
            <ChevronRight aria-hidden="true" className="absolute right-0 h-auto w-6 translate-x-2 text-foreground" />
          </div>
          <p className="text-center text-sm font-semibold uppercase text-foreground">
            Here
          </p>
        </div>

        {/* Social Icons */}
        <Link
          href="https://www.instagram.com/nawfaljr__"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram (@nawfaljr__)"
          className="anim group col-span-1 flex min-h-[52px] w-full items-center justify-center py-4 hover:bg-primary sm:aspect-video sm:py-8"
        >
          <TbBrandInstagram aria-hidden="true" className="anim h-5 w-5 md:w-6 md:h-6 text-foreground group-hover:scale-110 group-hover:text-primary-foreground" />
        </Link>
        <Link
          href="https://github.com/xFalzz"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub (xFalzz)"
          className="anim group col-span-1 flex min-h-[52px] w-full items-center justify-center py-4 hover:bg-primary sm:aspect-video sm:py-8"
        >
          <TbBrandGithub aria-hidden="true" className="anim h-5 w-5 md:w-6 md:h-6 text-foreground group-hover:scale-110 group-hover:text-primary-foreground" />
        </Link>
        <Link
          href="https://www.linkedin.com/in/nawfal-irfan/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn (Nawfal Irfan Ramadhan)"
          className="anim group col-span-1 flex min-h-[52px] w-full items-center justify-center py-4 hover:bg-primary sm:aspect-video sm:py-8"
        >
          <TbBrandLinkedin aria-hidden="true" className="anim h-5 w-5 md:w-6 md:h-6 text-foreground group-hover:scale-110 group-hover:text-primary-foreground" />
        </Link>
        <Link
          href="https://discord.gg/v6dgnKCpuM"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Discord Community"
          className="anim group col-span-1 flex min-h-[52px] w-full items-center justify-center py-4 hover:bg-primary sm:aspect-video sm:py-8"
        >
          <TbBrandDiscord aria-hidden="true" className="anim h-5 w-5 md:w-6 md:h-6 text-foreground group-hover:scale-110 group-hover:text-primary-foreground" />
        </Link>
      </div>

      {/* Footer */}
      <div className="grid h-fit grow grid-cols-1 grid-rows-2 border-t md:grid-cols-2">
        <div className="grid h-full grid-cols-1 grid-rows-3 border-t md:row-span-2 md:border-r md:border-t-0">
          <HoverCard className="border-b">
            <HoverTitle>Nav</HoverTitle>
            <HoverItem header="Nav">
              <HoverLinks href="/">Home</HoverLinks>
              <HoverLinks href="/about">About</HoverLinks>
              <HoverLinks href="/projects">Projects</HoverLinks>
              <HoverLinks href="/components">Components</HoverLinks>
              <HoverLinks href="/certificate">Certificates</HoverLinks>
              <HoverLinks href="/photography">Photography</HoverLinks>
            </HoverItem>
          </HoverCard>
          <HoverCard className="border-b">
            <HoverTitle>Soc</HoverTitle>
            <HoverItem header="Soc">
              <HoverLinks href="https://github.com/xFalzz" target="_blank">
                GitHub
              </HoverLinks>
              <HoverLinks
                href="https://www.linkedin.com/in/nawfal-irfan/"
                target="_blank"
              >
                LinkedIn
              </HoverLinks>
              <HoverLinks
                href="https://www.instagram.com/nawfaljr__"
                target="_blank"
              >
                Instagram
              </HoverLinks>
              <HoverLinks
                href="https://discord.gg/v6dgnKCpuM"
                target="_blank"
              >
                Discord
              </HoverLinks>
            </HoverItem>
          </HoverCard>
          <HoverCard>
            <HoverTitle>Kbd</HoverTitle>
            <HoverItem header="Kbd">
              <HoverItems>
                <Command />
              </HoverItems>
            </HoverItem>
          </HoverCard>
        </div>

        <div className="row-start-1 mx-auto flex h-full w-full flex-col justify-center px-4 py-8 md:row-span-2 md:px-8 lg:px-16 xl:px-24">
          <p className="anim w-full font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Direct Contact
          </p>
          <h2 className="mt-3 font-serif text-4xl font-normal leading-[0.98] text-foreground sm:text-5xl">
            Let&apos;s build something real.
          </h2>
          <p className="anim mb-7 mt-3 w-full max-w-sm text-balance text-left text-sm leading-relaxed text-muted-foreground md:max-w-xs">
            Have a project, hackathon collaboration, or engineering role to discuss? Send a direct message below.
          </p>
          <Email />
        </div>
      </div>

      <div className="flex items-center justify-center border-y px-4 py-8">
        <code className="text-center text-xs text-muted-foreground md:text-sm">
          © Nawfal {new Date().getFullYear()} | All rights reserved.
        </code>
      </div>
    </footer>
  );
};
export default Footer;
