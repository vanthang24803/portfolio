import { ChevronRight } from "lucide-react";
import type { Locale } from "@/components/locale-provider";
import { Bilingual } from "@/components/site/bilingual";
import { DATA } from "@/data/resume";
import { COPY, CV_PATH } from "@/data/site-copy";
import { cn } from "@/lib/utils";

function Intro({ locale, shown }: { locale: Locale; shown: boolean }) {
  const copy = COPY[locale];
  const { email, tel } = DATA.contact;
  const company = DATA.work[0];
  /* the hidden translation only reserves space, so it must not add a second <h1> */
  const Heading = shown ? "h1" : "p";

  return (
    <>
      <Heading className={cn("text-balance font-medium tracking-[-0.04em] [word-break:auto-phrase]", locale === "ja" ? "text-[26px] sm:text-[33px]" : "text-[32px] sm:text-[42px]", "leading-[1.18] sm:leading-[1.18]")}>
        {copy.hero.title.split(/(e-wallets)/).map((part, i) => (
          <span key={i} className={i % 2 ? "whitespace-nowrap" : undefined}>{part}</span>
        ))}
      </Heading>
      <div className={cn("mt-8 space-y-5 text-ink-muted", locale === "ja" ? "text-[15px]" : "text-[17px]", "leading-[1.6]")}>
        <p>
          {copy.hero.roleBefore}
          <a href={company.href} target="_blank" rel="noopener noreferrer" className="link-inline">
            {company.company}
          </a>
          {copy.hero.roleAfter}
        </p>
        <p>
          {copy.hero.stackBefore}
          <a href="#work" className="link-inline">
            {copy.hero.stackLink}
          </a>
          {copy.hero.stackAfter}
        </p>
        <p>
          {copy.hero.placeBefore}
          <a href={`mailto:${email}`} className="link-inline inline-block max-w-full break-all">
            {email}
          </a>
          {copy.hero.placeJoin}
          <a href={`tel:${tel}`} className="link-inline whitespace-nowrap">
            (+84) 916 627 917
          </a>
          {copy.hero.placeAfter}
        </p>
      </div>
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <a href={CV_PATH[locale]} download className="btn-solid">
          {copy.downloadCv}
          <ChevronRight className="size-4" />
        </a>
        <a href="#contact" className="link-quiet">
          {copy.getInTouch}
          <ChevronRight className="size-4" />
        </a>
      </div>
    </>
  );
}

export function Hero() {
  return (
    <section className="grid items-center gap-12 border-b border-hairline px-6 py-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:px-8 lg:py-16">
      <Bilingual as="div" className="max-w-2xl" render={(locale, shown) => <Intro locale={locale} shown={shown} />} />

      {/* Desktop only: phones and tablets get no photo and, thanks to the media query, never download it */}
      <picture className="hidden [@media(min-width:1024px)_and_(hover:hover)_and_(pointer:fine)]:block">
        <source media="(min-width: 1024px) and (hover: hover) and (pointer: fine)" srcSet={DATA.avatarUrl} />
        <img
          src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
          alt={DATA.name}
          width={640}
          height={853}
          className="mr-8 aspect-[3/4] h-auto w-72 bg-muted object-cover"
        />
      </picture>
    </section>
  );
}
