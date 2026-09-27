# 🚀 Thang Nguyen Van - Portfolio

[![Built with Astro](https://img.shields.io/badge/Astro-5.x-ff5d01?logo=astro&logoColor=white)](https://astro.build/)
[![React 19](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Cloudflare Pages](https://img.shields.io/badge/Deployed_on-Cloudflare_Pages-f38020?logo=cloudflare&logoColor=white)](https://pages.cloudflare.com/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ed?logo=docker&logoColor=white)](https://www.docker.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> Interactive Developer Portfolio & Digital Resume of **Thang Nguyen Van (May)** — Senior Fullstack Software Engineer specializing in fintech architectures, core banking integrations, and high-concurrency distributed microservices.

🌐 **Live Website:** [cv.thangnguyen.io.vn](https://cv.thangnguyen.io.vn)

---

## ✨ Key Features

- ⚡ **Astro v5 Core:** High-performance static site generation (SSG) with near-instant page loads, zero client-side JavaScript by default, and selective hydration via React Islands (`@astrojs/react`).
- 🎨 **Apple Liquid Glass UI:** Refined visual design inspired by visionOS and macOS frosted glass aesthetics (`.glass-panel`), featuring specular rim highlights, subtle backdrop blur, and multi-depth ambient shadows.
- 🦊 **Interactive Page Mascot:** Integrated with Koboyo's [`page-mascot`](https://koboyo.com/page-mascot). Dynamically tracks cursor movement across 9 head directions, reacts to clicks/pokes with expressive states (blink, heart, sparkle, wink, dizzy), and supports switching between 7 animal companions.
- 📱 **Mobile-First Responsive Layout:** Mascot and Avatar sit parallel (`//`) with matching dimensions on mobile viewports, transitioning to a fixed left-margin companion on wide desktop displays.
- 🌐 **Bilingual Localization (i18n):** Instant locale switching between English (`en`) and Japanese (`ja`) with persistent preferences.
- 🌓 **Theme Customization:** Seamless Light/Dark mode transitions with zero flash of unstyled content (FOUC), alongside a dedicated preferences panel for custom primary colors and typography.
- ☁️ **Cloudflare Pages & Docker Ready:** Preconfigured for automated deployments to Cloudflare Pages via Wrangler, with a production-grade multi-stage NGINX Alpine Dockerfile.

---

## 🛠️ Tech Stack

| Category | Technology |
| :--- | :--- |
| **Framework** | [Astro v5](https://astro.build/) (Static Site Generation / React Islands) |
| **UI Library** | [React 19](https://react.dev/), [Radix UI](https://www.radix-ui.com/) Primitives, [Shadcn UI](https://ui.shadcn.com/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`), Modern CSS Variables |
| **Animations** | [Framer Motion](https://www.framer.com/motion/), [Magic UI](https://magicui.design/) (Dock, Blur Fade), [React Fast Marquee](https://www.react-fast-marquee.com/) |
| **Interactive** | [`page-mascot`](https://koboyo.com/page-mascot), [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) |
| **Icons** | [Lucide React](https://lucide.dev/), [Radix Icons](https://icons.radix-ui.com/) |
| **Package Manager** | [Bun](https://bun.sh/) / Node.js 20+ |
| **Containerization** | [Docker](https://www.docker.com/) (Multi-stage build with NGINX Alpine) |
| **Deployment** | [Cloudflare Pages](https://pages.cloudflare.com/) ([Wrangler](https://developers.cloudflare.com/workers/wrangler/)) |

---

## 📁 Project Structure

```text
portfolio/
├── .github/
│   └── workflows/          # GitHub Actions CI/CD workflows
├── public/                 # Static assets (fonts, certificates, mascots, resume PDFs)
│   ├── cv/                 # Resume files in PDF format (EN, JA)
│   ├── mascots/            # 3×3 sprite sheets for interactive mascot
│   ├── favicon.svg         # Site favicon
│   ├── robots.txt          # Search engine crawler directives
│   └── sitemap.xml         # XML Sitemap
├── src/
│   ├── app/
│   │   ├── globals.css     # Design tokens and Apple Liquid Glass styles
│   │   └── page.tsx        # Main portfolio content, sections, and logic
│   ├── components/
│   │   ├── magicui/        # Dock and blur-fade animations
│   │   ├── ui/             # Reusable UI primitives (Button, Card, Dialog, Toast)
│   │   ├── download-cv.tsx # CV preview and download trigger with confetti
│   │   ├── language-toggle.tsx # Locale switcher button
│   │   ├── mode-toggle.tsx # Dark/Light theme toggle button
│   │   ├── navbar.tsx      # Floating liquid glass dock navigation
│   │   ├── page-mascot.tsx # Interactive cursor-tracking mascot component
│   │   ├── project-card.tsx# Project portfolio cards
│   │   ├── resume-card.tsx # Chronological experience and education cards
│   │   └── settings-panel.tsx # Theme and font customization dialog
│   ├── data/
│   │   └── resume.tsx      # Portfolio resume data (English and Japanese)
│   ├── layouts/
│   │   └── Layout.astro    # Base HTML document layout and SEO metadata
│   ├── lib/
│   │   └── next-shims.tsx  # Next.js compatibility adapter for Link & Image
│   ├── messages/           # Translation dictionaries (en.json, ja.json)
│   ├── pages/
│   │   ├── index.astro     # Main application entry point
│   │   └── 404.astro       # Custom 404 error page
│   └── types/              # TypeScript types and definitions
├── astro.config.mjs        # Astro configuration with React and Tailwind Vite plugins
├── Dockerfile              # Production multi-stage Docker build with NGINX
├── tailwind.config.ts      # Tailwind CSS theme configuration
├── wrangler.jsonc          # Cloudflare Pages deployment configuration
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- [Bun](https://bun.sh/) (recommended) or [Node.js](https://nodejs.org/) >= 20.0.0

### 1. Installation
Clone the repository and install dependencies:
```bash
bun install
# or: npm install
```

### 2. Development Server
Start the local development server:
```bash
bun run dev
# Server running at http://localhost:4321
```

### 3. Production Build
Generate an optimized static build:
```bash
bun run build
# Output files generated in ./out/
```

### 4. Local Preview
Preview the production build locally:
```bash
bun run preview
```

---

## 🐳 Docker Deployment

The project includes an optimized multi-stage `Dockerfile`:
- **Stage 1 (Builder):** Uses `oven/bun:alpine` to compile static assets.
- **Stage 2 (Runner):** Uses `nginx:alpine` to serve static assets with gzip/brotli caching on port `3000`.

### Build and Run with Docker
```bash
# Build the Docker image
docker build -t portfolio:latest .

# Run the container
docker run -d -p 3000:3000 --name portfolio portfolio:latest

# Open in browser
open http://localhost:3000
```

---

## ☁️ Cloudflare Pages Deployment

Deploy directly using Cloudflare Wrangler:
```bash
bun run deploy
```
This script triggers `bun run build` followed by `wrangler deploy` to synchronize the `./out/` directory with Cloudflare Pages.

---

## 👤 Author

**Thang Nguyen Van (May)**
- 💼 **LinkedIn:** [@thang-nguyen-143488256](https://www.linkedin.com/in/thang-nguyen-143488256/)
- 🐙 **GitHub:** [@vanthang24803](https://github.com/vanthang24803)
- ✉️ **Email:** [maynguyen24.work@gmail.com](mailto:maynguyen24.work@gmail.com)
- 🌐 **Portfolio:** [cv.thangnguyen.io.vn](https://cv.thangnguyen.io.vn)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
