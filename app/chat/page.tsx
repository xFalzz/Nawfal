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

      <header className="border-b border-border/80">
        <div className="pad-x flex flex-col gap-4 py-14 md:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Gemini 3.1 Flash Lite · Realtime Chat
          </p>
          <h1 className="font-display text-[clamp(2.4rem,5.8vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-foreground">
            <KineticLineReveal immediate>
              <span className="block">Chat Room &amp; AI Assistant</span>
            </KineticLineReveal>
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Connect with the community or ask Nawfal&apos;s portfolio AI about Kelir, Verdara, Nawfal UI Kit, and 58 verified certifications.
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
