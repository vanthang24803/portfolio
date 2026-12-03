"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import enMessages from "@/messages/en.json";
import jaMessages from "@/messages/ja.json";

export type Locale = "en" | "ja";
const MESSAGES: Record<Locale, any> = { en: enMessages, ja: jaMessages };

interface LocaleCtx {
  locale: Locale;
  setLocale: (l: Locale) => void;
  messages: any;
}

const LocaleContext = createContext<LocaleCtx>({
  locale: "en",
  setLocale: () => {},
  messages: enMessages,
});

export function useClientLocale() {
  return useContext(LocaleContext);
}

export function useLocale() {
  const { locale } = useClientLocale();
  return locale;
}

export function useTranslations(namespace?: string) {
  const { messages } = useClientLocale();
  return (key: string) => {
    if (namespace && messages && messages[namespace]) {
      return messages[namespace][key] ?? key;
    }
    return messages?.[key] ?? key;
  };
}

const JA_FONT = "https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;600&display=swap";

/* Noto Sans JP is large, so it is only requested once someone reads in Japanese */
function loadJapaneseFont() {
  if (document.querySelector(`link[href="${JA_FONT}"]`)) return;
  const link = Object.assign(document.createElement("link"), { rel: "stylesheet", href: JA_FONT });
  document.head.appendChild(link);
}

function TitleSync({ locale }: { locale: Locale }) {
  const t = useTranslations("Metadata");
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.title = t("title");
      document.documentElement.lang = locale;
      if (locale === "ja") loadJapaneseFont();
    }
  }, [t, locale]);
  return null;
}

export function ClientLocaleProvider({
  children,
  initialLocale = "en",
}: {
  children: ReactNode;
  initialLocale?: string;
}) {
  const [locale, setLocaleState] = useState<Locale>(
    (initialLocale === "ja" ? "ja" : "en") as Locale
  );

  useEffect(() => {
    const saved = localStorage.getItem("locale") as Locale | null;
    if (saved === "en" || saved === "ja") setLocaleState(saved);
  }, []);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    localStorage.setItem("locale", l);
  };

  const messages = MESSAGES[locale] || enMessages;

  return (
    <LocaleContext.Provider value={{ locale, setLocale, messages }}>
      <TitleSync locale={locale} />
      {children}
    </LocaleContext.Provider>
  );
}

export { ClientLocaleProvider as NextIntlClientProvider };
