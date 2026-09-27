"use client";

import { PageMascot } from "@/components/page-mascot";

import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { ProjectCard } from "@/components/project-card";
import { ResumeCard } from "@/components/resume-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { DATA, DATA_JP } from "@/data/resume";
import { useLocale, useTranslations } from "@/components/locale-provider";
import { useEffect, useRef, useState, type ComponentType } from "react";
import Markdown from "react-markdown";
import { DataType, ProjectProps } from "@/types";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Send, ChevronDown, FileText, Eye, Download, ExternalLink, LayoutGrid } from "lucide-react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { toast } from "@/hooks/use-toast";
import _Marquee from "react-fast-marquee";
const Marquee = ((_Marquee as any)?.default?.default || (_Marquee as any)?.default || _Marquee) as typeof _Marquee;
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
function ClaudeCodeIcon({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <title>Claude Code</title>
      <path
        clipRule="evenodd"
        fillRule="evenodd"
        d="M20.998 10.949H24v3.102h-3v3.028h-1.487V20H18v-2.921h-1.487V20H15v-2.921H9V20H7.488v-2.921H6V20H4.487v-2.921H3V14.05H0V10.95h3V5h17.998v5.949zM6 10.949h1.488V8.102H6v2.847zm10.51 0H18V8.102h-1.49v2.847z"
        fill="#D97757"
      />
    </svg>
  );
}

function CodexIcon({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <title>OpenAI Codex</title>
      <path
        d="M19.503 0H4.496A4.496 4.496 0 000 4.496v15.007A4.496 4.496 0 004.496 24h15.007A4.496 4.496 0 0024 19.503V4.496A4.496 4.496 0 0019.503 0z"
        fill="#10a37f"
      />
      <circle cx="12" cy="12" r="5" fill="#ffffff" />
    </svg>
  );
}

const ClaudeCode = { Color: ClaudeCodeIcon };
const Codex = { Color: CodexIcon };

type SkillIconType = string | ComponentType<{ size?: number }>;

function SkillIcon({ icon, name }: { icon: SkillIconType; name: string }) {
  const [err, setErr] = useState(false);
  if (typeof icon !== "string") {
    const Icon = icon;
    return <Icon size={20} />;
  }
  if (err) return <span className="size-full flex items-center justify-center text-[9px] font-bold text-foreground/50">{name[0]}</span>;
  return <img src={icon} alt={name} className="size-full object-contain" onError={() => setErr(true)} />;
}

const SKILL_ICONS = [
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg", href: "https://www.typescriptlang.org/" },
  { name: "Golang", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg", href: "https://go.dev/" },
  { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg", href: "https://nodejs.org/" },
  { name: "NestJS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg", href: "https://nestjs.com/" },
  { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg", href: "https://nextjs.org/" },
  { name: "Sails.js", icon: "/tech/sails.png", href: "https://sailsjs.com/" },
  { name: "ASP.NET", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dot-net/dot-net-original.svg", href: "https://dotnet.microsoft.com/" },
  { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg", href: "https://www.postgresql.org/" },
  { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg", href: "https://www.mongodb.com/" },
  { name: "Kafka", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apachekafka/apachekafka-original.svg", href: "https://kafka.apache.org/" },
  { name: "Redis", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg", href: "https://redis.io/" },
  { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg", href: "https://www.docker.com/" },
  { name: "Vue.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg", href: "https://vuejs.org/" },
  { name: "Spring", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg", href: "https://spring.io/" },
  { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg", href: "https://aws.amazon.com/" },
  { name: "C#", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg", href: "https://learn.microsoft.com/en-us/dotnet/csharp/" },
  { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg", href: "https://www.java.com/" },
  { name: "Claude Code", icon: ClaudeCode.Color, href: "https://claude.ai/code" },
  { name: "Codex", icon: Codex.Color, href: "https://platform.openai.com/docs/guides/code" },
];

type SkillItem = { name: string; icon: SkillIconType; href: string };
type SkillCategory = { label: string; labelJa: string; skills: SkillItem[] };

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    label: "Language",
    labelJa: "言語",
    skills: [
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
      { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg", href: "https://www.typescriptlang.org/" },
      { name: "Golang", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg", href: "https://go.dev/" },
      { name: "C#", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg", href: "https://learn.microsoft.com/en-us/dotnet/csharp/" },
      { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg", href: "https://www.java.com/" },
    ],
  },
  {
    label: "Backend",
    labelJa: "バックエンド",
    skills: [
      { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg", href: "https://nodejs.org/" },
      { name: "NestJS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg", href: "https://nestjs.com/" },
      { name: "Sails.js", icon: "/tech/sails.png", href: "https://sailsjs.com/" },
      { name: "ASP.NET", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dot-net/dot-net-original.svg", href: "https://dotnet.microsoft.com/" },
      { name: "Spring", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg", href: "https://spring.io/" },
    ],
  },
  {
    label: "Frontend",
    labelJa: "フロントエンド",
    skills: [
      { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg", href: "https://nextjs.org/" },
      { name: "Vue.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg", href: "https://vuejs.org/" },
      { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg", href: "https://react.dev/" },
    ],
  },
  {
    label: "Other",
    labelJa: "その他",
    skills: [
      { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg", href: "https://www.postgresql.org/" },
      { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg", href: "https://www.mongodb.com/" },
      { name: "Redis", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg", href: "https://redis.io/" },
      { name: "Kafka", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apachekafka/apachekafka-original.svg", href: "https://kafka.apache.org/" },
      { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg", href: "https://www.docker.com/" },
      { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg", href: "https://aws.amazon.com/" },
    ],
  },
  {
    label: "AI",
    labelJa: "AI",
    skills: [
      { name: "Claude Code", icon: ClaudeCode.Color, href: "https://claude.ai/code" },
      { name: "Codex", icon: Codex.Color, href: "https://platform.openai.com/docs/guides/code" },
    ],
  },
];

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  const t = useTranslations("Home");
  const s = useTranslations("Section");
  const a = useTranslations("Actions");
  const btnRef = useRef<HTMLButtonElement>(null);
  const n = useTranslations("Notification");

  const locale = useLocale();

  const data = (locale === "ja" ? DATA_JP : DATA) as unknown as DataType;
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [activeSection, setActiveSection] = useState("about");
  const toggleSection = (id: string) => setCollapsed((p) => ({ ...p, [id]: !p[id] }));

  useEffect(() => {
    const ids = ["about", "work", "education", "certification", "skills", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); });
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, message } = contactForm;
    const subject = encodeURIComponent(`Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.open(`mailto:maynguyen24.work@gmail.com?subject=${subject}&body=${body}`);
  };

  const handlerDownloadCV = () => {
    const filePath =
      locale === "ja"
        ? "/cv/CV_NguyenVanThang_SE_ja.pdf"
        : "/cv/CV_NguyenVanThang_SE_en.pdf";

    const link = document.createElement("a");
    link.href = filePath;
    link.download = filePath.split("/").pop()!;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    if (btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      confetti({
        particleCount: 50,
        spread: 60,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
      });
      toast({
        title: a("Notification"),
        description: n("Download CV"),
        duration: 2000,
      });
    }
  };

  const TOC_ITEMS = [
    { id: "about", label: s("about") },
    { id: "work", label: locale === "ja" ? "職務経験" : "Work" },
    { id: "education", label: locale === "ja" ? "学歴" : "Education" },
    { id: "certification", label: locale === "ja" ? "資格" : "Certification" },
    { id: "skills", label: locale === "ja" ? "スキル" : "Skills" },
    { id: "contact", label: locale === "ja" ? "お問い合わせ" : "Contact" },
  ];

  return (
    <>
      {/* Fixed Mascot on the left margin (wide screens) */}
      <aside className="hidden xl:flex fixed top-28 left-[calc(50%-530px)] z-30 flex-col items-center select-none pointer-events-auto">
        <PageMascot size={110} />
      </aside>

      {/* Fixed TOC sidebar — visible only on wide screens */}
      <aside className="hidden xl:flex fixed top-1/2 -translate-y-1/2 left-[calc(50%+420px)] flex-col gap-1 w-36">
        <p className="text-[10px] font-semibold tracking-[0.08em] uppercase text-muted-foreground mb-2 px-2">
          {locale === "ja" ? "このページ" : "On this page"}
        </p>
        {TOC_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className={cn(
              "text-left text-[12px] px-2 py-1 rounded-md transition-all",
              activeSection === item.id
                ? "text-primary font-semibold bg-primary/8"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {item.label}
          </button>
        ))}
      </aside>

    <main className="flex flex-col min-h-[100dvh] space-y-16 pb-24">

      {/* Hero */}
      <section id="hero" className="pt-4">
        <div className="flex flex-col-reverse sm:flex-row sm:items-start sm:justify-between gap-6">
          <div className="flex-1 space-y-4">
            <BlurFadeText
              delay={BLUR_FADE_DELAY}
              className="text-3xl sm:text-4xl xl:text-5xl font-bold tracking-[-0.033em] leading-[1.05] break-keep text-foreground"
              yOffset={8}
              text={t("fullName")}
            />
            <BlurFade delay={BLUR_FADE_DELAY * 1.5}>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-muted-foreground">
                <span>{locale === "ja" ? "ハノイ、カウゼイ" : "Cau Giay, HN"}</span>
                <span className="text-muted-foreground/60 select-none">|</span>
                <a
                  href="tel:+84916627917"
                  className="hover:text-foreground transition-colors"
                >
                  (+84) 916627917
                </a>
                <span className="text-muted-foreground/60 select-none">|</span>
                <a
                  href="mailto:maynguyen24.work@gmail.com"
                  className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity"
                >
                  maynguyen24.work@gmail.com
                </a>
                <span className="text-muted-foreground/60 select-none">|</span>
                <a
                  href="https://www.linkedin.com/in/thang-nguyen-143488256/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity"
                >
                  LinkedIn
                </a>
              </div>
            </BlurFade>
            <BlurFadeText
              className="text-[15px] text-muted-foreground leading-[1.33] max-w-lg"
              delay={BLUR_FADE_DELAY * 2}
              text={t("description")}
            />
          </div>
          <BlurFade delay={BLUR_FADE_DELAY}>
            <div className="flex items-center justify-start sm:justify-end gap-4">
              {/* Mascot parallel (// song song) with avatar on mobile & tablet */}
              <div className="xl:hidden">
                <PageMascot
                  size={112}
                  mascotClassName="!w-28 !h-28 sm:!w-32 sm:!h-32"
                />
              </div>
              <Avatar className="size-28 sm:size-32 border border-hairline shadow-sm shrink-0">
                <AvatarImage alt={data?.name} src={data?.avatarUrl} className="object-cover object-top" />
                <AvatarFallback className="text-xl font-semibold">{data?.initials}</AvatarFallback>
              </Avatar>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-hairline pt-10 overflow-x-hidden">
        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <button className="w-full flex items-center justify-between group mb-4" onClick={() => toggleSection("about")}>
            <h2 className="text-[22px] font-bold tracking-[-0.011em] leading-[1.27] text-foreground group-hover:text-primary transition-colors">{s("about")}</h2>
            <ChevronDown className={cn("size-4 text-muted-foreground group-hover:text-primary transition-colors duration-300", collapsed.about && "-rotate-90")} />
          </button>
        </BlurFade>
        <motion.div initial={false} animate={{ height: collapsed.about ? 0 : "auto", opacity: collapsed.about ? 0 : 1 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden w-full">
          <BlurFade delay={BLUR_FADE_DELAY * 4} className="w-full min-w-0" yOffset={0}>
            <div className="relative overflow-hidden rounded-2xl border border-hairline bg-card p-6 shadow-sm hover:border-primary/40 hover:shadow-lg hover:shadow-primary/[0.05] transition-all duration-300">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-primary/[0.03] to-transparent dark:from-primary/[0.06] transition-colors duration-300" />
              <div className="relative w-full min-w-0 font-sans text-[15px] text-muted-foreground leading-[1.6] [&_strong]:font-semibold [&_strong]:text-foreground [&_p]:m-0">
                <Markdown>{t("summary")}</Markdown>
              </div>
            </div>
          </BlurFade>
        </motion.div>
      </section>

      {/* Work */}
      <section id="work" className="border-t border-hairline pt-10">
        <BlurFade delay={BLUR_FADE_DELAY * 5}>
          <button className="w-full flex items-center justify-between group mb-5" onClick={() => toggleSection("work")}>
            <h2 className="text-[22px] font-bold tracking-[-0.011em] leading-[1.27] text-foreground group-hover:text-primary transition-colors">{s("work")}</h2>
            <ChevronDown className={cn("size-4 text-muted-foreground group-hover:text-primary transition-colors duration-300", collapsed.work && "-rotate-90")} />
          </button>
        </BlurFade>
        <motion.div initial={false} animate={{ height: collapsed.work ? 0 : "auto", opacity: collapsed.work ? 0 : 1 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
          <div className="flex min-h-0 flex-col gap-y-5 pt-[5px]">
            {data && data.work.map((work, id) => (
              <BlurFade key={work.company} delay={BLUR_FADE_DELAY * 6 + id * 0.05}>
                <ResumeCard
                  logoUrl={work.logoUrl}
                  altText={work.company}
                  title={work.company}
                  subtitle={work.title}
                  href={work.href}
                  period={`${work.start} - ${work.end ?? "Present"}`}
                  project={work.project as ProjectProps[]}
                />
              </BlurFade>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Education */}
      <section id="education" className="border-t border-hairline pt-10">
        <BlurFade delay={BLUR_FADE_DELAY * 7}>
          <button className="w-full flex items-center justify-between group mb-4" onClick={() => toggleSection("education")}>
            <h2 className="text-[22px] font-bold tracking-[-0.011em] leading-[1.27] text-foreground group-hover:text-primary transition-colors">{s("education")}</h2>
            <ChevronDown className={cn("size-4 text-muted-foreground group-hover:text-primary transition-colors duration-300", collapsed.education && "-rotate-90")} />
          </button>
        </BlurFade>
        <motion.div initial={false} animate={{ height: collapsed.education ? 0 : "auto", opacity: collapsed.education ? 0 : 1 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
          <div className="flex min-h-0 flex-col gap-y-4 pt-[5px]">
            {data && data.education.map((education, id) => (
              <BlurFade key={education.school} delay={BLUR_FADE_DELAY * 8 + id * 0.05}>
                <ResumeCard
                  href={education.href}
                  logoUrl={education.logoUrl}
                  altText={education.school}
                  title={education.school}
                  subtitle={education.degree}
                  period={`${education.start} - ${education.end}`}
                  project={education.project as ProjectProps[]}
                />
              </BlurFade>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Certification */}
      <section id="certification" className="border-t border-hairline pt-10">
        <BlurFade delay={BLUR_FADE_DELAY * 7}>
          <button className="w-full flex items-center justify-between group mb-4" onClick={() => toggleSection("certification")}>
            <h2 className="text-[22px] font-bold tracking-[-0.011em] leading-[1.27] text-foreground group-hover:text-primary transition-colors">{s("certification")}</h2>
            <ChevronDown className={cn("size-4 text-muted-foreground group-hover:text-primary transition-colors duration-300", collapsed.certification && "-rotate-90")} />
          </button>
        </BlurFade>
        <motion.div initial={false} animate={{ height: collapsed.certification ? 0 : "auto", opacity: collapsed.certification ? 0 : 1 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }} className="overflow-hidden">
          <div className="flex min-h-0 flex-col gap-y-4 pt-[5px]">
            {data && data.certification.map((certification, id) => (
              <BlurFade key={certification.school} delay={BLUR_FADE_DELAY * 8 + id * 0.05}>
                <ResumeCard
                  href={certification.href}
                  logoUrl={certification.logoUrl}
                  altText={certification.school}
                  title={certification.school}
                  subtitle={certification.degree}
                  period={
                    certification.status === "active" || certification.status === "有効"
                      ? `${certification.start} - ${certification.end}`
                      : ""
                  }
                  project={certification.project as ProjectProps[]}
                  status={undefined}
                  image={certification.image}
                />
              </BlurFade>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Skills */}
      <section id="skills" className="border-t border-hairline pt-10">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-[22px] font-bold tracking-[-0.011em] leading-[1.27] text-foreground">
                {s("skills")}
              </h2>
              <Dialog>
                <DialogTrigger asChild>
                  <button className="glass-panel flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-[12px] font-medium text-foreground hover:text-primary hover:border-primary/40 transition-all cursor-pointer active:scale-95">
                    <LayoutGrid className="size-3.5" />
                    <span>{s("viewAll")}</span>
                  </button>
                </DialogTrigger>
                <DialogContent className="max-h-[85vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{s("skills")}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-6">
                    {SKILL_CATEGORIES.map((cat) => (
                      <div key={cat.label}>
                        <p className="text-[11px] font-semibold tracking-[0.06em] uppercase text-muted-foreground mb-3">
                          {locale === "ja" ? cat.labelJa : cat.label}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {cat.skills.map((skill) => (
                            <a
                              key={skill.name}
                              href={skill.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-card border border-hairline hover:border-primary/50 hover:shadow-sm hover:shadow-primary/10 transition-all group"
                            >
                              <span className="flex shrink-0 size-4 items-center justify-center">
                                <SkillIcon icon={skill.icon} name={skill.name} />
                              </span>
                              <span className="text-[12px] font-medium leading-none text-foreground whitespace-nowrap group-hover:text-primary transition-colors">
                                {skill.name}
                              </span>
                            </a>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 10}>
            <div className="-mx-4 sm:-mx-6 lg:-mx-8">
              <Marquee pauseOnHover speed={40} gradient={false} className="py-2">
                {SKILL_ICONS.map((skill) => (
                  <a
                    key={skill.name}
                    href={skill.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 mx-2 px-4 py-2.5 rounded-xl bg-card border border-hairline hover:border-primary/50 hover:shadow-md hover:shadow-primary/10 hover:-translate-y-0.5 transition-all group"
                  >
                    <span className="flex shrink-0 size-5 items-center justify-center">
                      <SkillIcon icon={skill.icon} name={skill.name} />
                    </span>
                    <span className="text-[13px] font-medium leading-none text-foreground whitespace-nowrap group-hover:text-primary transition-colors">
                      {skill.name}
                    </span>
                  </a>
                ))}
              </Marquee>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-hairline pt-10">
        <BlurFade delay={BLUR_FADE_DELAY * 16}>
          <div className="relative overflow-hidden rounded-2xl border border-hairline bg-card p-8 sm:p-10 shadow-sm transition-all duration-300 dark:border-border">
            {/* Subtle top tint matching global primary color */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-primary/[0.06] to-transparent dark:from-primary/[0.12] transition-colors duration-300" />

            <div className="relative max-w-lg mx-auto">
              <h2 className="text-[26px] font-bold tracking-[-0.024em] leading-[1.23] mb-2 text-foreground text-center">
                {s("contact")}
              </h2>
              <p className="text-[14px] text-muted-foreground text-center mb-8 leading-[1.4]">
                {s("contactSubtitle")}
              </p>
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[12px] font-medium text-foreground/80 tracking-[0.01em]">
                      {s("yourName")}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={s("namePlaceholder")}
                      value={contactForm.name}
                      onChange={(e) => setContactForm((f) => ({ ...f, name: e.target.value }))}
                      className="glass-input rounded-xl px-3.5 py-2.5 text-[14px] text-foreground placeholder:text-muted-foreground/50 focus:outline-none transition-all w-full"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[12px] font-medium text-foreground/80 tracking-[0.01em]">
                      {s("yourEmail")}
                    </label>
                    <input
                      type="email"
                      required
                      placeholder={s("emailPlaceholder")}
                      value={contactForm.email}
                      onChange={(e) => setContactForm((f) => ({ ...f, email: e.target.value }))}
                      className="glass-input rounded-xl px-3.5 py-2.5 text-[14px] text-foreground placeholder:text-muted-foreground/50 focus:outline-none transition-all w-full"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-medium text-foreground/80 tracking-[0.01em]">
                    {s("yourMessage")}
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder={s("messagePlaceholder")}
                    value={contactForm.message}
                    onChange={(e) => setContactForm((f) => ({ ...f, message: e.target.value }))}
                    className="glass-input rounded-xl px-3.5 py-2.5 text-[14px] text-foreground placeholder:text-muted-foreground/50 focus:outline-none transition-all resize-none w-full"
                  />
                </div>
                <div className="flex justify-end pt-1">
                  <Button
                    type="submit"
                    className="glass-panel text-foreground hover:text-primary hover:border-primary/40 font-medium text-sm rounded-full px-6 py-2.5 transition-all duration-300 flex items-center gap-2 cursor-pointer group active:scale-95"
                  >
                    <span>{s("sendMessage")}</span>
                    <Send className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </BlurFade>
      </section>

      {/* Download CV */}
      <section id="downloadCv">
        <BlurFade delay={BLUR_FADE_DELAY * 17}>
          <div className="rounded-xl bg-canvas-soft border border-hairline px-8 py-12 text-center">
            <h2 className="text-[26px] font-bold tracking-[-0.024em] leading-[1.23] text-foreground mb-3">
              {s("downloadCV")}
            </h2>
            <p className="text-[15px] text-ink-muted max-w-md mx-auto mb-6 leading-[1.33]">
              {s("downloadCVDescription")}
            </p>
            <div className="flex justify-center">
              <Button
                ref={btnRef}
                onClick={handlerDownloadCV}
                className="glass-panel mx-auto text-foreground hover:text-primary hover:border-primary/40 font-medium text-sm rounded-full px-8 py-3 transition-all duration-300 inline-flex items-center justify-center gap-2.5 cursor-pointer shadow-lg active:scale-95"
              >
                <span>{a("Download CV")}</span>
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </BlurFade>
      </section>
    </main>
    </>
  );
}
