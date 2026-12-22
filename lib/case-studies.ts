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
  liveUrl?: string;
  repoUrl?: string;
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
    subtitle:
      "Spatial 3D WebGL exhibition, Digital Twin CAD studio, and reference-grounded cultural AI.",
    year: "2026",
    context: "Competition Project",
    role: "Fullstack & Creative 3D Engineer",
    category: "Spatial 3D & Cultural AI",
    liveUrl: "https://kelir-phi.vercel.app/",
    repoUrl: "https://github.com/xFalzz/kelir",
    image: "/images/projects/kelir.png",
    imageAlt:
      "Kelir 3D spatial Pendopo diorama showcasing five Indonesian cultural heritage artifacts",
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
    subtitle:
      "Interactive 3D Living Eco-Town and spatial AI upgrade advisor for household climate resilience.",
    year: "2026",
    context: "Meta Global AI Hackathon by Cerebral Valley",
    role: "Fullstack & Spatial AI Engineer",
    category: "Spatial AI & 3D Simulation",
    liveUrl: "https://verdaraa.vercel.app/",
    repoUrl: "https://github.com/xFalzz/verdara",
    image: "/images/projects/verdara.png",
    imageAlt:
      "Verdara 3D living eco-town interface with Meta SAM 3.1 spatial segmentation and solar calculations",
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
    slug: "qrquick",
    index: "03",
    title: "QRQuick",
    subtitle:
      "Optical Print Proof QR Studio, Smart URL Shortener, QRIS Standee Maker, and Gemini AI campaign platform.",
    year: "2026",
    context: "Fullstack Production Platform (v5.0)",
    role: "Creator & Fullstack Engineer",
    category: "SaaS, Developer Tooling & AI",
    liveUrl: "https://qrquicks.vercel.app/",
    repoUrl: "https://github.com/xFalzz/QRQuick",
    image: "/images/projects/qrquick.png",
    imageAlt:
      "QRQuick Optical Print Proof QR Studio, Instant URL Shortener, and Live Analytics platform",
    summary:
      "A bilingual (EN / ID), print-ready QR Code Studio, Smart URL Shortener, Bulk CSV-to-ZIP Generator, EMVCo CRC-16 QRIS Cashier Standee Maker, and Gemini AI Studio built with Next.js 16, React 19, Tailwind CSS 4, Better Auth, and Prisma 7 + PostgreSQL.",
    problem:
      "Many free QR code generators quietly inject expiring redirect links, ship low-contrast codes that fail on physical store standees, or require paid accounts just to inspect scan analytics, build bulk print sheets, or verify Indonesian QRIS payment payloads.",
    solution:
      "Engineered an Optical Print Proof platform that guarantees permanent zero-redirect static QR codes alongside dynamic smart links with scrypt-hashed password gates, iOS/Android routing, live jsQR round-trip decoder verification, print-shop vector/PDF standee exports, and server-managed Gemini AI campaign tools.",
    stack: [
      "Next.js 16 (Turbopack)",
      "React 19",
      "Tailwind CSS 4",
      "Prisma 7 + PostgreSQL",
      "Better Auth",
      "Gemini AI (@google/genai)",
      "jsPDF / jsQR / JSZip",
      "Vitest",
    ],
    architecture: [
      {
        title: "Pro QR Studio & Print-Shop Export Pipeline",
        detail:
          "Supports 14 QR types (URL + UTM, WiFi, WhatsApp, vCard 3.0, Calendar, PDF, Apps, etc.) with live WCAG contrast validation, jsQR decoder checks, 2048px PNG/WEBP, Vector SVG, A6 standee PDFs, and A4 12-up sticker sheets.",
      },
      {
        title: "Smart URL Shortener & Live Scan Analytics",
        detail:
          "Provides custom aliases, UTM campaign tags, click limits, scheduled expiration, scrypt-hashed password gates, iOS/Android OS routing, 14-day scan graphs, CSV export, and private X-Edit-Token link control.",
      },
      {
        title: "Client-Side EMVCo QRIS CRC-16 Verifier & Bulk ZIP",
        detail:
          "Parses Indonesian QRIS payloads 100% client-side with CRC-16/CCITT-FALSE verification and mandatory byte-for-byte jsQR checks before A6/A5 standee export, plus local Bulk CSV-to-ZIP generation for up to 100 codes.",
      },
      {
        title: "Server-Managed QRQuick AI & REST API v1",
        detail:
          "Powers Photo-to-QR, Brand-DNA Styler, and Campaign/UTM Planner via server-managed Gemini API protected by IP rate quotas, magic-byte file checks, prompt-injection fencing, REST API v1, and /llms.txt.",
      },
    ],
    highlights: [
      { label: "QR Formats", value: "14 Types + Bulk 100" },
      { label: "Print Output", value: "SVG / 2048px / A6 & A4 PDF" },
      { label: "Payment Safety", value: "QRIS CRC-16 Verified" },
      { label: "Stack", value: "Next 16 · Prisma 7 · PG" },
    ],
    tradeoffs: [
      "Separated static QR codes (zero hidden redirects, permanently offline) from dynamic tracked links so merchants never lose printed signage if they choose static output.",
      "Kept QRIS parsing and Bulk CSV-to-ZIP generation 100% client-side to protect merchant payment payloads and remove server memory bottlenecks.",
      "Enforced server-managed Gemini API keys with per-IP burst/daily quotas and binary magic-byte inspection instead of exposing BYOK keys or risking abuse.",
    ],
  },
  {
    slug: "hijara",
    index: "04",
    title: "Hijara",
    subtitle:
      "AI-powered sustainability intelligence platform with Gemini Vision analysis and Cloud Run delivery.",
    year: "2026",
    context: "Google #JuaraVibeCoding Winning Project",
    role: "Fullstack & AI Engineer",
    category: "AI & Cloud",
    liveUrl: "https://hijara.vercel.app/",
    image: "/images/projects/hijara.png",
    imageAlt:
      "Hijara AI sustainability platform powered by Gemini Vision and Google Cloud Run",
    summary:
      "Built for Google Cloud #JuaraVibeCoding, Hijara combines multimodal Gemini Vision recognition with Next.js 15 and Google Cloud Run to turn everyday sustainability questions and visual waste checks into clear, actionable guidance.",
    problem:
      "Everyday users trying to sort waste, assess eco-friendly habits, or estimate environmental footprints struggle to translate broad sustainability guidelines into concrete decisions for the items in front of them.",
    solution:
      "Designed a responsive Next.js 15 web application backed by Gemini Vision and serverless Google Cloud Run endpoints that classifies photographed items, explains disposal or reuse paths, and structures eco-impact feedback clearly.",
    stack: [
      "Next.js 15",
      "TypeScript",
      "Gemini Vision API",
      "Google Cloud Run",
      "Tailwind CSS",
    ],
    architecture: [
      {
        title: "Multimodal Gemini Vision Pipeline",
        detail:
          "Accepts user-captured images and natural language prompts to identify materials, recyclability classifications, and practical reuse recommendations.",
      },
      {
        title: "Serverless Cloud Run Execution",
        detail:
          "Runs scalable backend inference and request handling on Google Cloud Run with automatic scale-to-zero efficiency.",
      },
      {
        title: "Structured Eco-Guidance Interface",
        detail:
          "Transforms model output into scannable sustainability steps, impact notes, and clear action cards optimized for mobile capture.",
      },
      {
        title: "Fast Edge Frontend Delivery",
        detail:
          "Pairs Next.js 15 App Router streaming with crisp loading and error fallbacks for low-latency interaction across devices.",
      },
    ],
    highlights: [
      { label: "Recognition", value: "Google #JuaraVibeCoding" },
      { label: "AI Engine", value: "Gemini Vision" },
      { label: "Cloud Runtime", value: "Google Cloud Run" },
      { label: "Framework", value: "Next.js 15" },
    ],
    tradeoffs: [
      "Constrained Gemini responses to structured sustainability action formats so users receive clear sorting and reuse instructions instead of open-ended essays.",
      "Used serverless Cloud Run rather than an always-on VM to match bursty hackathon and public demo traffic with predictable cost.",
    ],
  },
  {
    slug: "nawfal-ui",
    index: "05",
    title: "Nawfal UI Kit",
    subtitle:
      "Source-owned monochrome React and multi-framework component library with CLI distribution.",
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
    imageAlt:
      "Nawfal UI Kit monochrome component workbench and multi-framework CLI architecture",
    summary:
      "An open-source collection of 92 monochrome components, 32 production templates, 10 developer utilities, and a CLI engine (npx nawfal-ui@latest) delivering uncompiled source code for React TypeScript, React JavaScript, Vue 3 SFC, and Vanilla HTML + Tailwind.",
    problem:
      "Compiled component libraries lock teams into opinionated runtime wrappers and version conflicts, while most copy-paste kits cover only basic buttons and forms without AI interfaces, fintech builders, RBAC matrices, or DevTools panels.",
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
      { label: "Templates & Tools", value: "32 Blocks / 10 Tools" },
      { label: "Export Targets", value: "TSX / JSX / Vue / HTML" },
      { label: "Package", value: "npm: nawfal-ui" },
    ],
    tradeoffs: [
      "Chose copy-paste source ownership over a black-box npm runtime package so adopting teams can customize markup, motion, and Tailwind tokens without fighting overrides.",
      "Enforced a strict monochrome token base so components drop cleanly into existing brand palettes without clashing accents.",
    ],
  },
  {
    slug: "kura",
    index: "06",
    title: "KURA",
    subtitle:
      "Video game encyclopedia and discovery platform indexing 897,000+ titles across platforms and genres.",
    year: "2025",
    context: "Personal Fullstack Project",
    role: "Fullstack Web Engineer",
    category: "Web Application",
    liveUrl: "https://kuraa.vercel.app",
    repoUrl: "https://github.com/xFalzz/KURA",
    image: "/images/projects/kura.png",
    imageAlt:
      "KURA video game encyclopedia interface with platform search and game library details",
    summary:
      "KURA is a Next.js and TypeScript video game encyclopedia powered by the RAWG API and Firebase, enabling gamers to search, filter, and bookmark across more than 897,000 titles by genre, platform, rating, and release year.",
    problem:
      "Discovering niche or cross-platform games across decades of releases often requires jumping between cluttered store pages, fragmented wiki entries, and slow search tables.",
    solution:
      "Built a clean, fast discovery interface in Next.js and TypeScript backed by the RAWG catalog API and Firebase persistence so users can filter huge game catalogs effortlessly and save favorites in one place.",
    stack: ["Next.js", "TypeScript", "RAWG API", "Firebase", "Tailwind CSS"],
    architecture: [
      {
        title: "Multi-Facet RAWG Catalog Querying",
        detail:
          "Supports fast filtering across 897k+ games by platform, genre, release window, and search keywords with paginated fetching.",
      },
      {
        title: "Rich Game Detail Views",
        detail:
          "Aggregates release metadata, screenshots, platform availability, ratings, and publisher information into scannable detail pages.",
      },
      {
        title: "Firebase User Favorites & Sync",
        detail:
          "Persists saved game lists and user library state via Firebase so favorite collections stay accessible across sessions.",
      },
      {
        title: "Responsive Media Grid",
        detail:
          "Uses responsive card aspect ratios and lazy-loaded artwork to browse large visual catalogs smoothly on desktop and mobile.",
      },
    ],
    highlights: [
      { label: "Catalog Scale", value: "897k+ Titles" },
      { label: "Data Source", value: "RAWG API" },
      { label: "Persistence", value: "Firebase" },
      { label: "GitHub", value: "3 Stars · Open Source" },
    ],
    tradeoffs: [
      "Relied on server-side and paginated RAWG queries instead of mirroring hundreds of thousands of game records locally, keeping infrastructure lightweight and always current.",
      "Used Firebase for lightweight bookmarking and user state rather than provisioning a separate relational cluster for a discovery-first app.",
    ],
  },
  {
    slug: "moveihub",
    index: "07",
    title: "MoveiHub",
    subtitle:
      "Global cinema intelligence, head-to-head Compare Studio, MoveiBot AI Concierge, and a 90-film 100% legal ad-free Screening Room.",
    year: "2026",
    context: "Open Source Production Platform (26 GitHub Stars)",
    role: "Creator & Fullstack Engineer",
    category: "Fullstack Cinema Platform & AI",
    liveUrl: "https://moveihub.vercel.app/",
    repoUrl: "https://github.com/xFalzz/MoveiHub",
    image: "/images/projects/MoveiHub.jpg",
    imageAlt:
      "MoveiHub Noir Celluloid editorial home spotlight with Top 10 rail, Vault, regional switcher, and MoveiBot AI Concierge",
    summary:
      "MoveiHub is a bilingual (EN / ID) global cinema platform built with Next.js 15.5, React 19, TypeScript, Tailwind CSS 4, Prisma + PostgreSQL, Vercel AI SDK, and hls.js. It unifies real-time TMDB film and series dossiers, a Compare Studio, a 90-film 100% legal ad-free Screening Room, a MoveiBot AI Concierge, a Filmmaker Creator Portal, and a Zero-Trust Admin CMS.",
    problem:
      "Film discovery sites either trap users in cluttered ad-ridden streams or stop at static TMDB posters without comparing budgets/ROI, verifying regional legal streaming availability, or offering legal independent and classic cinema playback in one cohesive workspace.",
    solution:
      "Engineered a Noir Celluloid & Projector Gold cinema platform pairing live TMDB intelligence and head-to-head title comparison with a 90-film zero-ad legal Screening Room (custom hls.js + MP4 theater), a tool-calling MoveiBot AI Concierge, Taste DNA recommendations, and a PostgreSQL-backed Creator & Admin CMS.",
    stack: [
      "Next.js 15.5",
      "React 19",
      "TypeScript (Strict)",
      "Tailwind CSS 4",
      "Prisma 6 + PostgreSQL",
      "Vercel AI SDK (Gemini + OpenAI)",
      "hls.js & Bunny Stream",
      "TMDB API",
      "Zod",
    ],
    architecture: [
      {
        title: "90-Film 100% Legal Ad-Free Screening Room (/watch)",
        detail:
          "Curates 49 modern 2010 to 2025 festival/indie films and 41 restored zero-ad classics sourced strictly from Public Domain, Creative Commons, official studio free releases, and direct filmmaker agreements, complete with Taste DNA Match, Continue Watching, and 6 Viewing Mood presets.",
      },
      {
        title: "Native Ad-Free Cinema Player & Signed HLS (/watch/[slug])",
        detail:
          "Delivers signed stream authorization (/api/stream/authorize) into a custom HTML5 + hls.js player supporting Cinema Mode, WebVTT subtitles, keyboard shortcuts, Resume Watching, and Double-Feature Pairing.",
      },
      {
        title: "Cinema Compare Studio (/compare) & Regional OTT",
        detail:
          "Compares titles side by side across TMDB ratings, runtime, production budget, global box office ROI, shared genre DNA, creative credits, and region-aware legal OTT providers in English and Bahasa Indonesia.",
      },
      {
        title: "MoveiBot AI Concierge (/ai) & Zero-Trust CMS",
        detail:
          "Powered by Vercel AI SDK (@ai-sdk/google and @ai-sdk/openai) with live catalog tool-calling, direct Screening Room playback cards, spoiler protection, a Filmmaker Creator Portal (/creators), and a Prisma + PostgreSQL Admin Studio.",
      },
    ],
    highlights: [
      { label: "Community", value: "26 GitHub Stars" },
      { label: "Screening Room", value: "90 Legal Ad-Free Films" },
      { label: "AI Concierge", value: "MoveiBot (AI SDK)" },
      { label: "Stack", value: "Next 15.5 · Prisma · HLS" },
    ],
    tradeoffs: [
      "Enforced a strict 100% legal, zero-video-ad policy with signed stream authorization instead of embedding ad-heavy third-party iframes, protecting viewer experience and copyright integrity.",
      "Built MoveiBot on Vercel AI SDK with live catalog tool-calling and spoiler guardrails rather than ungrounded chat so every recommendation links cleanly to real titles, Screening Room playback, and regional OTT availability.",
      "Split PostgreSQL (Prisma 6) for Screening Room curation, Creator Portal submissions, and CMS workflows from real-time TMDB API calls so global film metadata stays fresh without duplicating external catalogs.",
    ],
  },
  {
    slug: "particle-flow-squash",
    index: "08",
    title: "Particle Flow Squash",
    subtitle:
      "Real-time 15,000-particle 3D WebGL simulation controlled by browser MediaPipe hand gestures.",
    year: "2025",
    context: "Creative 3D & Computer Vision Experiment",
    role: "Creative Technologist & 3D Engineer",
    category: "AI & 3D Graphics",
    liveUrl: "https://particleflowsquash.vercel.app/",
    repoUrl: "https://github.com/xFalzz/Particle-Flow-Squash",
    image: "/images/projects/particleflowsquash.png",
    imageAlt:
      "Particle Flow Squash 15,000-particle 3D WebGL canvas driven by real-time MediaPipe hand tracking",
    summary:
      "Particle Flow Squash fuses browser computer vision with GPU-accelerated 3D graphics, letting users compress, expand, and sculpt a 15,000-particle Three.js field in real time using natural hand gestures tracked by MediaPipe.",
    problem:
      "Most web-based particle visualizations are passive background loops that only react to mouse hover, missing the tactile responsiveness of physical spatial interaction.",
    solution:
      "Engineered a React Three Fiber and custom shader simulation coupled directly to client-side MediaPipe hand landmark coordinates so hand openness, pinch distance, and palm velocity drive particle squash and flow physics in real time.",
    stack: [
      "TypeScript",
      "React Three Fiber",
      "Three.js",
      "MediaPipe Hands",
      "GLSL Shaders",
      "WebGL",
    ],
    architecture: [
      {
        title: "15,000-Particle GPU Buffer Field",
        detail:
          "Updates thousands of particle positions and squash dynamics inside typed WebGL buffer attributes for fluid frame rates.",
      },
      {
        title: "Real-Time MediaPipe Landmark Tracking",
        detail:
          "Extracts 21 hand landmarks locally in the browser and maps finger spread and pinch gestures into continuous force fields.",
      },
      {
        title: "Custom Dynamic Shaders",
        detail:
          "Controls particle scale, luminance falloff, and velocity response directly in GPU shader logic.",
      },
      {
        title: "Zero-Backend Privacy Architecture",
        detail:
          "Processes the entire webcam feed strictly inside browser memory without transmitting any video frames over the network.",
      },
    ],
    highlights: [
      { label: "Particle Count", value: "15,000 GPU Nodes" },
      { label: "Tracking", value: "MediaPipe Hands" },
      { label: "Renderer", value: "React Three Fiber" },
      { label: "Privacy", value: "100% Client-Side" },
    ],
    tradeoffs: [
      "Used WebGL buffer geometry and GPU shader calculations instead of individual DOM or mesh objects so 15,000 particles stay interactive even while MediaPipe inference runs on the same device.",
      "Applied smoothing interpolation to raw MediaPipe hand coordinates to eliminate webcam jitter during gesture transitions.",
    ],
  },
  {
    slug: "nexus-vision",
    index: "09",
    title: "nexus-vision",
    subtitle:
      "Python AI productivity studio for real-time computer vision, air-drawing gestures, and desktop automation.",
    year: "2025",
    context: "Open Source Python AI Project",
    role: "Creator & Python AI Engineer",
    category: "AI & Automation",
    repoUrl: "https://github.com/xFalzz/nexus-vision",
    image: "/images/projects/nexus-vision.png",
    imageAlt:
      "nexus-vision Python AI computer vision studio for gesture drawing and desktop automation",
    summary:
      "nexus-vision is an open-source Python desktop studio built with OpenCV and MediaPipe that turns a standard webcam into a touchless productivity interface for air-drawing, gesture shortcuts, and local automation.",
    problem:
      "Experimenting with touchless computer vision controls usually requires wiring together separate OpenCV scripts, unstable threshold tuning, and raw coordinate math before getting usable desktop feedback.",
    solution:
      "Unified MediaPipe hand tracking, OpenCV video rendering, gesture state classification, and automation triggers into a clean modular Python studio running locally with low latency.",
    stack: ["Python", "OpenCV", "MediaPipe", "Computer Vision", "Automation"],
    architecture: [
      {
        title: "OpenCV Real-Time Frame Pipeline",
        detail:
          "Captures webcam frames, mirrors natural hand orientation, overlays HUD telemetry, and maintains responsive local rendering.",
      },
      {
        title: "MediaPipe Gesture Classifier",
        detail:
          "Tracks finger state combinations to distinguish active drawing mode, cursor navigation, selection gestures, and canvas clearing.",
      },
      {
        title: "Virtual Air-Drawing Canvas",
        detail:
          "Maintains a persistent layered drawing surface composited smoothly over the live camera view.",
      },
      {
        title: "Modular Desktop Automation Hooks",
        detail:
          "Separates gesture detection from action dispatch so custom shortcuts and automation routines can be added cleanly.",
      },
    ],
    highlights: [
      { label: "Runtime", value: "Local Python 3" },
      { label: "Vision Core", value: "OpenCV + MediaPipe" },
      { label: "Use Cases", value: "Drawing & Automation" },
      { label: "GitHub", value: "3 Stars · Open Source" },
    ],
    tradeoffs: [
      "Kept inference strictly local with lightweight MediaPipe models so the studio runs smoothly on standard laptops without requiring a dedicated CUDA GPU.",
      "Separated frame acquisition, gesture recognition, and action dispatch into clear modules to simplify debugging and gesture threshold tuning.",
    ],
  },
  {
    slug: "macos-clone",
    index: "10",
    title: "MacOS Clone",
    subtitle:
      "Interactive macOS desktop web environment with draggable windows, multitasking dock, and SCSS precision.",
    year: "2024",
    context: "Open Source UI Engineering (8 GitHub Stars)",
    role: "Frontend Engineer",
    category: "Web Application",
    repoUrl: "https://github.com/xFalzz/MacOS-clone",
    image: "/images/projects/MacOS-clone.jpg",
    imageAlt:
      "Interactive macOS desktop clone web application built with Preact, TypeScript, and SCSS",
    summary:
      "A faithful browser recreation of the macOS desktop experience built with Preact, TypeScript, and SCSS, featuring draggable multitasking windows, a magnifying dock, menu bar controls, and interactive built-in apps.",
    problem:
      "Recreating a full desktop window manager inside a browser exposes tricky UI engineering challenges: z-index stacking order, drag/resize bounds, dock magnification physics, and lightweight state updates across simultaneous app windows.",
    solution:
      "Engineered a lightweight Preact and TypeScript desktop shell with centralized window-focus state, smooth SCSS-styled surfaces, interactive system chrome, and responsive window controls without bloated runtime overhead.",
    stack: ["Preact", "TypeScript", "SCSS", "Window Manager State", "CSS Motion"],
    architecture: [
      {
        title: "Centralized Window & Focus Manager",
        detail:
          "Tracks open applications, active z-index elevation, minimize/maximize transitions, and drag coordinates cleanly across concurrent windows.",
      },
      {
        title: "Interactive Dock & Menu Bar Chrome",
        detail:
          "Replicates macOS dock launch/focus behavior alongside a responsive top menu bar with system controls.",
      },
      {
        title: "Lightweight Preact Runtime",
        detail:
          "Uses Preact and strict TypeScript typing to keep bundle size tiny and window drag interactions snappy.",
      },
      {
        title: "Modular SCSS Design Layer",
        detail:
          "Organizes glass surfaces, desktop typography, and app-specific layout stylesheets into maintainable SCSS partials.",
      },
    ],
    highlights: [
      { label: "Community", value: "8 GitHub Stars" },
      { label: "Framework", value: "Preact + TypeScript" },
      { label: "Styling", value: "Modular SCSS" },
      { label: "Focus", value: "Desktop Window UX" },
    ],
    tradeoffs: [
      "Selected Preact over heavier frontend runtimes to maximize responsiveness during simultaneous window dragging and dock hover updates.",
      "Scoped visual translucency and blur effects deliberately to desktop chrome elements so GPU compositing stays smooth across laptops.",
    ],
  },
  {
    slug: "kost-putri-afifa",
    index: "11",
    title: "Kost Putri Afifa",
    subtitle:
      "Production freelance web platform for a women's boarding house in Yogyakarta with room gallery and booking contact.",
    year: "2025",
    context: "Freelance Client Project",
    role: "Fullstack Freelance Developer",
    category: "Client Project",
    liveUrl: "https://www.kostafifa.my.id/",
    image: "/images/projects/kost-afifa.png",
    imageAlt:
      "Kost Putri Afifa production website showcasing room facilities, gallery, and Yogyakarta location",
    summary:
      "Designed and shipped a production marketing and inquiry website for Kost Putri Afifa in Yogyakarta using Next.js 15, React 19, TypeScript, Tailwind CSS 4, and Firebase so prospective tenants can inspect rooms, facilities, pricing, and location quickly.",
    problem:
      "Prospective student tenants and parents searching for safe boarding accommodation in Yogyakarta previously had to rely on scattered chat photos and repeated manual questions about room availability, facilities, and nearby campus access.",
    solution:
      "Delivered a fast, mobile-first Next.js 15 website featuring structured room galleries, facility breakdowns, embedded location context, and direct WhatsApp inquiry flows tailored for parents and students browsing on phones.",
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Firebase",
      "Framer Motion",
      "Radix UI",
    ],
    architecture: [
      {
        title: "Mobile-First Room & Facility Showcase",
        detail:
          "Organizes room types, shared amenities, house rules, and photo galleries for effortless inspection on mobile connections.",
      },
      {
        title: "Firebase-Backed Content & Inquiries",
        detail:
          "Connects site data and client management workflows cleanly with Firebase while keeping public pages fast and SEO-indexable.",
      },
      {
        title: "Accessible Radix UI & Motion Primitives",
        detail:
          "Uses accessible dialog/accordion primitives and subtle Framer Motion transitions for dependable interaction across iOS and Android browsers.",
      },
      {
        title: "Custom Domain & Local SEO Setup",
        detail:
          "Deployed on custom domain kostafifa.my.id with structured metadata to capture local Yogyakarta boarding-house searches.",
      },
    ],
    highlights: [
      { label: "Engagement", value: "Production Client Site" },
      { label: "Domain", value: "kostafifa.my.id" },
      { label: "Stack", value: "Next 15 · React 19" },
      { label: "Backend", value: "Firebase" },
    ],
    tradeoffs: [
      "Prioritized direct WhatsApp inquiry conversion over a complex online checkout flow because boarding-house tenants in Yogyakarta typically schedule an in-person room inspection first.",
      "Kept the client repository private to protect business assets and tenant inquiry configurations while publishing the live production platform.",
    ],
  },
  {
    slug: "sinopsisp",
    index: "12",
    title: "sinopsisp",
    subtitle:
      "Editorial film and video game analysis blog focused on long-form criticism and clean reading typography.",
    year: "2024",
    context: "Personal Editorial Platform (4 GitHub Stars)",
    role: "Fullstack Engineer & Designer",
    category: "Web Application",
    liveUrl: "https://sinopsisp.vercel.app",
    repoUrl: "https://github.com/xFalzz/sinopsisp",
    image: "/images/projects/sinopsisp.png",
    imageAlt:
      "sinopsisp editorial blog for in-depth film reviews and video game analysis",
    summary:
      "sinopsisp is an editorial publication platform built with Next.js, TypeScript, Tailwind CSS, and headless CMS workflows for long-form film reviews, video game critiques, and pop culture essays.",
    problem:
      "Entertainment review sites are frequently overloaded with popups, cluttered sidebars, and cramped text columns that distract readers from deep story and gameplay analysis.",
    solution:
      "Crafted a calm, typography-led Next.js blog with structured CMS publishing, comfortable reading measure, category filtering, and fast static/server rendering.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Headless CMS", "SEO"],
    architecture: [
      {
        title: "Headless CMS Content Pipeline",
        detail:
          "Decouples editorial writing and media management from the Next.js frontend so new reviews publish cleanly without code deploys.",
      },
      {
        title: "Reading-First Editorial Typography",
        detail:
          "Tunes line length, heading hierarchy, and visual pacing specifically for multi-minute film and game essays.",
      },
      {
        title: "SEO-Friendly Dynamic Article Routes",
        detail:
          "Generates clean slug URLs, article metadata, and Open Graph previews for shareable reviews.",
      },
      {
        title: "Responsive Visual Index",
        detail:
          "Pairs cover artwork with crisp category tags and summaries across mobile and desktop grids.",
      },
    ],
    highlights: [
      { label: "Community", value: "4 GitHub Stars" },
      { label: "Content", value: "Headless CMS" },
      { label: "Focus", value: "Long-Form Editorial UX" },
      { label: "Stack", value: "Next.js · TypeScript" },
    ],
    tradeoffs: [
      "Used a headless CMS workflow instead of hardcoding articles in JSX so publishing cadence stays fast while preserving strict TypeScript rendering safety.",
      "Eliminated sidebar ad/widget clutter in favor of single-column article flow to maximize reading completion.",
    ],
  },
  {
    slug: "website-xii-mm-2",
    index: "13",
    title: "Website XII MM 2",
    subtitle:
      "Interactive digital yearbook and memory archive for XII Multimedia 2 at SMK Negeri 2 Sewon.",
    year: "2024",
    context: "School Community Archive (7 GitHub Stars)",
    role: "Lead Creator & Frontend Developer",
    category: "Web Application",
    liveUrl: "https://xiidusemulti2.vercel.app",
    repoUrl: "https://github.com/xFalzz/Website-KelasMM2",
    image: "/images/projects/xiimm2.png",
    imageAlt:
      "Website XII MM 2 digital memory archive for SMK Negeri 2 Sewon Multimedia class",
    summary:
      "Built with pure HTML5, CSS3, and vanilla JavaScript, Website XII MM 2 preserves class photos, student profiles, and shared milestones for XII Multimedia 2 at SMK Negeri 2 Sewon in an always-accessible static archive.",
    problem:
      "Class photos and graduation memories scattered across temporary messaging groups quickly expire or get buried, leaving classmates without a shared place to revisit their school years.",
    solution:
      "Created a lightweight, zero-dependency static web archive with curated galleries, student rosters, and responsive mobile layouts hosted permanently on Vercel.",
    stack: ["JavaScript", "HTML5", "CSS3", "Responsive Grid", "Vercel"],
    architecture: [
      {
        title: "Zero-Dependency Static Architecture",
        detail:
          "Engineered in clean HTML5, CSS3, and vanilla JavaScript so the archive requires zero framework upgrades and stays durable long-term.",
      },
      {
        title: "Curated Class Gallery & Roster",
        detail:
          "Organizes student profiles, class structure, and event memories into a browsable timeline.",
      },
      {
        title: "Mobile-First Sharing Experience",
        detail:
          "Optimized specifically for classmates opening links directly from WhatsApp and Instagram on smartphones.",
      },
      {
        title: "Instant Static Edge Hosting",
        detail:
          "Served via Vercel global CDN for fast image and page loads with minimal payload weight.",
      },
    ],
    highlights: [
      { label: "Community", value: "7 GitHub Stars" },
      { label: "Institution", value: "SMK N 2 Sewon" },
      { label: "Architecture", value: "Zero-Dep Static Web" },
      { label: "Stack", value: "HTML5 · CSS3 · JS" },
    ],
    tradeoffs: [
      "Chose vanilla HTML5, CSS3, and JavaScript over a heavy SPA framework so the memorial site stays fast, easy for classmates to inspect, and maintenance-free for years.",
      "Organized galleries into dedicated visual sections to keep initial page load snappy on mobile cellular networks.",
    ],
  },
  {
    slug: "snakes-community",
    index: "14",
    title: "Snakes Community",
    subtitle:
      "Educational herpetology hub and online community platform for snake enthusiasts and keepers.",
    year: "2024",
    context: "Open Source Community Platform (5 GitHub Stars)",
    role: "Fullstack Web Developer",
    category: "Web Application",
    liveUrl: "https://snakes-zeta.vercel.app/",
    repoUrl: "https://github.com/xFalzz/Snakes",
    image: "/images/projects/snakess.png",
    imageAlt:
      "Snakes Community herpetology encyclopedia and enthusiast web platform",
    summary:
      "Snakes Community is a web platform built with JavaScript, Tailwind CSS, and Node.js designed to connect herpetologists, reptile keepers, and curious readers with structured species profiles and educational resources.",
    problem:
      "Reliable beginner-friendly information about snake species, habitats, and responsible care is often buried in outdated forums, creating misinformation and fear around non-venomous and native species.",
    solution:
      "Built a clean, visually engaging community site presenting structured species guides, habitat context, and community resources in a modern responsive Tailwind CSS interface.",
    stack: ["JavaScript", "Tailwind CSS", "Node.js", "Responsive UI", "Vercel"],
    architecture: [
      {
        title: "Structured Species & Care Directory",
        detail:
          "Presents snake species information, identification highlights, and educational notes in clear, accessible layouts.",
      },
      {
        title: "Tailwind Utility Design System",
        detail:
          "Ensures consistent spacing, high-contrast readability, and responsive cards across desktop and mobile screens.",
      },
      {
        title: "Node.js & Modern Web Tooling",
        detail:
          "Uses a clean JavaScript + Node.js workflow for rapid iteration and static/serverless Vercel deployment.",
      },
      {
        title: "Community-Oriented Navigation",
        detail:
          "Separates educational articles, species exploration, and community touchpoints for straightforward discovery.",
      },
    ],
    highlights: [
      { label: "Community", value: "5 GitHub Stars" },
      { label: "Topic", value: "Herpetology Education" },
      { label: "Styling", value: "Tailwind CSS" },
      { label: "Runtime", value: "JavaScript · Node.js" },
    ],
    tradeoffs: [
      "Focused on clear visual identification and scannable species cards so general audiences can learn safely without wading through academic taxonomy tables.",
      "Kept the frontend stack streamlined in JavaScript and Tailwind CSS to prioritize fast load times and straightforward open-source contributions.",
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((item) => item.slug === slug);
}
