export interface CaseStudy {
  slug: string;
  index: string;
  title: string;
  nativeScript?: string;
  subtitle: string;
  year: string;
  context: string;
  role: string;
  category: string;
  liveUrl: string;
  repoUrl: string;
  extraUrl?: { label: string; href: string };
  image?: string;
  imageAlt: string;
  summary: string;
  problem: string;
  solution: string;
  stack: string[];
  architecture: Array<{
    title: string;
    detail: string;
  }>;
  highlights: Array<{
    label: string;
    value: string;
  }>;
  tradeoffs: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "kelir",
    index: "01",
    title: "Kelir",
    nativeScript: "ꦏꦼꦭꦶꦂ",
    subtitle: "Spatial 3D WebGL exhibition, Digital Twin CAD studio, and reference-grounded cultural AI.",
    year: "2026",
    context: "Competition Project",
    role: "Fullstack & Creative 3D Engineer",
    category: "Spatial 3D & Cultural AI",
    liveUrl: "https://kelir-phi.vercel.app/",
    repoUrl: "https://github.com/xFalzz/kelir",
    image: "/images/projects/kelir.png",
    imageAlt: "Kelir 3D spatial Pendopo diorama showcasing five Indonesian cultural heritage artifacts",
    summary:
      "Kelir maps five Indonesian heritage artifacts (keris, gamelan saron, batik, joglo architecture, and wayang kulit) into five procedural WebGL 3D rooms with CAD anatomy inspection, local 21-point MediaPipe hand gestures, and a reference-grounded AI guide.",
    problem:
      "Cultural heritage archives on the web are usually static photo galleries or dense PDF lists. Visitors rarely get to inspect the physical geometry of a keris, hear how a gamelan saron resonates, or interact with wayang kulit proportions without installing heavy desktop software.",
    solution:
      "Built an offline-capable Progressive Web App in Svelte 5 and procedural Three.js WebGL where every artifact is inspectable across 16 anatomical 3D points, controlled by mouse, keyboard, or local browser MediaPipe hand tracking, accompanied by Web Audio karawitan synthesis and a BM25-grounded AI curator.",
    stack: [
      "Svelte 5 (Runes)",
      "TypeScript 5.8",
      "Three.js WebGL PBR/CAD",
      "MediaPipe Hands",
      "Web Audio API",
      "Gemini + Okapi BM25",
      "Offline PWA",
    ],
    architecture: [
      {
        title: "Five Spatial Exhibition Rooms",
        detail:
          "Structured across Beranda diorama, Digital Twin CAD anatomy studio, Coverflow archive, two-hand Pakeliran shadow stage, and Aksara & AI lab.",
      },
      {
        title: "Local 21-Point Hand Gesture Kinematics",
        detail:
          "Runs MediaPipe Hands directly in the browser so visitors can rotate 3D artifacts and control the wayang stage without streaming webcam frames to a backend.",
      },
      {
        title: "Procedural Karawitan Synthesis & Hanacaraka Lab",
        detail:
          "Synthesizes Javanese gamelan tones in real time using the Web Audio API alongside an interactive laboratory for 86 Unicode Hanacaraka characters (U+A980 to U+A9DF).",
      },
      {
        title: "Pamomong Nusantara Grounded AI Agent",
        detail:
          "Combines Okapi BM25 lexical retrieval with five-stage safety checks over curated S1 to S7 references (UNESCO ICH, Museum Sonobudoyo, Kemdikbud RI, Perpusnas RI).",
      },
    ],
    highlights: [
      { label: "Spatial Rooms", value: "5 WebGL Scenes" },
      { label: "3D Anatomy Points", value: "16 CAD Markers" },
      { label: "Hanacaraka Script", value: "86 Unicode Glyphs" },
      { label: "Automated QA", value: "95 Vitest / 8 Playwright" },
    ],
    tradeoffs: [
      "Used procedural Three.js PBR/CAD geometry instead of multi-hundred-megabyte raw photogrammetry meshes so the app stays responsive and cacheable as an offline PWA.",
      "Paired Okapi BM25 retrieval ahead of LLM generation so cultural answers stay grounded in curated S1 to S7 references rather than unverified model recall.",
      "Kept MediaPipe inference client-side to preserve visitor privacy and eliminate round-trip gesture latency.",
    ],
  },
  {
    slug: "verdara",
    index: "02",
    title: "Verdara",
    subtitle: "Interactive 3D Living Eco-Town and spatial AI upgrade advisor for household climate resilience.",
    year: "2026",
    context: "Meta Global AI Hackathon by Cerebral Valley",
    role: "Fullstack & Spatial AI Engineer",
    category: "Spatial AI & 3D Simulation",
    liveUrl: "https://verdaraa.vercel.app/",
    repoUrl: "https://github.com/xFalzz/verdara",
    image: "/images/projects/verdara.png",
    imageAlt: "Verdara 3D living eco-town interface with Meta SAM 3.1 spatial segmentation and solar calculations",
    summary:
      "Developed for the Meta Global AI Hackathon by Cerebral Valley, Verdara turns any city or home photo into an interactive 3D eco-town, calculating solar generation, rainwater capture, and recycling savings guided by three Meta AI specialists.",
    problem:
      "Homeowners and students evaluating solar panels, rainwater catchment, or recycling upgrades face abstract spreadsheets and region-generic estimates that do not reflect their actual roof area or local climate.",
    solution:
      "Combined Meta SAM 3.1 spatial image segmentation with an interactive 3D Three.js town canvas and ERAG physics-calibrated estimators across 105+ countries, letting users toggle Normal Day, Storm Surge, and AI Solution states in real time.",
    stack: [
      "Next.js 15",
      "TypeScript",
      "Meta SAM 3.1",
      "Meta AI Specialists",
      "Three.js / R3F",
      "Tailwind CSS",
    ],
    architecture: [
      {
        title: "Meta SAM 3.1 Spatial Segmentation",
        detail:
          "Extracts usable rooftop and plot regions from a user-uploaded home photo to feed realistic surface area into solar and rainwater simulations.",
      },
      {
        title: "Interactive 3D Eco-District Stage",
        detail:
          "Orbitable 3D residential plot supporting live scenario switches between Normal Day, Storm Surge, AI Solution, and Night Glow states.",
      },
      {
        title: "ERAG Climate Calibration Across 105+ Countries",
        detail:
          "Adjusts solar kWp output, precipitation capture, and local currency savings across 10 curated country decks and global city presets.",
      },
      {
        title: "Three Meta AI Upgrade Specialists",
        detail:
          "Dedicated domain personas translating raw physics outputs into prioritized, step-by-step home upgrade plans.",
      },
    ],
    highlights: [
      { label: "Event", value: "Meta Global AI Hackathon" },
      { label: "Organizer", value: "Cerebral Valley" },
      { label: "Geo Calibration", value: "105+ Countries" },
      { label: "Vision Core", value: "Meta SAM 3.1" },
    ],
    tradeoffs: [
      "Built deterministic ERAG calculation formulas outside the LLM so kWp, rainwater liters, and cost figures remain reproducible while Meta AI focuses on reasoning and guidance.",
      "Separated chapter navigation and 3D orbit controls so desktop and mobile users can inspect both the brief and the live 3D town without scroll-jacking.",
    ],
  },
  {
    slug: "nawfal-ui",
    index: "03",
    title: "Nawfal UI Kit",
    subtitle: "Source-owned monochrome React and multi-framework component library with CLI distribution.",
    year: "2026",
    context: "Open Source Ecosystem (v5.5.0)",
    role: "Creator & Maintainer",
    category: "Design System & Developer Tooling",
    liveUrl: "https://nawfal.site/components",
    repoUrl: "https://github.com/xFalzz/nawfal-ui",
    extraUrl: {
      label: "NPM Package",
      href: "https://www.npmjs.com/package/nawfal-ui",
    },
    imageAlt: "Nawfal UI Kit monochrome component workbench and multi-framework CLI architecture",
    summary:
      "An open-source collection of 92 monochrome components, 32 production templates, 10 developer utilities, and a CLI engine (npx nawfal-ui@latest) delivering uncompiled source code for React TypeScript, React JavaScript, Vue 3 SFC, and Vanilla HTML + Tailwind.",
    problem:
      "Compiled component libraries lock teams into opinionated runtime wrappers and version conflicts, while most copy-paste kits cover only basic buttons and forms without AI interfaces, audio controls, or telemetry patterns.",
    solution:
      "Engineered a source-owned registry of 92 components spanning Fintech & Commerce, Workflow & Collaboration, DevTools & System Ops, Security & RBAC, Enterprise Data, AI Operations, and Kinetic Motion, an interactive Design Studio workbench with fullscreen dialog inspection and framework conversion, and a zero-config Node CLI published to NPM as nawfal-ui.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Node.js CLI",
      "Vue 3 & HTML5 Templates",
    ],
    architecture: [
      {
        title: "Source-Owned CLI Distribution",
        detail:
          "Supports `npx nawfal-ui@latest init [--js]` and `add <component> [--ts|--js|--vue|--html]`, writing editable files straight into `components/uikit/`.",
      },
      {
        title: "92 Categorized Components",
        detail:
          "Covers Fintech & Commerce builders, Workflow & Collaboration tools, DevTools (.env, Cron, REST, JSONPath), Security/RBAC matrices, AI model routing & RAG viewers, telemetry grids, audio players, and kinetic motion primitives.",
      },
      {
        title: "Live Design Studio & Multi-Framework Converter",
        detail:
          "Lets developers tune radius, border width, and light/dark surfaces live and export syntax-ready TSX, JSX, Vue 3, or HTML snippets.",
      },
      {
        title: "Code-Split Workbench Tabs",
        detail:
          "Dynamically loads documentation, playground, templates, tools, learn academy, and Firestore community modules on demand.",
      },
    ],
    highlights: [
      { label: "Components", value: "92 Verified" },
      { label: "Export Targets", value: "TSX / JSX / Vue / HTML" },
      { label: "Package", value: "npm: nawfal-ui" },
      { label: "License", value: "MIT Open Source" },
    ],
    tradeoffs: [
      "Chose copy-paste source ownership over a black-box npm runtime package so adopting teams can customize markup, motion, and Tailwind tokens without fighting overrides.",
      "Enforced a strict monochrome token base so components drop cleanly into existing brand palettes without clashing accents.",
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((item) => item.slug === slug);
}
