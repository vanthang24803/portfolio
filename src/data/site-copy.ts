import type { Locale } from "@/components/locale-provider";

/**
 * Copy for the page layout. CV facts live in `resume.tsx`; every figure quoted
 * here is taken from the project descriptions in that file.
 */
const en = {
  nav: { work: "Work", skills: "Skills", education: "Education", contact: "Contact", menu: "Menu" },
  downloadCv: "Download CV",
  getInTouch: "Get in touch",
  theme: "Toggle theme",
  language: "日本語",
  hero: {
    title: "Thang Nguyen Van builds e-wallets and digital banking systems.",
    roleBefore: "Fullstack engineer with 4+ years in fintech, currently at ",
    roleAfter: ".",
    stackBefore: "I work in Node.js, Golang, and microservices, including ",
    stackLink: "core banking integrations",
    stackAfter: " with T24 Temenos and NAPAS, for clients across Vietnam, Thailand, and Australia.",
    placeBefore: "Based in Cau Giay, Hanoi. Reach me at ",
    placeJoin: " or ",
    placeAfter: ".",
  },
  strip: {
    action: "Read details",
    blurbs: [
      "Wallet core serving 50,000+ monthly users.",
      "Interbank transfers wired into T24 core banking.",
      "Cash-in and cash-out with Techcombank and NAPAS.",
      "CDC streaming from core banking into AI services.",
    ],
  },
  clients: "Built for",
  toc: { work: "Experience", results: "Results", skills: "Skills", education: "Education", contact: "Contact" },
  work: { title: "Work experience.", subtitle: "From CRM backends to core banking, one project at a time." },
  results: {
    title: "Results from production.",
    subtitle: "Numbers from systems I have worked on.",
    items: [
      { figure: "45%", label: "Concurrent throughput", title: "Core transaction logic moved to Golang.", source: "Digital Wallet Core" },
      { figure: "50,000+", label: "Monthly users", title: "Backend and frontend services, features delivered 15% ahead of schedule.", source: "Digital Wallet Core" },
      { figure: "30%", label: "Less database load", title: "CRM reporting service backed by Redis caching.", source: "TRUDI, NCC ASIA" },
    ],
  },
  skills: { title: "Skills.", subtitle: "The tools I reach for." },
  education: { title: "Education and certificates.", subtitle: "Where I studied and what I have passed.", view: "View certificate", open: "Open original" },
  contact: {
    title: "Get in touch.",
    subtitle: "Have a project in mind or just want to say hi? I will get back to you.",
    note: "Sending opens your email app with the message filled in.",
    email: "Email",
    phone: "Phone",
  },
  detail: { stack: "Stack", clients: "Clients", present: "Present" },
  footer: { tagline: "Fullstack engineer, fintech.", onPage: "On this page", contact: "Contact", cv: "CV", cvEn: "English (PDF)", cvJa: "Japanese (PDF)" },
};

const ja: typeof en = {
  nav: { work: "職務経験", skills: "スキル", education: "学歴", contact: "お問い合わせ", menu: "メニュー" },
  downloadCv: "履歴書をダウンロード",
  getInTouch: "お問い合わせ",
  theme: "テーマを切り替える",
  language: "English",
  hero: {
    title: "グエン・ヴァン・タンは、電子ウォレットとデジタルバンキングを開発しています。",
    roleBefore: "フィンテック経験4年以上のフルスタックエンジニア。現在は",
    roleAfter: "に所属しています。",
    stackBefore: "Node.js、Golang、マイクロサービスを使い、T24 TemenosやNAPASとの",
    stackLink: "コアバンキング統合",
    stackAfter: "を含め、ベトナム、タイ、オーストラリアのクライアント向けに開発しています。",
    placeBefore: "ハノイ、カウゼイ在住。ご連絡は",
    placeJoin: "または",
    placeAfter: "まで。",
  },
  strip: {
    action: "詳細を見る",
    blurbs: [
      "月間50,000人以上が使うウォレット基盤。",
      "T24コアバンキングと連携する銀行間送金。",
      "TechcombankとNAPASとの入出金連携。",
      "コアバンキングからAIサービスへのCDC配信。",
    ],
  },
  clients: "開発実績",
  toc: { work: "職務経験", results: "成果", skills: "スキル", education: "学歴・資格", contact: "お問い合わせ" },
  work: { title: "職務経験。", subtitle: "CRMのバックエンドからコアバンキングまで。" },
  results: {
    title: "本番環境での成果。",
    subtitle: "携わったシステムの数字です。",
    items: [
      { figure: "45%", label: "同時処理性能の向上", title: "コアトランザクションロジックをGolangへ移行。", source: "デジタルウォレットコア" },
      { figure: "50,000+", label: "月間ユーザー", title: "バックエンドとフロントエンドを担当し、機能を予定より15%早く提供。", source: "デジタルウォレットコア" },
      { figure: "30%", label: "データベース負荷の削減", title: "Redisキャッシュを使ったCRMレポートサービス。", source: "TRUDI、NCC ASIA" },
    ],
  },
  skills: { title: "スキル。", subtitle: "普段使っている技術です。" },
  education: { title: "学歴と資格。", subtitle: "学んだ場所と取得した資格。", view: "証明書を見る", open: "原本を開く" },
  contact: {
    title: "お問い合わせ。",
    subtitle: "プロジェクトのご相談やご挨拶など、お気軽にどうぞ。",
    note: "送信すると、内容が入力された状態でメールアプリが開きます。",
    email: "メール",
    phone: "電話",
  },
  detail: { stack: "使用技術", clients: "クライアント", present: "現在" },
  footer: { tagline: "フィンテックのフルスタックエンジニア。", onPage: "このページ", contact: "連絡先", cv: "履歴書", cvEn: "英語版 (PDF)", cvJa: "日本語版 (PDF)" },
};

export const COPY: Record<Locale, typeof en> = { en, ja };
export type SiteCopy = typeof en;

export const CV_PATH: Record<Locale, string> = {
  en: "/cv/CV_NguyenVanThang_SE_en.pdf",
  ja: "/cv/CV_NguyenVanThang_SE_ja.pdf",
};
