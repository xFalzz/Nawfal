import type { Metadata } from "next";

// Components
import { ProjectShowcase } from "@/components/projects/project-showcase";
import TechStack from "@/components/macro/tech-stack";
import { KineticLineReveal } from "@/components/motion/kinetic-scroll";

// Assets
import KelirImage from "@/public/images/projects/kelir.png";
import VerdaraImage from "@/public/images/projects/verdara.png";
import QRQuickImage from "@/public/images/projects/qrquick.png";
import MacOSImage from "@/public/images/projects/MacOS-clone.jpg";
import ParticleFlowSquashImage from "@/public/images/projects/particleflowsquash.png";
import MoveiHubImage from "@/public/images/projects/MoveiHub.jpg";
import KostAfifaImage from "@/public/images/projects/kost-afifa.png";
import KuraImage from "@/public/images/projects/kura.png";
import HijaraImage from "@/public/images/projects/hijara.png";
import NexusVisionImage from "@/public/images/projects/nexus-vision.png";
import SinopsispImage from "@/public/images/projects/sinopsisp.png";
import KelasMM2Image from "@/public/images/projects/xiimm2.png";
import SnakesImage from "@/public/images/projects/snakess.png";

export const metadata: Metadata = {
  title: "Engineering Projects & Case Studies",
  description:
    "Fullstack software engineering, spatial 3D, and AI projects built by Nawfal Irfan Ramadhan with full architecture case studies, including Kelir, Verdara, QRQuick (Optical Print Proof QR & Smart Link Platform), MoveiHub (Global Cinema Intelligence & 90-Film Legal Screening Room), Hijara, KURA, and macOS Clone.",
  keywords: [
    "Nawfal Irfan Ramadhan Projects",
    "QRQuick Optical Print Proof",
    "QRQuick QR Studio Smart URL Shortener",
    "MoveiHub Cinema Intelligence Screening Room",
    "MoveiBot AI Concierge",
    "Kelir Spatial Cultural Heritage",
    "Verdara Spatial Eco-Twin",
    "Meta Global AI Hackathon",
    "Hijara AI Sustainability Platform",
    "KURA Game Encyclopedia",
    "Nawfal UI Kit",
    "Fullstack Case Studies",
  ],
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Engineering Projects & Case Studies | Nawfal Irfan Ramadhan",
    description:
      "Production fullstack web applications, MoveiHub Cinema Intelligence & Legal Screening Room, QRQuick Optical Print Proof QR platform, 3D spatial interfaces (Kelir & Verdara), and architecture case studies by Nawfal Irfan Ramadhan.",
    url: "https://nawfal.site/projects",
  },
};

const Projects = [
  {
    name: "Kelir - Spatial Cultural Heritage",
    url: "https://kelir-phi.vercel.app/",
    repoUrl: "https://github.com/xFalzz/kelir",
    caseStudySlug: "kelir",
    featured: true,
    image: KelirImage,
    type: "Competition Project | Procedural WebGL 3D, Digital Twin CAD & Pamomong AI",
    stack: ["Svelte 5", "Three.js", "MediaPipe", "Gemini + BM25"],
    price: "Live",
    category: "AI & 3D Graphics",
  },
  {
    name: "Verdara - Spatial Eco-Twin",
    url: "https://verdaraa.vercel.app/",
    repoUrl: "https://github.com/xFalzz/verdara",
    caseStudySlug: "verdara",
    featured: true,
    image: VerdaraImage,
    type: "Meta Global AI Hackathon by Cerebral Valley | 3D Eco-Town & Meta SAM 3.1",
    stack: ["Meta SAM 3.1", "Meta AI", "Three.js", "Next 15"],
    price: "Live",
    category: "AI & 3D Graphics",
  },
  {
    name: "QRQuick - Optical Print Proof QR & Smart Link Platform",
    url: "https://qrquicks.vercel.app/",
    repoUrl: "https://github.com/xFalzz/QRQuick",
    caseStudySlug: "qrquick",
    featured: true,
    image: QRQuickImage,
    type: "Fullstack v5.0 | 14 QR Types, Smart Shortener, QRIS CRC-16 Standee, Bulk ZIP & Gemini AI",
    stack: ["Next 16", "React 19", "Prisma 7 + PG", "Gemini AI"],
    price: "Live",
    category: "AI & Cloud",
  },
  {
    name: "Hijara - AI Sustainability Platform",
    url: "https://hijara.vercel.app/",
    caseStudySlug: "hijara",
    featured: true,
    image: HijaraImage,
    type: "Google #JuaraVibeCoding Project | Multimodal Eco-Guidance & Serverless Cloud Run",
    stack: ["Gemini Vision", "Cloud Run", "Next 15", "TypeScript"],
    price: "Live",
    category: "AI & Cloud",
  },
  {
    name: "KURA - Game Encyclopedia",
    url: "https://kuraa.vercel.app",
    repoUrl: "https://github.com/xFalzz/KURA",
    caseStudySlug: "kura",
    image: KuraImage,
    type: "Personal Project | 897k+ Games Catalog & Firebase Library",
    stack: ["Next", "TS", "RAWG API", "Firebase"],
    price: "Free",
    category: "Web Application",
  },
  {
    name: "MoveiHub - Cinema Intelligence & Screening Room",
    url: "https://moveihub.vercel.app/",
    repoUrl: "https://github.com/xFalzz/MoveiHub",
    caseStudySlug: "moveihub",
    image: MoveiHubImage,
    type: "Open Source | 26 GitHub Stars · 90-Film Legal Ad-Free Screening Room, Compare Studio & MoveiBot AI",
    stack: ["Next 15.5", "React 19", "Prisma + PG", "AI SDK", "hls.js"],
    price: "Live",
    category: "Web Application",
  },
  {
    name: "Particle Flow Squash",
    url: "https://particleflowsquash.vercel.app/",
    repoUrl: "https://github.com/xFalzz/Particle-Flow-Squash",
    caseStudySlug: "particle-flow-squash",
    image: ParticleFlowSquashImage,
    type: "3D Gesture Interaction | 15,000-Particle GPU WebGL Simulation",
    stack: ["MediaPipe", "R3F", "Three.js", "TS"],
    price: "Free",
    category: "AI & 3D Graphics",
  },
  {
    name: "nexus-vision",
    url: "",
    repoUrl: "https://github.com/xFalzz/nexus-vision",
    caseStudySlug: "nexus-vision",
    image: NexusVisionImage,
    type: "Python AI Productivity Studio | OpenCV Vision & Air-Drawing Automation",
    stack: ["Python", "OpenCV", "MediaPipe", "AI"],
    price: "Free",
    category: "AI & Automation",
  },
  {
    name: "MacOS Clone",
    url: "",
    repoUrl: "https://github.com/xFalzz/MacOS-clone",
    caseStudySlug: "macos-clone",
    image: MacOSImage,
    type: "macOS Desktop Experience | 8 GitHub Stars & Draggable Window Manager",
    stack: ["Preact", "TypeScript", "SCSS"],
    price: "Free",
    category: "Web Application",
  },
  {
    name: "Kost Putri Afifa",
    url: "https://www.kostafifa.my.id/",
    caseStudySlug: "kost-putri-afifa",
    image: KostAfifaImage,
    type: "Freelance Client Project | Yogyakarta Hospitality & Room Gallery",
    stack: ["Next 15", "React 19", "TS", "Firebase"],
    price: "Locked",
    category: "Client Project",
  },
  {
    name: "sinopsisp",
    url: "https://sinopsisp.vercel.app",
    repoUrl: "https://github.com/xFalzz/sinopsisp",
    caseStudySlug: "sinopsisp",
    image: SinopsispImage,
    type: "Film & Game Analysis Blog | 4 GitHub Stars & Headless CMS",
    stack: ["Next", "TS", "Tailwind", "CMS"],
    price: "Free",
    category: "Web Application",
  },
  {
    name: "Website XII MM 2",
    url: "https://xiidusemulti2.vercel.app",
    repoUrl: "https://github.com/xFalzz/Website-KelasMM2",
    caseStudySlug: "website-xii-mm-2",
    image: KelasMM2Image,
    type: "SMK N 2 Sewon Memory Archive | 7 GitHub Stars & Zero-Dep Static Web",
    stack: ["JavaScript", "HTML5", "CSS3"],
    price: "Free",
    category: "Web Application",
  },
  {
    name: "Snakes Community",
    url: "https://snakes-zeta.vercel.app/",
    repoUrl: "https://github.com/xFalzz/Snakes",
    caseStudySlug: "snakes-community",
    image: SnakesImage,
    type: "Herpetology Community Platform | 5 GitHub Stars & Species Directory",
    stack: ["JavaScript", "Tailwind", "Node.js"],
    price: "Free",
    category: "Web Application",
  },
];

const Page = () => {
  return (
    <section
      id="projects"
      className="flex h-full w-full grow flex-col bg-background text-foreground"
    >
      <header className="border-b border-border/80">
        <div className="pad-x flex flex-col gap-4 py-14 md:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Projects · 2024 to 2026 · All 13 Works Include Full Case Studies
          </p>
          <h1 className="font-sans text-[clamp(2.4rem,5.8vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-foreground">
            <KineticLineReveal immediate>
              <span className="block">Featured &amp; Open Source Works</span>
            </KineticLineReveal>
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Fullstack platforms, Optical Print Proof QR tooling, procedural 3D WebGL exhibitions, computer-vision prototypes, and developer tools built with Next.js, Svelte 5, TypeScript, Prisma, Python, and Google Cloud.
          </p>
        </div>
      </header>

      <div className="py-10 md:py-14">
        <ProjectShowcase projects={Projects} />
      </div>

      <TechStack />
    </section>
  );
};

export default Page;
