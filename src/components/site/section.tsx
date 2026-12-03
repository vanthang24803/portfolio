import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  title,
  subtitle,
  children,
  className,
}: {
  id: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("scroll-mt-16 border-b border-hairline px-6 py-14 last:border-b-0 lg:px-8 lg:py-16", className)}>
      <h2 className="max-w-xl text-balance text-2xl font-medium leading-[1.3] tracking-[-0.025em]">
        {title} <span className="text-ink-faint">{subtitle}</span>
      </h2>
      <div className="mt-10">{children}</div>
    </section>
  );
}
