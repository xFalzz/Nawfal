import type { Metadata } from "next";

// Components
import { ProjectShowcase } from "@/components/projects/project-showcase";
import TechStack from "@/components/macro/tech-stack";
import { KineticLineReveal } from "@/components/motion/kinetic-scroll";

// Assets
import KelirImage from "@/public/images/projects/kelir.png";
import VerdaraImage from "@/public/images/projects/verdara.png";
import MacOSImage from "@/public/images/projects/MacOS-clone.jpg";
import QRQuickImage from "@/public/images/projects/OpenGraphIMG.jpg";
import ParticleFlowSquashImage from "@/public/images/projects/particleflowsquash.png";
import MoveiHubImage from "@/public/images/projects/MoveiHub.png";
import KostAfifaImage from "@/public/images/projects/kost-afifa.png";
import KuraImage from "@/public/images/projects/kura.png";
import HijaraImage from "@/public/images/projects/hijara.png";
import NexusVisionImage from "@/public/images/projects/nexus-vision.png";
import SinopsispImage from "@/public/images/projects/sinopsisp.png";
import KelasMM2Image from "@/public/images/projects/xiimm2.png";
import SnakesImage from "@/public/images/projects/snakess.png";

export const metadata: Metadata = {
  title: "Engineering Projects & Architecture",
  description:
    "Fullstack software engineering and AI projects built by Nawfal Irfan Ramadhan, including Kelir (3D Spatial Cultural Heritage & AI), Verdara (Meta Global AI Hackathon by Cerebral Valley), Nawfal UI Kit, Hijara, macOS Sequoia Clone, and KURA.",
  keywords: [
    "Nawfal Irfan Ramadhan Projects",
    "Kelir Spatial Cultural Heritage",
    "Kelir WebGL 3D",
    "Verdara Spatial Eco-Twin",
    "Meta Global AI Hackathon",
    "Cerebral Valley Hackathon",
    "Meta SAM 3.1",
    "Nawfal Portfolio Projects",
    "Hijara Store E-Commerce",
    "macOS Clone Next.js",
    "KURA AI",
    "Nawfal UI Kit",
    "Fullstack React Projects",
  ],
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Engineering Projects & Architecture | Nawfal Irfan Ramadhan",
    description:
      "Production fullstack web applications, 3D spatial interfaces, and open-source tools built by Nawfal Irfan Ramadhan, featuring Kelir and Verdara.",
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
    name: "Hijara - AI Sustainability Platform",
    url: "https://hijara.vercel.app/",
    image: HijaraImage,
    type: "Google #JuaraVibeCoding Project",
    stack: ["Gemini Vision", "Cloud Run", "Next 15"],
    price: "Live",
    category: "AI & Cloud",
  },
  {
    name: "KURA - Game Encyclopedia",
    url: "https://kuraa.vercel.app",
    image: KuraImage,
    type: "Personal Project | 897k+ Games",
    stack: ["Next", "TS", "RAWG API", "Firebase"],
    price: "Free",
    category: "Web Application",
  },
  {
    name: "MoveiHub",
    url: "https://moveihub.vercel.app/",
    image: MoveiHubImage,
    type: "Personal Project | 21 Stars",
    stack: ["Next", "TS", "TMDB", "OpenAI"],
    price: "Free",
    category: "Web Application",
  },
  {
    name: "Particle Flow Squash",
    url: "https://particleflowsquash.vercel.app/",
    image: ParticleFlowSquashImage,
    type: "3D Gesture Interaction",
    stack: ["MediaPipe", "R3F", "Three.js", "TS"],
    price: "Free",
    category: "AI & 3D Graphics",
  },
  {
    name: "nexus-vision",
    url: "https://github.com/xFalzz/nexus-vision",
    image: NexusVisionImage,
    type: "Python AI Productivity Studio",
    stack: ["Python", "OpenCV", "MediaPipe", "AI"],
    price: "Free",
    category: "AI & Automation",
  },
  {
    name: "MacOS Clone",
    url: "https://github.com/xFalzz/MacOS-clone",
    image: MacOSImage,
    type: "macOS Desktop Experience | 8 Stars",
    stack: ["Preact", "TypeScript", "SCSS"],
    price: "Free",
    category: "Web Application",
  },
  {
    name: "Kost Putri Afifa",
    url: "https://www.kostafifa.my.id/",
    image: KostAfifaImage,
    type: "Freelance Client Project",
    stack: ["Next 15", "React 19", "TS", "Firebase"],
    price: "Locked",
    category: "Client Project",
  },
  {
    name: "QRQuick",
    url: "https://qrquicks.vercel.app/",
    image: QRQuickImage,
    type: "QR Code Platform | 4 Stars",
    stack: ["TypeScript", "Next", "Prisma"],
    price: "Free",
    category: "Utility Tool",
  },
  {
    name: "sinopsisp",
    url: "https://sinopsisp.vercel.app",
    image: SinopsispImage,
    type: "Film & Game Analysis Blog",
    stack: ["Next", "TS", "Tailwind", "CMS"],
    price: "Free",
    category: "Web Application",
  },
  {
    name: "Website XII MM 2",
    url: "https://xiidusemulti2.vercel.app",
    image: KelasMM2Image,
    type: "SMK N 2 Sewon Memory Archive",
    stack: ["JavaScript", "HTML5", "CSS3"],
    price: "Free",
    category: "Web Application",
  },
  {
    name: "Snakes Community",
    url: "https://snakes-zeta.vercel.app/",
    image: SnakesImage,
    type: "Herpetology Community Platform",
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
      <header className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="kinetic-grid-bg pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_80%)]"
        />
        <div className="pad-x relative z-10 flex flex-col gap-5 py-12 md:py-16 lg:py-20">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            <span>Selected Engineering Archive (2024 - 2026)</span>
            <span className="tabular-nums">{Projects.length} Shipped Builds</span>
          </div>
          <h1 className="font-display text-[clamp(2.5rem,6.4vw,5.4rem)] font-bold uppercase leading-[0.94] tracking-[-0.04em] text-foreground">
            <KineticLineReveal immediate>
              <span className="block">Featured &amp;</span>
            </KineticLineReveal>
            <KineticLineReveal immediate delay={0.08}>
              <span className="block text-muted-foreground">
                Open Source Works.
              </span>
            </KineticLineReveal>
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Production fullstack platforms, procedural 3D WebGL exhibitions, computer-vision prototypes, and source-owned developer tools engineered with Next.js, Svelte 5, TypeScript, Python, and Google Cloud.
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
