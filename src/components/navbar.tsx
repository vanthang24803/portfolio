"use client";

import { useState } from "react";
import { ChevronRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useClientLocale } from "@/components/locale-provider";
import { Bilingual } from "@/components/site/bilingual";
import { Icons } from "@/components/icons";
import { Flag } from "@/components/site/flags";
import { DATA } from "@/data/resume";
import { COPY, CV_PATH } from "@/data/site-copy";
import { keepPlace } from "@/lib/keep-place";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const { locale, setLocale } = useClientLocale();
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const copy = COPY[locale];
  const otherLocale = locale === "ja" ? "en" : "ja";

  const links = (["work", "skills", "education", "contact"] as const).map((id) => ({
    id,
    label: copy.nav[id],
  }));
  const cvLabel = (
    <Bilingual
      className="justify-items-center whitespace-nowrap"
      render={(l) => (
        <span className="inline-flex items-center gap-2">
          {COPY[l].downloadCv}
          <ChevronRight className="size-3.5" />
        </span>
      )}
    />
  );
  const GitHub = Icons.github;

  const tools = (
    <>
      <button
        type="button"
        onClick={() => keepPlace(() => setLocale(otherLocale))}
        className="grid size-9 place-items-center transition-opacity hover:opacity-75"
        lang={otherLocale}
        aria-label={copy.language}
        title={copy.language}
      >
        <Flag locale={otherLocale} />
      </button>
      <button
        type="button"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="grid size-9 place-items-center text-ink-muted transition-colors hover:text-foreground"
        aria-label={copy.theme}
      >
        <Sun className="size-4 dark:hidden" />
        <Moon className="hidden size-4 dark:block" />
      </button>
      <a
        href={DATA.contact.social.GitHub.url}
        target="_blank"
        rel="noopener noreferrer"
        className="grid size-9 place-items-center text-ink-muted transition-colors hover:text-foreground"
        aria-label="GitHub"
      >
        <GitHub className="size-4" />
      </a>
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-background/95 backdrop-blur">
      <div className="flex h-16 items-center gap-4 px-6 lg:gap-8 lg:px-8">
        <a href="#top" className="whitespace-nowrap text-base font-semibold tracking-[-0.02em]">
          Thang Nguyen
        </a>

        <nav className="hidden grid-cols-4 items-center lg:grid">
          {links.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="w-24 whitespace-nowrap text-center text-sm text-ink-muted transition-colors hover:text-foreground">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <div className="hidden items-center gap-1 lg:flex">{tools}</div>
          <a href={CV_PATH[locale]} download className="btn-solid ml-2 hidden gap-2 !px-3 !py-2 sm:inline-flex">
            {cvLabel}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid size-9 place-items-center lg:hidden"
            aria-label={copy.nav.menu}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={cn("border-t border-hairline px-6 py-3 lg:hidden", !open && "hidden")}>
        <nav className="flex flex-col">
          {links.map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={() => setOpen(false)} className="border-b border-hairline py-3 text-sm">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1 pt-3">{tools}</div>
        <a href={CV_PATH[locale]} download className="btn-solid mt-3 w-full justify-center sm:hidden">
          {cvLabel}
        </a>
      </div>
    </header>
  );
}
