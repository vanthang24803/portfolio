"use client";

import { Section } from "@/components/site/section";
import { SKILL_CATEGORIES, SkillIcon } from "@/data/skills";
import type { Locale } from "@/components/locale-provider";
import { cn } from "@/lib/utils";
import type { SiteCopy } from "@/data/site-copy";

/* Logos drawn in black, which would disappear on the dark theme */
const BLACK_LOGOS = new Set(["Kafka", "Next.js"]);

export function Skills({ locale, copy }: { locale: Locale; copy: SiteCopy }) {
  return (
    <Section id="skills" title={copy.skills.title} subtitle={copy.skills.subtitle}>
      <dl className="border-b border-hairline">
        {SKILL_CATEGORIES.map((category) => (
          <div key={category.label} className="grid gap-3 border-t border-hairline py-4 sm:grid-cols-[10rem_minmax(0,1fr)]">
            <dt className="text-sm font-medium">{locale === "ja" ? category.labelJa : category.label}</dt>
            <dd className="flex flex-wrap gap-x-6 gap-y-3">
              {category.skills.map((skill) => (
                <a key={skill.name} href={skill.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-foreground">
                  <span className={cn("flex size-4 shrink-0 items-center justify-center [&_svg]:size-4", BLACK_LOGOS.has(skill.name) && "dark:invert")}>
                    <SkillIcon icon={skill.icon} name="" />
                  </span>
                  {skill.name}
                </a>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
