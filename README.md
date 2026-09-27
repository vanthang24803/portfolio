# 🚀 Thang Nguyen Van - Portfolio

[![Built with Astro](https://img.shields.io/badge/Astro-5.x-ff5d01?logo=astro&logoColor=white)](https://astro.build/)
[![React 19](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Cloudflare Pages](https://img.shields.io/badge/Deployed_on-Cloudflare_Pages-f38020?logo=cloudflare&logoColor=white)](https://pages.cloudflare.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> Trang hồ sơ cá nhân (Portfolio / Interactive CV) của **Thắng Nguyễn Văn (May)** — Kỹ sư phần mềm Fullstack chuyên sâu về kiến trúc Fintech, hệ thống thanh toán ngân hàng lõi và vi dịch vụ phân tán.

🌐 **Trang web chính thức:** [cv.thangnguyen.io.vn](https://cv.thangnguyen.io.vn)

---

## ✨ Điểm nổi bật (Key Features)

- ⚡ **Astro v5 Core:** Kiến trúc tĩnh siêu tốc, tải trang tức thì, zero-JS mặc định với cơ chế React Islands (`@astrojs/react`) cho các thành phần tương tác.
- 🎨 **Apple Liquid Glass UI:** Giao diện lấy cảm hứng từ ngôn ngữ thiết kế kính mờ thủy tinh lỏng của Apple (visionOS / macOS Sonoma), hiệu ứng phản quang specular rim và bóng mờ đa tầng.
- 🦊 **Interactive Page Mascot:** Tích hợp mascot tương tác từ [`page-mascot`](https://koboyo.com/page-mascot), tự động xoay đầu dõi theo con trỏ chuột, biểu cảm phản hồi khi poke/click (bắn tim, nháy mắt, lấp lánh, chóng mặt) và hỗ trợ đổi 7 nhân vật thú cưng.
- 📱 **Mobile-First & Responsive:** Mascot và Avatar đặt song song (`//`) bằng kích thước nhau trên mobile, chuyển sang ghim cố định lề trái màn hình trên desktop.
- 🌐 **Đa ngôn ngữ (i18n):** Hỗ trợ chuyển đổi tức thì giữa Tiếng Anh (English) và Tiếng Nhật (日本語).
- 🌓 **Chế độ Sáng / Tối (Dark / Light Mode):** Hỗ trợ chuyển đổi theme mượt mà không chớp nháy (Zero FOUC), tùy biến bảng màu accent và font chữ qua bảng cài đặt.
- ☁️ **Cloudflare Pages Ready:** Tự động build tĩnh vào thư mục `./out/` và triển khai trực tiếp qua Cloudflare Wrangler.

---

## 🛠️ Công nghệ sử dụng (Tech Stack)

| Lĩnh vực | Công nghệ |
| :--- | :--- |
| **Framework** | [Astro v5](https://astro.build/) (Static Site Generation / Islands Architecture) |
| **UI Library** | [React 19](https://react.dev/), [Radix UI](https://www.radix-ui.com/) Primitives, [Shadcn UI](https://ui.shadcn.com/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`), CSS Variables |
| **Animations** | [Framer Motion](https://www.framer.com/motion/), [Magic UI](https://magicui.design/) (Dock, Blur Fade), [React Fast Marquee](https://www.react-fast-marquee.com/) |
| **Interactive** | [`page-mascot`](https://koboyo.com/page-mascot), [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) |
| **Icons** | [Lucide React](https://lucide.dev/), [Radix Icons](https://icons.radix-ui.com/) |
| **Package Manager** | [Bun](https://bun.sh/) / Node.js 20+ |
| **Hosting** | [Cloudflare Pages](https://pages.cloudflare.com/) ([Wrangler](https://developers.cloudflare.com/workers/wrangler/)) |

---

## 📁 Cấu trúc thư mục (Project Structure)

```text
portfolio/
├── public/                 # Static assets (fonts, certificates, mascots, resume PDFs)
│   ├── cv/                 # File CV PDF (EN, JA)
│   ├── mascots/            # Sprite sheet 3×3 cho Page Mascot
│   ├── favicon.svg         # Favicon
│   ├── robots.txt          # SEO Robots configuration
│   └── sitemap.xml         # Sitemap index
├── src/
│   ├── app/
│   │   ├── globals.css     # Design tokens, Apple Liquid Glass (.glass-panel)
│   │   └── page.tsx        # Nội dung chính của Portfolio (Sections, Experience, Skills)
│   ├── components/
│   │   ├── magicui/        # Dock, BlurFade animations
│   │   ├── ui/             # Button, Avatar, Card, Dialog, Toast, Tooltip
│   │   ├── download-cv.tsx # Nút tải CV kèm hiệu ứng Confetti
│   │   ├── language-toggle.tsx # Nút chuyển đổi ngôn ngữ EN / JA
│   │   ├── mode-toggle.tsx # Nút chuyển đổi Dark / Light mode
│   │   ├── navbar.tsx      # Thanh Dock kính mờ cố định phía dưới
│   │   ├── page-mascot.tsx # Component Mascot bám chuột & đổi nhân vật
│   │   ├── project-card.tsx# Thẻ dự án cá nhân
│   │   ├── resume-card.tsx # Thẻ mốc thời gian kinh nghiệm & học vấn
│   │   └── settings-panel.tsx # Bảng tùy biến giao diện, font chữ, màu sắc
│   ├── data/
│   │   └── resume.tsx      # Dữ liệu hồ sơ (bản tiếng Anh & tiếng Nhật)
│   ├── layouts/
│   │   └── Layout.astro    # Shell HTML gốc (SEO, Fonts, Dark Mode inline script)
│   ├── lib/
│   │   └── next-shims.tsx  # Adapter tương thích cho Link & Image
│   ├── messages/           # Từ điển bản địa hóa (en.json, ja.json)
│   ├── pages/
│   │   ├── index.astro     # Entry point chính của Astro
│   │   └── 404.astro       # Trang lỗi 404
│   └── types/              # TypeScript interface & types
├── astro.config.mjs        # Cấu hình Astro v5, React integration, Vite aliases
├── tailwind.config.ts      # Cấu hình Tailwind CSS
├── wrangler.jsonc          # Cấu hình Cloudflare Pages deployment
└── package.json
```

---

## 🚀 Khởi chạy dự án (Getting Started)

### Yêu cầu môi trường
- [Bun](https://bun.sh/) (khuyến nghị) hoặc [Node.js](https://nodejs.org/) $\ge$ 20.0.0

### 1. Cài đặt thư viện
```bash
bun install
# hoặc: npm install
```

### 2. Chạy môi trường phát triển (Development)
```bash
bun run dev
# Mở trình duyệt tại http://localhost:4321
```

### 3. Đóng gói bản phát hành (Production Build)
```bash
bun run build
# Bản build tĩnh xuất ra thư mục ./out/
```

### 4. Xem trước bản build (Preview)
```bash
bun run preview
```

### 5. Triển khai lên Cloudflare Pages
```bash
bun run deploy
# Tự động build và đẩy lên Cloudflare qua wrangler
```

---

## 👤 Tác giả (Author)

**Thắng Nguyễn Văn (May)**
- 💼 **LinkedIn:** [@thang-nguyen-143488256](https://www.linkedin.com/in/thang-nguyen-143488256/)
- 🐙 **GitHub:** [@vanthang24803](https://github.com/vanthang24803)
- ✉️ **Email:** [maynguyen24.work@gmail.com](mailto:maynguyen24.work@gmail.com)
- 🌐 **Website:** [cv.thangnguyen.io.vn](https://cv.thangnguyen.io.vn)

---

## 📄 Bản quyền (License)

Dự án này được phát hành dưới giấy phép [MIT License](LICENSE).
