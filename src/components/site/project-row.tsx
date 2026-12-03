import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";
import type { SiteCopy } from "@/data/site-copy";

export function ProjectRow({
  id,
  project,
  copy,
  open,
  onToggle,
}: {
  id: string;
  project: Project;
  copy: SiteCopy;
  open: boolean;
  onToggle: () => void;
}) {
  const Icon = open ? Minus : Plus;

  return (
    <div id={id} className="scroll-mt-20 border-t border-hairline">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`${id}-detail`}
        className="group grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 py-4 text-left md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_11rem_1rem]"
      >
        <span className="text-sm font-medium">{project.name}</span>
        <span className="order-3 text-sm text-ink-muted md:order-none">{project.location}</span>
        <span className="order-4 text-right text-sm tabular-nums text-ink-faint md:order-none">
          {project.start} – {project.end}
        </span>
        <Icon className="size-4 text-ink-faint transition-colors group-hover:text-foreground" />
      </button>

      <div
        id={`${id}-detail`}
        inert={!open}
        className={cn("grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
      >
        <div className="overflow-hidden">
          <div className="grid gap-8 pb-8 pt-1 lg:grid-cols-[minmax(0,1fr)_15rem]">
            <ul className="max-w-[62ch] space-y-2.5 text-sm leading-relaxed text-ink-muted">
              {project.description.map((line, i) => (
                <li key={i} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-ink-faint">
                  {line}
                </li>
              ))}
            </ul>
            <dl className="space-y-5 text-sm">
              <div>
                <dt className="mb-2 font-medium">{copy.detail.stack}</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {project.badges.map((badge) => (
                    <span key={badge} className="tag">{badge}</span>
                  ))}
                </dd>
              </div>
              {project.client.length > 0 && (
                <div>
                  <dt className="mb-2 font-medium">{copy.detail.clients}</dt>
                  <dd className="flex flex-col items-start gap-2">
                    {project.client.map((client) => (
                      <a key={client.name} href={client.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-ink-muted transition-colors hover:text-foreground">
                        <img loading="lazy" src={client.img} alt="" className="size-5 bg-white object-contain p-0.5" />
                        {client.name}
                      </a>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
