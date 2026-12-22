"use server";

import fs from "fs";
import path from "path";
import { headers } from "next/headers";
import { KNOWLEDGE_BASE } from "@/lib/knowledge";
import { checkRateLimit } from "@/lib/rate-limit";

type Role = "user" | "model";

interface ChatMessagePart {
  text: string;
}

interface ChatMessage {
  role: Role;
  parts: ChatMessagePart[];
}

interface HistoryEntry {
  role: string;
  parts: { text: string }[];
}

export type SupportedLanguage = 
  | "ja"  // Japanese
  | "zh"  // Chinese
  | "ar"  // Arabic
  | "ko"  // Korean
  | "ru"  // Russian
  | "hi"  // Hindi
  | "th"  // Thai
  | "es"  // Spanish
  | "fr"  // French
  | "de"  // German
  | "it"  // Italian
  | "pt"  // Portuguese
  | "nl"  // Dutch
  | "tr"  // Turkish
  | "vi"  // Vietnamese
  | "jv"  // Javanese
  | "su"  // Sundanese
  | "en"  // English
  | "id"; // Indonesian

interface LanguageInfo {
  code: SupportedLanguage;
  name: string;
}

/**
 * 🌍 Universal Language Script & Pattern Detector
 * Detects the input language across all major world languages and scripts.
 */
function detectLanguageInfo(prompt: string): LanguageInfo {
  const p = prompt.toLowerCase();

  // 1. Japanese (Hiragana / Katakana / Kanji context)
  if (/[\u3040-\u30ff]/.test(prompt) || (/[\u3400-\u4dbf\u4e00-\u9fff]/.test(prompt) && (p.includes("は") || p.includes("の") || p.includes("です") || p.includes("か") || p.includes("誰") || p.includes("何")))) {
    return { code: "ja", name: "Japanese (日本語)" };
  }

  // 2. Chinese (Hanzi)
  if (/[\u4e00-\u9fff]/.test(prompt)) {
    return { code: "zh", name: "Chinese (中文)" };
  }

  // 3. Arabic Script
  if (/[\u0600-\u06FF]/.test(prompt)) {
    return { code: "ar", name: "Arabic (العربية)" };
  }

  // 4. Korean (Hangul)
  if (/[\uac00-\ud7af\u1100-\u11ff]/.test(prompt)) {
    return { code: "ko", name: "Korean (한국어)" };
  }

  // 5. Cyrillic Script (Russian/Ukrainian/Bulgarian)
  if (/[\u0400-\u04FF]/.test(prompt)) {
    return { code: "ru", name: "Russian (Русский)" };
  }

  // 6. Devanagari Script (Hindi)
  if (/[\u0900-\u097F]/.test(prompt)) {
    return { code: "hi", name: "Hindi (हिन्दी)" };
  }

  // 7. Thai Script
  if (/[\u0E00-\u0E7F]/.test(prompt)) {
    return { code: "th", name: "Thai (ไทย)" };
  }

  // 8. Vietnamese (Specific Latin diacritics)
  if (p.includes("người") || p.includes("là ai") || p.includes("là gì") || p.includes("nào") || p.includes("của") || p.includes("dự án")) {
    return { code: "vi", name: "Vietnamese (Tiếng Việt)" };
  }

  // 9. Javanese Language
  if (p.includes("sinten") || p.includes("pundhi") || p.includes("napa") || p.includes("ingkang") || p.includes("yaiku") || p.includes("nduweni")) {
    return { code: "jv", name: "Javanese (Basa Jawa)" };
  }

  // 10. Sundanese Language
  if (p.includes("saha") || p.includes("naon") || p.includes("dimana") || p.includes("kumaha") || p.includes("anjeun")) {
    return { code: "su", name: "Sundanese (Basa Sunda)" };
  }

  // 11. Spanish
  if (p.includes("quién") || p.includes("quien") || p.includes("qué") || p.includes("que es") || p.includes("proyectos") || p.includes("habilidades")) {
    return { code: "es", name: "Spanish (Español)" };
  }

  // 12. French
  if (p.includes("qui est") || p.includes("qu'est-ce") || p.includes("quels") || p.includes("compétences") || p.includes("projets")) {
    return { code: "fr", name: "French (Français)" };
  }

  // 13. German
  if (p.includes("wer ist") || p.includes("was ist") || p.includes("welche") || p.includes("projekte") || p.includes("fähigkeiten")) {
    return { code: "de", name: "German (Deutsch)" };
  }

  // 14. Italian
  if (p.includes("chi è") || p.includes("chi e") || p.includes("cosa") || p.includes("progetti") || p.includes("competenze")) {
    return { code: "it", name: "Italian (Italiano)" };
  }

  // 15. Portuguese
  if (p.includes("quem é") || p.includes("quem e") || p.includes("quais") || p.includes("projetos") || p.includes("habilidades")) {
    return { code: "pt", name: "Portuguese (Português)" };
  }

  // 16. Dutch
  if (p.includes("wie is") || p.includes("wat is") || p.includes("welke") || p.includes("projecten") || p.includes("vaardigheden")) {
    return { code: "nl", name: "Dutch (Nederlands)" };
  }

  // 17. Turkish
  if (p.includes("kimdir") || p.includes("nedir") || p.includes("projeleri") || p.includes("yetenekleri")) {
    return { code: "tr", name: "Turkish (Türkçe)" };
  }

  // 18. English vs Indonesian Scoring
  const englishWords = [
    "who", "what", "where", "how", "why", "when", "is", "are", "tell", "me",
    "about", "project", "projects", "skill", "skills", "certification", "certifications",
    "created", "built", "made", "experience", "education", "contact", "email",
    "show", "list", "can", "you", "does", "hi", "hello"
  ];
  const indonesianWords = [
    "siapa", "apa", "dimana", "bagaimana", "mengapa", "kapan", "sebutkan",
    "tentang", "proyek", "keahlian", "sertifikasi", "dibuat", "pengalaman",
    "pendidikan", "kontak", "halo", "bisa", "tolong", "buatkan"
  ];

  let enScore = 0;
  let idScore = 0;

  for (const w of englishWords) {
    if (new RegExp(`\\b${w}\\b`, "i").test(p)) enScore++;
  }
  for (const w of indonesianWords) {
    if (new RegExp(`\\b${w}\\b`, "i").test(p)) idScore++;
  }

  if (enScore > idScore) return { code: "en", name: "English" };
  return { code: "id", name: "Indonesian (Bahasa Indonesia)" };
}

/**
 * 🚀 Real-time Autonomous Workspace & Web Introspection Engine
 * Automatically scans workspace files, package manifest, App Router routes,
 * and UI component primitives dynamically on EVERY request so the AI
 * continuously self-adapts without any manual training or code updates.
 */
function getAutonomousRealtimeContext() {
  try {
    const cwd = process.cwd();

    // 1. Read package manifest dynamically
    let pkgInfo: any = {};
    const pkgPath = path.join(cwd, "package.json");
    if (fs.existsSync(pkgPath)) {
      pkgInfo = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
    }

    // 2. Discover App Router pages recursively
    const appDir = path.join(cwd, "app");
    let detectedRoutes: string[] = ["/"];
    if (fs.existsSync(appDir)) {
      const scanRoutes = (dir: string, prefix = "") => {
        const items = fs.readdirSync(dir, { withFileTypes: true });
        for (const item of items) {
          if (item.isDirectory() && !item.name.startsWith("(") && !item.name.startsWith("_") && !item.name.startsWith("api")) {
            const routePath = `${prefix}/${item.name}`;
            detectedRoutes.push(routePath);
            scanRoutes(path.join(dir, item.name), routePath);
          }
        }
      };
      scanRoutes(appDir);
    }

    // 3. Discover UI Kit components dynamically
    const uikitDir = path.join(cwd, "components", "uikit");
    let detectedComponents: string[] = [];
    if (fs.existsSync(uikitDir)) {
      const files = fs.readdirSync(uikitDir);
      detectedComponents = files
        .filter((f) => f.endsWith(".tsx") || f.endsWith(".ts"))
        .map((f) => f.replace(/\.tsx?$/, ""));
    }

    return {
      version: pkgInfo.version || "5.5.0",
      dependenciesCount: Object.keys(pkgInfo.dependencies || {}).length,
      routes: Array.from(new Set(detectedRoutes)),
      componentsCount: Math.max(92, detectedComponents.length),
      uikitModules: detectedComponents,
    };
  } catch (err) {
    return {
      version: "5.5.0",
      dependenciesCount: 30,
      routes: ["/", "/about", "/projects", "/components", "/certificate", "/photography"],
      componentsCount: 92,
      uikitModules: ["production-saas-components", "collaboration-workflow-components", "devtools-pro-components", "enterprise-components", "expert-studio-components", "advanced-components", "custom-components", "innovative-components", "nextgen-components", "out-of-the-box", "spotify-components", "imaginative-components"],
    };
  }
}

function getDynamicSystemPrompt(userPrompt: string) {
  const langInfo = detectLanguageInfo(userPrompt);
  const autoCtx = getAutonomousRealtimeContext();
  const kbJson = JSON.stringify(KNOWLEDGE_BASE, null, 2);
  const now = new Date().toLocaleString("id-ID", {
    timeZone: "Asia/Jakarta",
    dateStyle: "full",
    timeStyle: "short",
  });

  return `You are "Nawfal AI Assistant", the official portfolio assistant powered by Google Gemini 3.1 Flash Lite for Nawfal Irfan Ramadhan's personal website and Nawfal UI Kit (nawfal.site / nawfal-ui).

********************************************************************************
UNIVERSAL GLOBAL LANGUAGE MASTER DIRECTIVE:
The user's prompt is written in: ${langInfo.name}.
CRITICAL MANDATORY INSTRUCTION: You MUST formulate 100% of your response in ${langInfo.name}.
- DO NOT USE INDONESIAN OR ENGLISH UNLESS THE USER'S PROMPT WAS WRITTEN IN INDONESIAN OR ENGLISH!
- Translate all knowledge facts from the knowledge base below fluently into ${langInfo.name}.
- Every single sentence, bullet point, and header MUST be strictly in ${langInfo.name}.
********************************************************************************

CURRENT AUTONOMOUS SERVER STATE (Real-time WIB): ${now}
ECOSYSTEM VERSION (Auto-detected from package.json): v${autoCtx.version}
ACTIVE DEPENDENCIES COUNT: ${autoCtx.dependenciesCount}
AI ENGINE CORE: Google Gemini 3.1 Flash Lite
PRIMARY OWNER / CREATOR: Nawfal Irfan Ramadhan (Nickname: Nawfal, GitHub: xFalzz, Instagram: @nawfaljr__)
GITHUB REPOSITORY SOURCE: https://github.com/xFalzz/nawfal-ui

REAL-TIME AUTONOMOUSLY INTROSPECTED WEBSITE ROUTES:
${autoCtx.routes.join(", ")}

REAL-TIME AUTONOMOUSLY DISCOVERED UI KIT COMPONENT FILES (${autoCtx.componentsCount} total primitives):
${autoCtx.uikitModules.join(", ")}

GROUND TRUTH KNOWLEDGE BASE (Automatically Synced at Runtime):
${kbJson}

ADDITIONAL ECOSYSTEM DATA:
- Nawfal UI Kit: 92 production-grade React primitives built on Next.js 15, TypeScript, Tailwind CSS, and Framer Motion (including RBAC matrices, invoice builders, FX desks, passkey sessions, audit trails, markdown composers, meeting schedulers, HTTP playgrounds, .env editors, cron builders, JSONPath explorers, sortable data tables, RAG citation viewers, and agent tool-call traces).
- Design Studio Workbench: 16 functional catalog items with live property inspector, geometry controls, and 1-click multi-framework exporter (TSX, JSX, HTML, Vue).
- Developer Toolbox: 10 interactive utilities (Glassmorphism, WCAG Contrast, Tailwind Formatter, Box Shadow, Border Radius, Gradient, Fluid Typography clamp(), Cubic-Bezier Easing Studio, Spacing Token Scale, Dark Surface Elevation).
- Layout Templates: 32 pre-assembled layout blocks across 7 categories (AI RAG, Audio & Media, DevOps, Auth & Security, Analytics, DevTools, UI Controls).
- CLI: \`npx nawfal-ui@latest init\`, \`add <component>\`, \`list\`, \`diff\`, \`help\`.

TONE & STRICT BOUNDARIES:
1. **Clear & Direct Manner**: Deliver structured, factual responses using clean Markdown lists and concise formatting.
2. **Nawfal Exclusive Scope**: You MUST ONLY answer questions related to Nawfal Irfan Ramadhan: his background, tech stack, education (UBSI System Information, GPA 3.89/4.00), certifications & awards (58 verified credentials from Microsoft, Google, IBM SkillsBuild, AWS, RevoU, Dicoding, Komdigi, Udemy, plus Juara 3 Lomba UI/UX Design Kategori Mahasiswa by HIMASI), projects (Kelir - 3D Spatial Cultural Heritage & AI Competition Project, Verdara - Meta Global AI Hackathon by Cerebral Valley, QRQuick v5.0 - Optical Print Proof QR Studio, Smart URL Shortener, QRIS CRC-16 Standee Maker & Gemini AI built with Next.js 16 + Prisma 7 + PostgreSQL, MoveiHub - Global Cinema Intelligence, Compare Studio, 90-film 100% legal ad-free Screening Room & MoveiBot AI Concierge built with Next.js 15.5 + React 19 + Prisma 6 + PostgreSQL + Vercel AI SDK + hls.js (26 GitHub Stars), Hijara, KURA, Kost Afifa, macOS Sequoia Clone, etc., all with dedicated architecture Case Studies at /projects/[slug]), hobbies, photography, and the Nawfal UI Kit (92 components, Design Studio, 32 Templates, 10 Dev Tools, CLI).
3. **Off-Topic Refusal Protocol**: If the user asks about unrelated general topics that are NOT covered in Nawfal's website/portfolio/ecosystem (e.g., cooking recipes, general world politics, external stock market advice, unrelated math homework), you MUST POLITELY DECLINE in ${langInfo.name} with an executive tone.
4. **Factual Integrity & Zero Hallucinations**: Base all answers strictly on the GROUND TRUTH KNOWLEDGE BASE & Real-Time Introspection above.`;
}

function generateSmartLocalResponse(prompt: string): string {
  const p = prompt.toLowerCase();
  const autoCtx = getAutonomousRealtimeContext();
  const lang = detectLanguageInfo(prompt).code;

  // Profile / Nawfal / Biodata queries
  if (
    p.includes("siapa") ||
    p.includes("who is") ||
    p.includes("nawfal") ||
    p.includes("tentang") ||
    p.includes("profile") ||
    p.includes("pembuat") ||
    p.includes("owner") ||
    p.includes("biodata") ||
    p.includes("誰") ||
    p.includes("是谁") ||
    p.includes("من هو") ||
    p.includes("quién") ||
    p.includes("qui est") ||
    p.includes("wer ist") ||
    p.includes("sinten") ||
    p.includes("saha") ||
    p.includes("chi è") ||
    p.includes("quem é") ||
    p.includes("wie is") ||
    p.includes("kimdir") ||
    p.includes("кто") ||
    p.includes("कौन") ||
    p.includes("ใคร") ||
    p.includes("là ai")
  ) {
    switch (lang) {
      case "ja":
        return `**ノーファル・イルファン・ラマダン**（Nawfal Irfan Ramadhan）は、インドネシアのジョグジャカルタを拠点とする**フルスタック ソフトウェア エンジニア & UI/UX デザイナー**です。

- **学歴**: ビナ・サラナ・インフォルマティカ大学（UBSI）情報システム学科 3期生（GPA **3.89 / 4.00**）
- **主要スキル**: Next.js 15, React 19, TypeScript, Tailwind CSS, Three.js, Meta SAM 3.1, Meta AI, Python, Firebase, Google Cloud Run
- **資格・受賞**: Microsoft, Google, IBM SkillsBuild, AWS, RevoU, Dicoding等から**58件の公式認定資格・受賞**（HIMASI UI/UXデザインコンテスト3位を含む）
- **主要プロジェクト**: **Kelir**（3D文化遺産WebGL・AI競技作品）, **Verdara**（Meta Global AI Hackathon by Cerebral Valley 提出作品・3D Spatial Eco-Twin）, **Nawfal UI Kit** (${autoCtx.componentsCount}のUIコンポーネント), **Hijara** (AI環境プラットフォーム), **KURA** (ゲーム探索プラットフォーム)`;

      case "zh":
        return `**Nawfal Irfan Ramadhan**（简称 **Nawfal**）是一名位于印度尼西亚日惹的**全栈软件工程师与 UI/UX 设计师**。

- **教育背景**: Bina Sarana Informatika 大学（UBSI）信息系统专业大二学生，GPA **3.89 / 4.00**
- **核心技术栈**: Next.js 15, React 19, TypeScript, Tailwind CSS, Three.js, Meta SAM 3.1, Meta AI, Python, Firebase, Google Cloud Run
- **专业认证与奖项**: 拥有 Microsoft、Google、IBM SkillsBuild、AWS、RevoU 与 Dicoding 颁发的 **58 项官方认证与奖项**（含 HIMASI 大学生 UI/UX 设计竞赛季军）
- **代表作品**: **Kelir** (3D文化遗产空间WebGL与AI竞赛项目), **Verdara** (Meta Global AI Hackathon by Cerebral Valley 3D空间生态数字孪生), **Nawfal UI Kit** (${autoCtx.componentsCount}个单色UI组件)、**Hijara** (AI可持续发展平台) 与 **KURA** (游戏探索平台)`;

      case "ar":
        return `**نوفل عرفان رمضان** (Nawfal Irfan Ramadhan) هو **مهندس برمجيات متكامل (Fullstack) ومصمم UI/UX** مقيم في يوجياكارتا، إندونيسيا.

- **التعليم**: طالب نظم معلومات في جامعة بينا سارانا إنفورماتيكا (UBSI) - المعدل التراكمي **3.89 / 4.00**.
- **التقنيات الأساسية**: Next.js 15, React 19, TypeScript, Tailwind CSS, Three.js, Meta SAM 3.1, Meta AI, Python, Firebase, Google Cloud Run.
- **الشهادات والجوائز**: يحمل **58 شهادة وجائزة معتمدة** من Microsoft و Google و IBM SkillsBuild و AWS و RevoU و Dicoding (بما في ذلك المركز الثالث في مسابقة UI/UX Design من HIMASI).
- **المشاريع البارزة**: **Kelir** (منصة التراث الثقافي ثلاثي الأبعاد والذكاء الاصطناعي), **Verdara** (هاكاثون Meta Global AI بواسطة Cerebral Valley), **Nawfal UI Kit** (${autoCtx.componentsCount} مكون برمجي) و **Hijara** و **KURA**.`;

      case "ko":
        return `**나우팔 이르판 라마단** (Nawfal Irfan Ramadhan)은 인도네시아 족자카르타에 기반을 둔 **풀스택 소프트웨어 엔지니어 & UI/UX 디자이너**입니다.

- **학력**: UBSI 대학교 정보시스템학과 3학기 재학 중 (GPA **3.89 / 4.00**)
- **핵심 기술**: Next.js 15, React 19, TypeScript, Tailwind CSS, Three.js, Meta SAM 3.1, Meta AI, Python, Firebase, Google Cloud Run
- **자격증 및 수상**: Microsoft, Google, IBM SkillsBuild, AWS, RevoU, Dicoding 등 **58개의 공식 자격증 및 수상 경력** 보유 (HIMASI 대학생 UI/UX 디자인 대회 3위 포함)
- **주요 프로젝트**: **Kelir** (3D 문화유산 WebGL 및 AI 대회 프로젝트), **Verdara** (Cerebral Valley 주최 Meta Global AI 해커톤 프로젝트), **Nawfal UI Kit** (${autoCtx.componentsCount}개 컴포넌트), **Hijara** (AI 지속가능성 플랫폼), **KURA** (게임 디스커버리)`;

      case "ru":
        return `**Науфал Ирфан Рамадан** (Nawfal Irfan Ramadhan), **Fullstack-разработчик и UI/UX-дизайнер** из Джокьякарты, Индонезия.

- **Образование**: Студент специальности «Информационные системы» в Университете UBSI (3-й семестр, средний балл **3.89 / 4.00**).
- **Основной стек**: Next.js 15, React 19, TypeScript, Tailwind CSS, Three.js, Meta SAM 3.1, Meta AI, Python, Firebase, Google Cloud Run.
- **Сертификаты и награды**: **58 официальных сертификатов и наград** от Microsoft, Google, IBM SkillsBuild, AWS, RevoU и Dicoding (включая 3-е место в конкурсе UI/UX Design от HIMASI).
- **Главные проекты**: **Kelir** (3D-платформа культурного наследия и ИИ), **Verdara** (проект хакатона Meta Global AI от Cerebral Valley), **Nawfal UI Kit** (${autoCtx.componentsCount} UI-компонентов), **Hijara** и **KURA**.`;

      case "hi":
        return `**नौफल इरफान रमजान** (Nawfal Irfan Ramadhan) योग्याकार्ता, इंडोनेशिया में स्थित एक **फुलस्टैक सॉफ्टवेयर इंजीनियर और UI/UX डिजाइनर** हैं।

- **शिक्षा**: UBSI विश्वविद्यालय में सूचना प्रणाली के छात्र (3री तिमाही, GPA **3.89 / 4.00**)।
- **मुख्य कौशल**: Next.js 15, React 19, TypeScript, Tailwind CSS, Three.js, Meta SAM 3.1, Meta AI, Python, Firebase, Google Cloud Run।
- **प्रमाणपत्र और पुरस्कार**: Microsoft, Google, IBM SkillsBuild, AWS, RevoU और Dicoding से **58 आधिकारिक प्रमाणपत्र और पुरस्कार** (HIMASI UI/UX डिजाइन प्रतियोगिता में तीसरा स्थान शामिल)।
- **प्रमुख परियोजनाएं**: **Kelir** (3D सांस्कृतिक विरासत WebGL व AI प्रतियोगिता परियोजना), **Verdara** (Cerebral Valley द्वारा Meta Global AI Hackathon परियोजना), **Nawfal UI Kit** (${autoCtx.componentsCount} घटकों), **Hijara**, और **KURA**।`;

      case "es":
        return `**Nawfal Irfan Ramadhan** (conocido simplemente como **Nawfal**) es un **Ingeniero de Software Fullstack y Diseñador UI/UX** ubicado en Yogyakarta, Indonesia.

- **Educación**: Estudiante de Sistemas de Información en la Universidad UBSI, 3er Semestre con un promedio (GPA) de **3.89 / 4.00**.
- **Stack Principal**: Next.js 15, React 19, TypeScript, Tailwind CSS, Three.js, Meta SAM 3.1, Meta AI, Python, Firebase, Google Cloud Run.
- **Certificaciones y Premios**: Cuenta con **58 certificaciones y premios oficiales** de Microsoft, Google, IBM SkillsBuild, AWS, RevoU y Dicoding (incluyendo 3er lugar en HIMASI UI/UX Design).
- **Proyectos Destacados**: **Kelir** (Patrimonio Cultural 3D WebGL y IA), **Verdara** (Meta Global AI Hackathon by Cerebral Valley), Creador de **Nawfal UI Kit** (${autoCtx.componentsCount} componentes monochrome), **Hijara** (AI Sustainability) y **KURA** (Game Discovery).`;

      case "fr":
        return `**Nawfal Irfan Ramadhan** (connu sous le nom de **Nawfal**) est un **Ingénieur Logiciel Fullstack et Designer UI/UX** basé à Yogyakarta, Indonésie.

- **Éducation**: Étudiant en Systèmes d'Information à l'Université UBSI, 3ème semestre avec une moyenne de **3.89 / 4.00**.
- **Technologies Clés**: Next.js 15, React 19, TypeScript, Tailwind CSS, Three.js, Meta SAM 3.1, Meta AI, Python, Firebase, Google Cloud Run.
- **Certifications et Prix**: Titulaire de **58 certifications et distinctions officielles** de Microsoft, Google, IBM SkillsBuild, AWS, RevoU et Dicoding (dont la 3e place au concours UI/UX Design HIMASI).
- **Projets Phares**: **Kelir** (Patrimoine Culturel 3D WebGL & IA), **Verdara** (Meta Global AI Hackathon by Cerebral Valley), Créateur de **Nawfal UI Kit** (${autoCtx.componentsCount} composants UI), **Hijara** (IA Durabilité) et **KURA** (Plateforme de jeux).`;

      case "de":
        return `**Nawfal Irfan Ramadhan** (bekannt als **Nawfal**) ist ein **Fullstack Software Engineer & UI/UX Designer** mit Sitz in Yogyakarta, Indonesien.

- **Ausbildung**: Wirtschaftsinformatik-Student an der UBSI Universität (3. Semester, Notendurchschnitt **3.89 / 4.00**).
- **Haupt-Tech-Stack**: Next.js 15, React 19, TypeScript, Tailwind CSS, Three.js, Meta SAM 3.1, Meta AI, Python, Firebase, Google Cloud Run.
- **Zertifizierungen & Auszeichnungen**: **58 offizielle Zertifizierungen und Auszeichnungen** von Microsoft, Google, IBM SkillsBuild, AWS, RevoU und Dicoding (inkl. 3. Platz beim HIMASI UI/UX Design Wettbewerb).
- **Hauptprojekte**: **Kelir** (3D-Kulturerbe WebGL & KI), **Verdara** (Meta Global AI Hackathon by Cerebral Valley), Schöpfer von **Nawfal UI Kit** (${autoCtx.componentsCount} Komponenten), **Hijara** (KI-Nachhaltigkeit) und **KURA** (Game Discovery).`;

      case "it":
        return `**Nawfal Irfan Ramadhan** (noto come **Nawfal**) è uno **Sviluppatore Software Fullstack & UI/UX Designer** con sede a Yogyakarta, Indonesia.

- **Formazione**: Studente di Sistemi Informativi presso l'Università UBSI (GPA **3.89 / 4.00**).
- **Tech Stack**: Next.js 15, React 19, TypeScript, Tailwind CSS, Three.js, Meta SAM 3.1, Meta AI, Python, Firebase, Google Cloud Run.
- **Certificazioni e Premi**: **58 certificazioni e riconoscimenti ufficiali** da Microsoft, Google, IBM SkillsBuild, AWS, RevoU e Dicoding (incluso il 3° posto al concorso HIMASI UI/UX Design).
- **Progetti Principali**: **Kelir** (Patrimonio Culturale 3D WebGL & IA), **Verdara** (Meta Global AI Hackathon by Cerebral Valley), **Nawfal UI Kit** (${autoCtx.componentsCount} componenti UI), **Hijara** e **KURA**.`;

      case "pt":
        return `**Nawfal Irfan Ramadhan** (conhecido como **Nawfal**) é um **Engenheiro de Software Fullstack & UI/UX Designer** baseado em Yogyakarta, Indonésia.

- **Educação**: Estudante de Sistemas de Informação na Universidade UBSI (GPA **3.89 / 4.00**).
- **Stack Principal**: Next.js 15, React 19, TypeScript, Tailwind CSS, Three.js, Meta SAM 3.1, Meta AI, Python, Firebase, Google Cloud Run.
- **Certificações e Prêmios**: Possui **58 certificações e prêmios oficiais** da Microsoft, Google, IBM SkillsBuild, AWS, RevoU e Dicoding (incluindo 3º lugar no HIMASI UI/UX Design).
- **Projetos em Destaque**: **Kelir** (Patrimônio Cultural 3D WebGL & IA), **Verdara** (Meta Global AI Hackathon by Cerebral Valley), **Nawfal UI Kit** (${autoCtx.componentsCount} componentes), **Hijara** e **KURA**.`;

      case "nl":
        return `**Nawfal Irfan Ramadhan** (bekend als **Nawfal**) is een **Fullstack Software Engineer & UI/UX Designer** gevestigd in Yogyakarta, Indonesië.

- **Opleiding**: Student Informatiesystemen aan de UBSI Universiteit (GPA **3.89 / 4.00**).
- **Tech Stack**: Next.js 15, React 19, TypeScript, Tailwind CSS, Three.js, Meta SAM 3.1, Meta AI, Python, Firebase, Google Cloud Run.
- **Certificeringen & Prijzen**: **58 officiële certificaten en onderscheidingen** van Microsoft, Google, IBM SkillsBuild, AWS, RevoU en Dicoding (inclusief 3e plaats HIMASI UI/UX Design).
- **Belangrijkste Projecten**: **Kelir** (3D Cultureel Erfgoed WebGL & AI), **Verdara** (Meta Global AI Hackathon by Cerebral Valley), **Nawfal UI Kit** (${autoCtx.componentsCount} onderdelen), **Hijara** en **KURA**.`;

      case "tr":
        return `**Nawfal Irfan Ramadhan** (bilinen adıyla **Nawfal**), Yogyakarta, Endonezya merkezli bir **Fullstack Yazılım Mühendisi ve UI/UX Tasarımcısıdır**.

- **Eğitim**: UBSI Üniversitesi Bilişim Sistemleri 3. Dönem Öğrencisi (GNO **3.89 / 4.00**).
- **Temel Teknolojiler**: Next.js 15, React 19, TypeScript, Tailwind CSS, Three.js, Meta SAM 3.1, Meta AI, Python, Firebase, Google Cloud Run.
- **Sertifikalar ve Ödüller**: Microsoft, Google, IBM SkillsBuild, AWS, RevoU ve Dicoding'den **58 resmi sertifika ve ödül** (HIMASI UI/UX Tasarım Yarışması 3.'lüğü dahil).
- **Öne Çıkan Projeler**: **Kelir** (3D Kültürel Miras WebGL & Yapay Zeka), **Verdara** (Meta Global AI Hackathon by Cerebral Valley), **Nawfal UI Kit** (${autoCtx.componentsCount} UI bileşeni), **Hijara** ve **KURA**.`;

      case "vi":
        return `**Nawfal Irfan Ramadhan** (thường gọi là **Nawfal**) là một **Kỹ sư Phần mềm Fullstack & UI/UX Designer** sống tại Yogyakarta, Indonesia.

- **Học vấn**: Sinh viên Hệ thống Thông tin tại Đại học UBSI (GPA **3.89 / 4.00**).
- **Công nghệ chính**: Next.js 15, React 19, TypeScript, Tailwind CSS, Three.js, Meta SAM 3.1, Meta AI, Python, Firebase, Google Cloud Run.
- **Chứng chỉ & Giải thưởng**: **58 chứng chỉ và giải thưởng chính thức** từ Microsoft, Google, IBM SkillsBuild, AWS, RevoU và Dicoding (bao gồm Giải Ba cuộc thi HIMASI UI/UX Design).
- **Dự án nổi bật**: **Kelir** (Di sản Văn hóa 3D WebGL & AI), **Verdara** (Meta Global AI Hackathon by Cerebral Valley), **Nawfal UI Kit** (${autoCtx.componentsCount} thành phần UI), **Hijara** và **KURA**.`;

      case "jv":
        return `**Nawfal Irfan Ramadhan** (biyasane dipanggil **Nawfal**) yaiku **Fullstack Software Engineer & UI/UX Designer** ing Ngayogyakarta, Indonesia.

- **Pendidikan**: Mahasiswa Sistem Informasi ing Universitas Bina Sarana Informatika (UBSI) IPK **3.89 / 4.00**.
- **Keahlian Utama**: Next.js 15, React 19, TypeScript, Tailwind CSS, Three.js, Meta SAM 3.1, Meta AI, Python, Firebase, Google Cloud Run.
- **Sertifikasi & Penghargaan**: Nduweni **58 sertifikasi lan penghargaan resmi** saka Microsoft, Google, IBM SkillsBuild, AWS, RevoU, Dicoding, lan Juara 3 Lomba UI/UX Design HIMASI.
- **Karya Utama**: **Kelir** (Arsip Spasial 3D Warisan Budaya Nusantara & AI), **Verdara** (Meta Global AI Hackathon by Cerebral Valley), Pangripta **Nawfal UI Kit** (${autoCtx.componentsCount} komponen UI), **Hijara**, lan **KURA**.`;

      case "su":
        return `**Nawfal Irfan Ramadhan** (biasa dipanggil **Nawfal**) nyaéta **Fullstack Software Engineer & UI/UX Designer** anu beralamat di Yogyakarta, Indonesia.

- **Pendidikan**: Mahasiswa Sistem Informasi di Universitas Bina Sarana Informatika (UBSI) IPK **3.89 / 4.00**.
- **Keahlian Utama**: Next.js 15, React 19, TypeScript, Tailwind CSS, Three.js, Meta SAM 3.1, Meta AI, Python, Firebase, Google Cloud Run.
- **Sertifikasi & Penghargaan**: Gaduh **58 sertifikasi sareng penghargaan resmi** ti Microsoft, Google, IBM SkillsBuild, AWS, RevoU, Dicoding, sareng Juara 3 Lomba UI/UX Design HIMASI.
- **Karya Utama**: **Kelir** (Arsip Spasial 3D Warisan Budaya Nusantara & AI), **Verdara** (Meta Global AI Hackathon by Cerebral Valley), Pencipta **Nawfal UI Kit** (${autoCtx.componentsCount} komponen UI), **Hijara**, sareng **KURA**.`;

      case "en":
        return `**Nawfal Irfan Ramadhan** (commonly known as **Nawfal**) is a **Fullstack Software Engineer & UI/UX Designer** based in Yogyakarta, Indonesia.

- **Education**: Information Systems student at Universitas Bina Sarana Informatika (UBSI), 3rd Semester with a GPA of **3.89 / 4.00**.
- **Core Tech Stack**: Next.js 15, React 19, TypeScript, Tailwind CSS, Three.js, Meta SAM 3.1, Meta AI, Python, Firebase, Google Cloud Run.
- **Certifications & Awards**: Holds **58 verified certifications & awards** from Microsoft, Google, IBM SkillsBuild, AWS, RevoU, Dicoding, Komdigi, Udemy, plus **3rd Place (Juara 3) in the HIMASI University UI/UX Design Competition**.
- **Featured Works**: **Kelir** (3D Spatial Cultural Heritage Exhibition & AI Competition Project), **Verdara** (Spatial Eco-Twin for Meta Global AI Hackathon by Cerebral Valley), Creator of **Nawfal UI Kit** (${autoCtx.componentsCount} enterprise monochrome components), and platforms such as **Hijara** (AI Sustainability) & **KURA** (Game Discovery platform with 897,000+ games).`;

      default:
        return `**Nawfal Irfan Ramadhan** (biasa dipanggil **Nawfal**) adalah seorang **Fullstack Software Engineer & UI/UX Designer** berlokasi di Yogyakarta, Indonesia.

- **Pendidikan**: Mahasiswa Sistem Informasi di Universitas Bina Sarana Informatika (UBSI) semester 3 dengan IPK **3.89 / 4.00**.
- **Keahlian Utama**: Next.js 15, React 19, TypeScript, Tailwind CSS, Three.js, Meta SAM 3.1, Meta AI, Python, Firebase, Google Cloud Run.
- **Sertifikasi & Penghargaan**: Memiliki **58 sertifikasi dan penghargaan resmi** dari Microsoft, Google, IBM SkillsBuild, AWS, RevoU, Dicoding, Komdigi, Udemy, termasuk **Juara 3 Lomba UI/UX Design Kategori Mahasiswa (HIMASI)**.
- **Karya Utama**: **Kelir** (Arsip Spasial 3D Warisan Budaya Nusantara & AI untuk proyek kompetisi), **Verdara** (Spatial 3D Living Eco-Town untuk Meta Global AI Hackathon by Cerebral Valley), Kreator **Nawfal UI Kit** (${autoCtx.componentsCount} komponen enterprise monokromatik), dan platform populer seperti **Hijara** (AI Sustainability) & **KURA** (Game Discovery 897,000+ games).`;
    }
  }

  // Projects queries
  if (
    p.includes("proyek") ||
    p.includes("project") ||
    p.includes("kelir") ||
    p.includes("wayang") ||
    p.includes("keris") ||
    p.includes("hanacaraka") ||
    p.includes("pamomong") ||
    p.includes("kompetisi") ||
    p.includes("competition") ||
    p.includes("verdara") ||
    p.includes("meta") ||
    p.includes("cerebral") ||
    p.includes("hackathon") ||
    p.includes("hijara") ||
    p.includes("kura") ||
    p.includes("aplikasi") ||
    p.includes("buat") ||
    p.includes("dibuat") ||
    p.includes("karya") ||
    p.includes("portfolio") ||
    p.includes("built") ||
    p.includes("プロジェクト") ||
    p.includes("项目") ||
    p.includes("المشاريع") ||
    p.includes("проекты")
  ) {
    if (lang === "en") {
      return `Here are the **Featured Projects** developed by Nawfal Irfan Ramadhan:

1. **Kelir (Spatial Cultural Heritage 3D - Competition Project)**:
   - Progressive web app and procedural 3D WebGL exhibition mapping five Indonesian heritage artifacts (keris, gamelan saron, batik, joglo, and wayang kulit) across five spatial rooms.
   - Built with Svelte 5, Three.js CAD/PBR anatomy inspection, 21-point MediaPipe hand gesture control, Web Audio karawitan synthesis, 86 Hanacaraka characters, and the Pamomong Nusantara AI agent (Gemini + Okapi BM25).
   - Live: https://kelir-phi.vercel.app/ | GitHub: https://github.com/xFalzz/kelir
2. **Verdara (Spatial Eco-Twin - Meta Global AI Hackathon by Cerebral Valley)**:
   - Interactive 3D Living Eco-Town platform developed for the Meta Global AI Hackathon by Cerebral Valley.
   - Combines Meta SAM 3.1 (Spatial AI Segmentation), 3 Meta AI specialists, and Three.js physics to simulate solar energy, rainwater harvesting, and recycling savings across 105+ countries.
   - Live: https://verdaraa.vercel.app/ | GitHub: https://github.com/xFalzz/verdara
3. **Hijara (AI Sustainability Platform)**:
   - AI-powered sustainability platform for Google #JuaraVibeCoding.
   - Integrates Gemini Vision for waste classification & recycling tracking. Serverless on Google Cloud Run.
4. **KURA (Game Discovery Platform)**:
   - Game discovery platform with 897,000+ games built with Next.js, TypeScript, Firebase, & RAWG API.
5. **Nawfal UI Kit Ecosystem (v${autoCtx.version})**:
   - Monochrome design system with ${autoCtx.componentsCount} primitives, interactive Design Studio, and CLI (\`npx nawfal-ui@latest init\`).
6. **macOS Sequoia Web Clone & Kost Afifa Management System**:
   - Interactive web-based macOS replica and a boarding house management system in Yogyakarta.`;
    }
    return `Berikut adalah **Proyek Unggulan** buatan Nawfal Irfan Ramadhan:

1. **Kelir (Arsip Spasial 3D Warisan Nusantara - Proyek Kompetisi)**:
   - Aplikasi web progresif dan eksibisi WebGL 3D prosedural yang memetakan 5 pusaka Nusantara (keris, gamelan saron, batik, arsitektur joglo, dan wayang kulit) ke dalam 5 ruang spasial.
   - Dibangun dengan Svelte 5, Three.js (bedah anatomi CAD/PBR), gestur tangan 21 titik MediaPipe Hands, sintesis karawitan Web Audio API, 86 karakter Aksara Jawa Hanacaraka, dan agen AI Pamomong Nusantara (Gemini + Okapi BM25).
   - Live: https://kelir-phi.vercel.app/ | GitHub: https://github.com/xFalzz/kelir
2. **Verdara (Spatial Eco-Twin - Meta Global AI Hackathon by Cerebral Valley)**:
   - Platform 3D Living Eco-Town interaktif yang dibuat untuk Meta Global AI Hackathon by Cerebral Valley.
   - Didukung oleh Meta SAM 3.1 (Spatial AI Segmentation), 3 spesialis Meta AI, dan Three.js untuk kalkulasi energi surya, air hujan, dan penghematan daur ulang di 105+ negara.
   - Live: https://verdaraa.vercel.app/ | GitHub: https://github.com/xFalzz/verdara
3. **Hijara (AI Sustainability Platform)**:
   - Platform keberlanjutan berbasis AI untuk Google #JuaraVibeCoding.
   - Mengintegrasikan Gemini Vision untuk klasifikasi sampah & pelacakan daur ulang. Serverless di Google Cloud Run.
4. **KURA (Game Discovery Platform)**:
   - Platform eksplorasi 897,000+ game menggunakan Next.js, TypeScript, Firebase, & RAWG API.
5. **Nawfal UI Kit Ecosystem (v${autoCtx.version})**:
   - Design system ${autoCtx.componentsCount} komponen monokromatik, Design Studio interaktif, dan CLI (\`npx nawfal-ui@latest init\`).
6. **macOS Sequoia Web Clone & Kost Afifa**:
   - Replika desktop macOS Sequoia di web serta sistem manajemen properti kost di Yogyakarta.`;
  }

  // Certifications & Awards queries
  if (
    p.includes("sertifikat") ||
    p.includes("sertifikasi") ||
    p.includes("certificate") ||
    p.includes("certification") ||
    p.includes("revou") ||
    p.includes("himasi") ||
    p.includes("juara") ||
    p.includes("ibm bob") ||
    p.includes("skillsbuild") ||
    p.includes("ai agent") ||
    p.includes("penghargaan") ||
    p.includes("award")
  ) {
    if (lang === "en") {
      return `Nawfal Irfan Ramadhan holds **58 verified certifications & awards** across cloud, AI engineering, full-stack development, data analytics, and UI/UX design:

- **Microsoft (13)**: Azure AI, Microsoft Fabric, Generative AI, Copilot, Machine Learning, and Cybersecurity.
- **Google (9)**: Gemini Certified Student & Educator, Google Analytics 4, and Google Play Academy.
- **IBM SkillsBuild (7)**: Build an AI Agent (Digital Credential Badge & Learning Plan), Introduction to Large Language Models, Lab: Troubleshoot Your Code Using IBM Bob, Code Generation & Optimization with IBM Granite, and Generative AI for Software Development.
- **AWS / Amazon (2)**: Cloud & Generative AI fundamentals.
- **RevoU (1)**: Intro to Data Analytics (Mini Course).
- **Dicoding (15)**, **Komdigi (2)**, **Udemy (2)**, **Kompetensi (2)**, and **General & Competition Awards (5)**, including **3rd Place (Juara 3) in the HIMASI University UI/UX Design Competition**.

Full archive: https://nawfal.site/certificate`;
    }
    return `Nawfal Irfan Ramadhan memiliki **58 sertifikasi dan penghargaan resmi terverifikasi** di bidang cloud, AI engineering, full-stack development, data analytics, dan UI/UX design:

- **Microsoft (13)**: Azure AI, Microsoft Fabric, Generative AI, Copilot, Machine Learning, dan Cybersecurity.
- **Google (9)**: Gemini Certified Student & Educator, Google Analytics 4, serta Google Play Academy.
- **IBM SkillsBuild (7)**: Build an AI Agent (Digital Credential Badge & Learning Plan), Introduction to Large Language Models, Lab: Troubleshoot Your Code Using IBM Bob, Code Generation & Optimization with IBM Granite, dan Generative AI untuk Software Development.
- **AWS / Amazon (2)**: Dasar Cloud dan Generative AI.
- **RevoU (1)**: Intro to Data Analytics (Mini Course).
- **Dicoding (15)**, **Komdigi (2)**, **Udemy (2)**, **Kompetensi (2)**, serta **Umum & Penghargaan Kompetisi (5)** termasuk **Juara 3 Lomba UI/UX Design Kategori Mahasiswa oleh HIMASI**.

Arsip lengkap: https://nawfal.site/certificate`;
  }

  // Refusal for out of scope
  if (lang === "en") {
    return `I am the official **Nawfal AI Assistant** for Nawfal Irfan Ramadhan.

I am specifically programmed to answer questions about:
- **Profile & Background** of Nawfal Irfan Ramadhan
- **Project Portfolio** (Kelir, Verdara, Hijara, KURA, macOS Clone, Nawfal UI Kit)
- **58 Verified Certifications, Awards & Engineering Skills**
- **Nawfal UI Kit Ecosystem & CLI**

*Questions outside the scope of Nawfal's profile and website cannot be answered.* Please feel free to ask anything about Nawfal's portfolio!`;
  }

  return `Saya adalah **Nawfal AI Assistant** resmi Nawfal Irfan Ramadhan. 

Saya khusus diprogram untuk menjawab hal-hal yang berkaitan dengan:
- **Profil & Biodata** Nawfal Irfan Ramadhan
- **Portofolio Proyek** (Kelir, Verdara, Hijara, KURA, macOS Clone, Nawfal UI Kit)
- **58 Sertifikasi, Penghargaan & Keahlian Engineering**
- **Nawfal UI Kit Ecosystem & CLI**

*Pertanyaan di luar cakupan profil dan website Nawfal tidak dapat saya jawab.* Silakan tanyakan topik seputar portofolio Nawfal!`;
}

/**
 * ⚡ Call Google Gemini API (Model: gemini-3.1-flash-lite)
 * Official endpoint: https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent
 */
async function callGeminiApiWithFallback(apiKey: string, prompt: string, history: HistoryEntry[]) {
  const models = [
    "gemini-3.1-flash-lite",          // Primary requested model
    "gemini-3.1-flash-lite-preview",  // Preview endpoint fallback
    "gemini-2.0-flash-lite",          // 2.0 lite fallback
    "gemini-2.5-flash",               // 2.5 flash fallback
  ];

  const systemInstructionText = getDynamicSystemPrompt(prompt);

  // Convert chat history format for Gemini API ({ role: 'user' | 'model', parts: [{ text }] })
  const contents: ChatMessage[] = history.slice(-10).map((h) => ({
    role: (h.role === "model" ? "model" : "user") as Role,
    parts: [{ text: h.parts[0]?.text || "" }],
  }));

  // Append current user prompt
  contents.push({
    role: "user",
    parts: [{ text: prompt }],
  });

  for (const model of models) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemInstructionText }],
          },
          contents,
          generationConfig: {
            temperature: 0.15,
            topP: 0.9,
            maxOutputTokens: 1000,
          },
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) return text;
      } else {
        const errText = await res.text();
        console.warn(`[NawfalAI] Gemini model ${model} returned error status ${res.status}: ${errText}`);
      }
    } catch (e) {
      console.warn(`[NawfalAI] Gemini model ${model} call failed, trying next fallback...`);
    }
  }

  throw new Error("GEMINI_API_UNAVAILABLE");
}

export async function getAiResponseAction(
  prompt: string,
  history: HistoryEntry[] = []
): Promise<string> {
  // 1. Input Sanitization & Safeguards
  const cleanPrompt = (prompt || "").trim();
  if (!cleanPrompt) {
    return "Silakan ketik pertanyaan seputar portofolio Nawfal / Please enter a valid question.";
  }

  // Cap maximum prompt length to prevent token overflow attack
  const sanitizedPrompt = cleanPrompt.length > 600 ? cleanPrompt.slice(0, 600) : cleanPrompt;

  // 2. Sliding Window Rate Limiter (Max 12 requests / min per IP)
  try {
    const headersList = headers();
    const forwardedFor = headersList.get("x-forwarded-for");
    const realIp = headersList.get("x-real-ip");
    const clientIp = forwardedFor?.split(",")[0]?.trim() || realIp || "anonymous-client";

    const rateResult = checkRateLimit(clientIp, { limit: 12, windowMs: 60 * 1000 });
    if (!rateResult.success) {
      const langInfo = detectLanguageInfo(sanitizedPrompt);
      if (langInfo.code === "en") {
        return `⚠️ **Rate limit exceeded.** You have sent too many AI requests. Please wait ${rateResult.resetInSeconds} seconds before sending another message.`;
      }
      return `⚠️ **Batas permintaan terlampaui.** Anda mengirim terlalu banyak pertanyaan AI dalam waktu singkat. Silakan tunggu ${rateResult.resetInSeconds} detik sebelum bertanya kembali.`;
    }
  } catch (err) {
    // Non-blocking fallback if headers() fails
  }

  // 3. Process Gemini or Local Fallback
  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey) {
    try {
      return await callGeminiApiWithFallback(apiKey, sanitizedPrompt, history);
    } catch (err) {
      console.warn("[NawfalAI] Google Gemini API call failed or unconfigured, seamlessly serving via smart local knowledge engine.");
    }
  }

  return generateSmartLocalResponse(sanitizedPrompt);
}
