"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  FolderGit2,
  Home,
  MessageSquare,
  Terminal,
} from "lucide-react";

import DizzyAvatar from "@/public/images/avatar-dizzy.png";
import { KineticLineReveal } from "@/components/motion/kinetic-scroll";

const QUICK_LINKS = [
  {
    index: "01",
    title: "Home",
    desc: "Kembali ke halaman utama",
    icon: Home,
    href: "/",
  },
  {
    index: "02",
    title: "Projects",
    desc: "13 proyek unggulan & case study",
    icon: FolderGit2,
    href: "/projects",
  },
  {
    index: "03",
    title: "Certificates",
    desc: "58 lisensi, sertifikasi & penghargaan",
    icon: Award,
    href: "/certificate",
  },
  {
    index: "04",
    title: "AI Assistant",
    desc: "Tanyakan apapun ke AI Assistant",
    icon: MessageSquare,
    href: "/chat",
  },
];

export default function NotFound() {
  const pathname = usePathname();
  const currentPath = pathname || "/404";

  return (
    <section className="relative flex min-h-[78vh] w-full flex-1 flex-col items-center justify-center overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="kinetic-grid-bg pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]"
      />

      <div className="pad-x relative z-10 flex w-full max-w-4xl flex-col items-center py-14 text-center">
        <div className="flex flex-col items-center gap-4">
          <div className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-2xl border border-border bg-card p-3">
            <Image
              src={DizzyAvatar}
              alt="404 Avatar"
              className="h-full w-full object-contain"
              priority
            />
          </div>

          <div className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            <span className="font-semibold text-foreground">ERROR 404</span>
            <span className="text-border">{"//"}</span>
            <span>ROUTE_NOT_FOUND</span>
          </div>
        </div>

        <h1 className="mt-6 font-display text-[clamp(2.2rem,5.5vw,4.4rem)] font-bold uppercase leading-[0.95] tracking-[-0.04em] text-foreground">
          <KineticLineReveal immediate>
            <span>Halaman Tidak Ditemukan</span>
          </KineticLineReveal>
        </h1>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
          Rute yang kamu akses mungkin sudah dipindahkan atau tidak tersedia. Gunakan navigasi cepat di bawah untuk kembali menjelajahi portofolio.
        </p>

        {/* Strict Monochrome Diagnostic Terminal */}
        <div className="mt-8 w-full max-w-md rounded-xl border border-border bg-card p-4 text-left font-mono text-xs">
          <div className="flex items-center justify-between border-b border-border pb-2 text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <Terminal aria-hidden="true" className="h-3.5 w-3.5 text-foreground" />
              <span>diagnostics.log</span>
            </span>
            <span>HTTP 404</span>
          </div>
          <div className="mt-3 space-y-1.5 text-[11px]">
            <p className="text-foreground" suppressHydrationWarning>
              &gt; GET {currentPath}
            </p>
            <p className="text-muted-foreground">
              &gt; status: 404 Not Found
            </p>
            <p className="text-muted-foreground">
              &gt; suggestion: select a verified route below or press Ctrl+K
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="kinetic-press inline-flex min-h-[44px] items-center gap-2 rounded-md bg-primary px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-wide text-primary-foreground hover:opacity-90"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            <span>Kembali ke Beranda</span>
          </Link>
          <Link
            href="/chat"
            className="kinetic-press inline-flex min-h-[44px] items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-foreground hover:bg-muted"
          >
            <span>Tanya AI Assistant</span>
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-12 grid w-full grid-cols-1 gap-3 text-left sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="kinetic-card-lift group flex flex-col justify-between gap-4 rounded-xl border border-border bg-card p-4 hover:border-foreground/30"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-foreground">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {item.index}
                  </span>
                </div>
                <div>
                  <h2 className="font-display text-sm font-bold uppercase tracking-tight text-foreground">
                    {item.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
