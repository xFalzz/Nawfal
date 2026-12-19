import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import {
  Space_Grotesk,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

// Assets
import "./globals.css";

// Components
import ClientLayout from "./client-layout";

export const metadata: Metadata = {
  metadataBase: new URL("https://nawfal.site"),
  title: {
    default:
      "Nawfal Irfan Ramadhan | Fullstack Software Engineer & AI Systems Architect",
    template: "%s | Nawfal Irfan Ramadhan",
  },
  description:
    "Official portfolio of Nawfal Irfan Ramadhan (xFalzz): Fullstack Software Engineer, AI Systems Architect, and creator of Kelir, Verdara (Meta Global AI Hackathon), and Nawfal UI Kit.",
  keywords: [
    "Nawfal",
    "Nawfal Irfan Ramadhan",
    "Nawfal Irfan",
    "Nawfal Ramadhan",
    "xFalzz",
    "Kelir",
    "Kelir Spatial Cultural Heritage",
    "Verdara",
    "Verdara Spatial Eco-Twin",
    "Meta Global AI Hackathon",
    "Cerebral Valley",
    "Fullstack Developer",
    "Fullstack Software Engineer",
    "Fullstack Engineer Indonesia",
    "Software Engineer Yogyakarta",
    "AI Systems Architect",
    "Nawfal UI Kit",
    "nawfal-ui",
    "nawfal.site",
    "Informatika Universitas Bina Sarana Informatika",
    "Next.js 15",
    "React 19",
    "TypeScript",
    "Python AI",
    "Three.js React",
    "UI/UX Designer",
  ],
  authors: [{ name: "Nawfal Irfan Ramadhan", url: "https://nawfal.site" }],
  creator: "Nawfal Irfan Ramadhan",
  publisher: "Nawfal Irfan Ramadhan",
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "google8cbfb42f0970a6b2",
  },
  openGraph: {
    type: "profile",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    url: "https://nawfal.site",
    title:
      "Nawfal Irfan Ramadhan | Fullstack Software Engineer & AI Systems Architect",
    description:
      "Official portfolio of Nawfal Irfan Ramadhan (xFalzz): Fullstack Software Engineer, AI Systems Architect, and creator of Kelir, Verdara, and Nawfal UI Kit.",
    siteName: "Nawfal Irfan Ramadhan Portfolio",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Nawfal Irfan Ramadhan, Fullstack Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nawfal Irfan Ramadhan | Fullstack Software Engineer",
    description:
      "Fullstack Software Engineer and AI Systems Architect building web applications, 3D spatial interfaces, and UI systems.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const globalJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://nawfal.site/#person",
      name: "Nawfal Irfan Ramadhan",
      givenName: "Nawfal Irfan",
      familyName: "Ramadhan",
      alternateName: ["Nawfal", "Nawfal Irfan", "xFalzz"],
      jobTitle: "Fullstack Software Engineer & AI Systems Architect",
      worksFor: {
        "@type": "Organization",
        name: "Freelance & Independent Open Source Developer",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Universitas Bina Sarana Informatika",
      },
      url: "https://nawfal.site",
      image: "https://nawfal.site/images/falz.jpg",
      gender: "Male",
      nationality: "Indonesian",
      knowsAbout: [
        "Fullstack Software Engineering",
        "Artificial Intelligence",
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "Python",
        "Tailwind CSS",
        "UI/UX Design Systems",
      ],
      sameAs: [
        "https://github.com/xFalzz",
        "https://www.linkedin.com/in/nawfal-irfan",
        "https://www.instagram.com/nawfaljr__",
        "https://www.npmjs.com/package/nawfal-ui",
      ],
      description:
        "Nawfal Irfan Ramadhan is a Fullstack Software Engineer, AI Enthusiast, and Information Systems student at Universitas Bina Sarana Informatika. Creator of Nawfal UI Kit.",
    },
    {
      "@type": "WebSite",
      "@id": "https://nawfal.site/#website",
      url: "https://nawfal.site",
      name: "Nawfal Irfan Ramadhan | Official Portfolio & UI Kit",
      description:
        "Projects, 58 verified certifications, monochrome UI components, and software engineering work by Nawfal Irfan Ramadhan.",
      publisher: {
        "@id": "https://nawfal.site/#person",
      },
      inLanguage: ["en-US", "id-ID"],
    },
    {
      "@type": "ProfilePage",
      "@id": "https://nawfal.site/#profilepage",
      url: "https://nawfal.site",
      name: "Nawfal Irfan Ramadhan Profile",
      mainEntity: {
        "@id": "https://nawfal.site/#person",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetBrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalJsonLd) }}
        />
      </head>
      <body className="font-sans">
        <ClientLayout>{children}</ClientLayout>
        <Analytics />
      </body>
    </html>
  );
}
