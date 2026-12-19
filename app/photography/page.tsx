import type { Metadata } from "next";
import { HorizontalGallery } from "@/components/photography/gallery";

export const metadata: Metadata = {
  title: "Photography & Visual Archive",
  description:
    "Photography, street frames, and visual studies captured by Nawfal Irfan Ramadhan (@nawfaljr__).",
  keywords: [
    "Nawfal Irfan Ramadhan Photography",
    "Nawfal Photography",
    "nawfaljr__",
    "Visual Perspectives Nawfal",
  ],
  alternates: {
    canonical: "/photography",
  },
  openGraph: {
    title: "Photography & Visual Archive | Nawfal Irfan Ramadhan",
    description:
      "Visual media collection and photography gallery by Nawfal Irfan Ramadhan (@nawfaljr__).",
    url: "https://nawfal.site/photography",
  },
};

export default function PhotographyPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <HorizontalGallery />
    </div>
  );
}
