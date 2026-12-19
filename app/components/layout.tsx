import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nawfal UI Kit | Monochrome React & Multi-Framework UI Library",
  description:
    "Source-owned monochrome component library built by Nawfal Irfan Ramadhan: 92 components, 32 templates, and 10 dev tools for Next.js, React, Vue 3, and HTML5.",
  keywords: [
    "Nawfal UI Kit",
    "Nawfal UI",
    "nawfal-ui",
    "Nawfal Irfan Ramadhan UI Kit",
    "Monochromatic UI Library",
    "React UI Kit Indonesia",
    "Next.js 15 Components",
    "Framer Motion Components",
    "Shadcn Alternative"
  ],
  alternates: {
    canonical: "/components",
  },
  openGraph: {
    title: "Nawfal UI Kit | Monochrome React & Multi-Framework UI Library",
    description:
      "92 source-owned monochrome components, 32 templates, and 10 developer utilities for Next.js, React, Vue 3, and HTML5 built by Nawfal Irfan Ramadhan.",
    url: "https://nawfal.site/components",
    type: "website",
  },
};

export default function ComponentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
