"use client";

import { NextIntlClientProvider, useTranslations } from "next-intl";
import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import enMessages from "@/messages/en.json";
import jaMessages from "@/messages/ja.json";

type Locale = "en" | "ja";
const MESSAGES: Record<Locale, typeof enMessages> = { en: enMessages, ja: jaMessages as any };

interface LocaleCtx {
  locale: Locale;
  setLocale: (l: Locale) => void;
}

const LocaleContext = createContext<LocaleCtx>({ locale: "en", setLocale: () => {} });

function TitleSync({ locale }: { locale: Locale }) {
  const t = useTranslations("Metadata");
  useEffect(() => {
    document.title = t("title");
    document.documentElement.lang = locale;
  }, [t, locale]);
  return null;
}

export function ClientLocaleProvider({
  children,
  initialLocale,
}: {
  children: ReactNode;
  initialLocale: string;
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

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      <NextIntlClientProvider key={locale} locale={locale} messages={MESSAGES[locale]} timeZone={locale === "ja" ? "Asia/Tokyo" : "Asia/Ho_Chi_Minh"}>
        <TitleSync locale={locale} />
        {children}
      </NextIntlClientProvider>
    </LocaleContext.Provider>
  );
}

export function useClientLocale() {
  return useContext(LocaleContext);
}
