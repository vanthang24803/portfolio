"use client";

import type { ReactNode } from "react";
import { useLocale, type Locale } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

const LOCALES: Locale[] = ["en", "ja"];

/**
 * Lays both languages in the same grid cell and shows one. The box always takes
 * the size of the longer translation, so switching language moves nothing.
 */
export function Bilingual({
  render,
  as: Tag = "span",
  className,
}: {
  render: (locale: Locale, shown: boolean) => ReactNode;
  as?: "span" | "div";
  className?: string;
}) {
  const active = useLocale();
  return (
    <Tag className={cn("grid", className)}>
      {LOCALES.map((locale) => (
        <Tag
          key={locale}
          lang={locale}
          /* keeps the hidden translation out of search snippets */
          data-nosnippet={locale === active ? undefined : true}
          className={cn("col-start-1 row-start-1 min-w-0", locale !== active && "invisible")}
        >
          {render(locale, locale === active)}
        </Tag>
      ))}
    </Tag>
  );
}
