"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { SiteCopy } from "@/data/site-copy";

const IDS = ["work", "results", "skills", "education", "contact"] as const;

export function SideNav({ copy }: { copy: SiteCopy }) {
  const [active, setActive] = useState<string>(IDS[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-20% 0px -65% 0px" }
    );
    IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <aside className="hidden border-r border-hairline lg:block">
      <nav aria-label={copy.footer.onPage} className="sticky top-16 flex flex-col py-14">
        {IDS.map((id) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
            className={cn(
              "-ml-px border-l-2 py-1.5 pl-[30px] text-sm transition-colors",
              active === id ? "border-foreground font-medium text-foreground" : "border-transparent text-ink-muted hover:text-foreground"
            )}
          >
            {copy.toc[id]}
          </a>
        ))}
      </nav>
    </aside>
  );
}
