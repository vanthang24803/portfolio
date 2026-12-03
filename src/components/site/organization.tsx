import type { ReactNode } from "react";

/** A company or school, followed by the rows of work done there. */
export function Organization({
  name,
  role,
  href,
  logoUrl,
  period,
  children,
}: {
  name: string;
  role: string;
  href: string;
  logoUrl: string;
  period: string;
  children: ReactNode;
}) {
  return (
    <article className="border-b border-hairline">
      <header className="flex flex-wrap items-center gap-x-6 gap-y-3 pb-5">
        <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
          <img loading="lazy" src={logoUrl} alt="" className="size-11 border border-hairline bg-white object-contain p-1" />
          <span>
            <h3 className="text-base font-medium group-hover:underline group-hover:underline-offset-4">{name}</h3>
            <span className="block text-sm text-ink-muted">{role}</span>
          </span>
        </a>
        <span className="text-sm tabular-nums text-ink-muted sm:ml-auto">{period}</span>
      </header>
      {children}
    </article>
  );
}
