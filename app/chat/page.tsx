import Chat from "@/components/doc/chat/chat";
import SubLinks from "@/components/macro/sub-links";
import { KineticLineReveal } from "@/components/motion/kinetic-scroll";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chat Room & AI Assistant",
  description:
    "Real-time chat room and portfolio AI assistant for Nawfal Irfan Ramadhan. Ask about projects, 58 verified certifications, tech stack, and engineering work.",
  keywords: [
    "Nawfal Irfan Ramadhan",
    "Chat Room",
    "AI Assistant",
    "Nawfal Assistant",
    "Fullstack Portfolio",
    "Real-time Chat",
    "Software Engineer",
  ],
  alternates: {
    canonical: "https://nawfal.site/chat",
  },
  openGraph: {
    title: "Chat Room & AI Assistant | Nawfal Irfan Ramadhan",
    description:
      "Join the conversation and connect with Nawfal Irfan Ramadhan's digital assistant in real-time.",
    url: "https://nawfal.site/chat",
    siteName: "Nawfal Irfan Ramadhan",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/sinopsisp.jpg",
        width: 800,
        height: 800,
        alt: "Nawfal Irfan Ramadhan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chat Room & AI Assistant | Nawfal Irfan Ramadhan",
    description:
      "Connect with Nawfal Irfan Ramadhan's community and AI Assistant in real-time.",
    images: ["/images/sinopsisp.jpg"],
  },
};

export default function ChatPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Chat Room & AI Assistant",
      description:
        "Nawfal Irfan Ramadhan's personal real-time chat room and AI Assistant application.",
      publisher: {
        "@type": "Person",
        name: "Nawfal Irfan Ramadhan",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://nawfal.site",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Chat",
          item: "https://nawfal.site/chat",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Nawfal Assistant",
      applicationCategory: "EducationalApplication",
      operatingSystem: "All",
      description:
        "Digital assistant providing grounded answers about Nawfal Irfan Ramadhan's portfolio, projects, 58 certifications, and skills.",
      author: {
        "@type": "Person",
        name: "Nawfal Irfan Ramadhan",
      },
    },
  ];

  return (
    <section className="flex h-full w-full flex-col bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="kinetic-grid-bg pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_80%)]"
        />
        <div className="pad-x relative z-10 flex flex-col gap-5 py-12 md:py-16 lg:py-20">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            <span>Gemini 3.1 Flash Lite · Realtime Firestore</span>
            <span>58 Credentials Indexed</span>
          </div>
          <h1 className="font-display text-[clamp(2.5rem,6.4vw,5.4rem)] font-bold uppercase leading-[0.94] tracking-[-0.04em] text-foreground">
            <KineticLineReveal immediate>
              <span className="block">Chat Room &amp;</span>
            </KineticLineReveal>
            <KineticLineReveal immediate delay={0.08}>
              <span className="block text-muted-foreground">
                AI Assistant.
              </span>
            </KineticLineReveal>
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Connect with the community in real-time or ask Nawfal&apos;s grounded AI Assistant anything about Kelir, Verdara, Nawfal UI Kit, 58 verified certifications, and engineering background.
          </p>
        </div>
      </header>

      <SubLinks />

      <div className="pad-x w-full py-8 md:py-12">
        <div className="w-full">
          <Chat />
        </div>
      </div>
    </section>
  );
}
