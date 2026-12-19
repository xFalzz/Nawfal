import type { Metadata } from "next";
import AboutKinetic from "@/components/about/about-kinetic";

export const metadata: Metadata = {
  title: "About Nawfal Irfan Ramadhan | Fullstack Software Engineer",
  description:
    "Background, education, and engineering experience of Nawfal Irfan Ramadhan, a Fullstack Software Engineer and AI Systems Architect in Yogyakarta, Indonesia.",
  keywords: [
    "About Nawfal Irfan Ramadhan",
    "Nawfal Irfan Ramadhan Biography",
    "Nawfal Fullstack Developer",
    "Nawfal Irfan Background",
    "Universitas Bina Sarana Informatika Nawfal",
    "BTKP DIY Nawfal",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Nawfal Irfan Ramadhan | Fullstack Software Engineer",
    description:
      "Fullstack Software Engineer and AI Systems Architect based in Yogyakarta. Information Systems student at UBSI, certified in Microsoft AI and Google Cloud.",
    url: "https://nawfal.site/about",
  },
};

export default function AboutPage() {
  return <AboutKinetic />;
}
