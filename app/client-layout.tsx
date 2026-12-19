"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { SpeedInsights } from "@vercel/speed-insights/next";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Components
import Navbar from "@/components/navbar/nav-bar";
import Footer from "@/components/footer/foo-bar";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/ui/theme-provider";
import IntroPage from "@/components/intro/intro-page";
import { GlobalCommandPalette } from "@/components/macro/global-command-palette";
import { ScrollProgressRail } from "@/components/motion/kinetic-scroll";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const [showIntro, setShowIntro] = useState(false);
  const [hasChecked, setHasChecked] = useState(false);

  useEffect(() => {
    const botDetected =
      /Lighthouse|PageSpeed|Googlebot|Chrome-Lighthouse/i.test(
        navigator.userAgent
      );

    const navigationType = (
      window.performance.getEntriesByType(
        "navigation"
      )[0] as PerformanceNavigationTiming
    )?.type;
    const wasFromInternal =
      sessionStorage.getItem("nawfal_from_internal") === "true";

    const shouldSkip =
      botDetected ||
      navigationType === "reload" ||
      navigationType === "back_forward" ||
      wasFromInternal;

    setShowIntro(!shouldSkip);
    setHasChecked(true);
  }, []);

  useEffect(() => {
    if (!hasChecked || showIntro) return;
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 180);
    return () => window.clearTimeout(timer);
  }, [pathname, hasChecked, showIntro]);

  useEffect(() => {
    const loadCal = () => {
      import("@calcom/embed-react")
        .then(({ getCalApi }) => getCalApi({ namespace: "20-min-meeting" }))
        .then((cal) => {
          cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
        })
        .catch(() => {});
    };

    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      const id = window.requestIdleCallback(loadCal, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(loadCal, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {showIntro && <IntroPage onComplete={() => setShowIntro(false)} />}
      <div
        className={`transition-opacity duration-700 ${
          !hasChecked || showIntro
            ? "pointer-events-none opacity-0"
            : "opacity-100"
        }`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <ScrollProgressRail />
          <SpeedInsights />
          <GlobalCommandPalette />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
          >
            Skip to main content
          </a>
          <div className="flex w-full flex-col bg-background md:min-h-[100svh]">
            <Navbar />
            <main id="main-content" className="flex w-full flex-1 flex-col">
              {children}
            </main>
            <Toaster />
          </div>
          <Footer />
        </ThemeProvider>
      </div>
    </>
  );
}
