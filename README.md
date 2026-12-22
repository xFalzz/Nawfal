<div align="center">
  <h1>Nawfal UI Kit</h1>
  <p><b>Monochrome UI Component Library &amp; Multi-Framework CLI</b></p>
  <p><i>92 source-owned components, 32 production templates, and 10 developer utilities for Next.js, React, Vue 3, and HTML5.</i></p>

  <p>
    <a href="https://www.npmjs.com/package/nawfal-ui"><img src="https://img.shields.io/npm/v/nawfal-ui?style=for-the-badge&color=000000&label=NPM%20Version" alt="npm version" /></a>
    <a href="https://nawfal.site/components"><img src="https://img.shields.io/badge/Live_Playground-nawfal.site-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Playground" /></a>
    <a href="https://github.com/xFalzz/nawfal-ui/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-000000?style=for-the-badge" alt="license" /></a>
    <a href="https://github.com/xFalzz/nawfal-ui"><img src="https://img.shields.io/badge/Components-92%20Verified-000000?style=for-the-badge" alt="components" /></a>
  </p>
</div>

---

### Why Nawfal UI?

Unlike component libraries that lock you into compiled npm wrappers, **Nawfal UI** copies **source-owned code** directly into your repository so you control every animation, token, and prop.

- **Strict Monochrome Palette**: Obsidian, carbon, zinc, and paper surfaces checked for WCAG AA contrast in both themes.
- **Multi-Framework & Multi-Language**: Available in **React TypeScript (`.tsx`)**, **React JavaScript (`.jsx`)**, **Vue 3 SFC (`.vue`)**, and **Vanilla HTML5 (`.html`)**.
- **AI & Telemetry Components**: Reasoning accordions, audio visualizers, vector similarity previews, latency monitors, and DAG commit graphs.
- **Spring Physics Motion**: Built with Framer Motion spring dynamics for responsive micro-interactions.

---

### 📦 Quick Start (CLI Installation)

Initialize Nawfal UI Kit in your project with a single command:

#### 1. Inisialisasi Project
```bash
# Untuk project TypeScript (default)
npx nawfal-ui@latest init

# Untuk project JavaScript murni
npx nawfal-ui@latest init --js
```

#### 2. Menambahkan Komponen Sesuai Bahasa / Framework
```bash
# React TypeScript (.tsx)
npx nawfal-ui add ai-reasoning-accordion

# React JavaScript (.jsx)
npx nawfal-ui add ai-reasoning-accordion --js

# Vue 3 Single File Component (.vue)
npx nawfal-ui add voice-orb-visualizer --vue

# Vanilla HTML5 + Tailwind (.html)
npx nawfal-ui add spotlight-bento-grid --html
```

#### 3. Melihat Seluruh 92 Komponen yang Tersedia
```bash
npx nawfal-ui@latest list
```

---

### 🗂️ Component Categories (92 Primitives)

| Category | Highlights | Supported Formats |
| :--- | :--- | :--- |
| **Fintech & Commerce** | `invoice-line-item-builder`, `currency-converter-card`, `pricing-tier-comparator`, `checkout-order-summary` | TSX, JSX, Vue, HTML |
| **Workflow & Collaboration** | `rich-markdown-composer`, `thread-comment-resolver`, `meeting-slot-scheduler`, `team-presence-board`, `notification-inbox-center` | TSX, JSX, Vue, HTML |
| **DevTools & System Ops** | `http-request-playground`, `env-variable-editor`, `cron-schedule-builder`, `schema-json-explorer`, `uptime-status-grid` | TSX, JSX, Vue, HTML |
| **Security, Auth & DevOps** | `rbac-permission-matrix`, `passkey-session-manager`, `audit-trail-timeline`, `password-strength-vault`, `api-key-vault-manager`, `webhook-event-inspector` | TSX, JSX, Vue, HTML |
| **Enterprise Data & SaaS** | `interactive-data-table`, `kanban-task-card`, `billing-usage-meter`, `sparkline-kpi-deck`, `heatmap-contribution-grid` | TSX, JSX, Vue, HTML |
| **AI & Neural Suite** | `model-routing-matrix`, `rag-citation-viewer`, `agent-tool-call-trace`, `ai-reasoning-accordion`, `voice-orb-visualizer` | TSX, JSX, Vue, HTML |
| **Inputs, Motion & Media** | `stepper-checkout-form`, `date-range-preset-picker`, `before-after-compare-slider`, `vinyl-disc-player`, `macos-floating-dock` | TSX, JSX, Vue, HTML |

---

### 🎨 Live Interactive Workbench & Studio

Explore live previews, test geometry controls, switch theme canvases (*Obsidian, Graphite, Pure-Light*), and copy assembly blocks directly:

👉 **[nawfal.site/components](https://nawfal.site/components)**

---

### 🚀 Selected Engineering Ecosystem Projects

| Project | Description | Stack | Links |
| :--- | :--- | :--- | :--- |
| **Kelir (`ꦏꦼꦭꦶꦂ`)** | Procedural 3D WebGL exhibition & Digital Twin CAD platform for Indonesian cultural heritage with MediaPipe hand gestures & Pamomong Nusantara AI agent. | `Svelte 5` `Three.js` `MediaPipe` `Gemini AI` | [Live Site](https://kelir-phi.vercel.app/) • [GitHub](https://github.com/xFalzz/kelir) |
| **Verdara** | 3D Spatial Living Eco-Town built for the Meta Global AI Hackathon by Cerebral Valley. Features Meta SAM 3.1 & Meta AI specialists. | `Meta SAM 3.1` `Meta AI` `Three.js` `Next 15` | [Live Site](https://verdaraa.vercel.app/) • [GitHub](https://github.com/xFalzz/verdara) |
| **QRQuick v5.0** | Bilingual (EN/ID) Optical Print Proof QR Studio (14 types, A6/A4 PDF, QRIS CRC-16 standees), Smart URL Shortener, Bulk CSV-to-ZIP, and Gemini AI Studio. | `Next.js 16` `React 19` `Prisma 7` `PostgreSQL` `Gemini AI` | [Live Site](https://qrquicks.vercel.app/) • [GitHub](https://github.com/xFalzz/QRQuick) |
| **MoveiHub** | Bilingual (EN/ID) global cinema intelligence, Compare Studio, 90-film 100% legal ad-free Screening Room (`hls.js`), and MoveiBot AI Concierge (26 GitHub Stars). | `Next.js 15.5` `React 19` `Prisma` `PostgreSQL` `AI SDK` `hls.js` | [Live Site](https://moveihub.vercel.app/) • [GitHub](https://github.com/xFalzz/MoveiHub) |
| **Nawfal UI Kit** | Enterprise monochromatic UI library & multi-framework CLI engine with 92 verified primitives, 32 templates, and 10 dev utilities. | `Next.js 15` `React 19` `Framer Motion` `Tailwind` | [Live Hub](https://nawfal.site/components) • [NPM](https://www.npmjs.com/package/nawfal-ui) |
| **Hijara** | AI-powered sustainability intelligence platform built for Google #JuaraVibeCoding. | `Gemini Vision` `Cloud Run` `Next.js` | [Live Site](https://hijara.vercel.app/) |
| **KURA** | Game discovery and encyclopedia platform with 897,000+ games. | `Next.js` `TypeScript` `RAWG API` `Firebase` | [Live Site](https://kuraa.vercel.app) |

---

### 📬 Author & Connect

- 👤 **Creator**: **Nawfal Irfan Ramadhan** (Kasihan, Yogyakarta, Indonesia)
- 🌐 **Website**: [nawfal.site](https://nawfal.site)
- 📧 **Email**: [nawfalirfan005@gmail.com](mailto:nawfalirfan005@gmail.com)
- 💼 **LinkedIn**: [Nawfal Irfan Ramadhan](https://www.linkedin.com/in/nawfal-irfan/)
- 📷 **Instagram**: [@nawfaljr__](https://instagram.com/nawfaljr__)
- 🐙 **GitHub**: [@xFalzz](https://github.com/xFalzz)

---

### 📄 License

Nawfal UI Kit is open-source software licensed under the **[MIT License](LICENSE)**. Free for personal, commercial, and enterprise usage.

<br />
<div align="center">
  <sub>Maintained by <b><a href="https://github.com/xFalzz">Nawfal Irfan Ramadhan</a></b>. Crafted with strict monochromatic precision.</sub>
</div>
