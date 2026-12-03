import { ChevronRight, ExternalLink } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { Education } from "@/types";
import type { SiteCopy } from "@/data/site-copy";

export function Certificates({ items, copy }: { items: Education[]; copy: SiteCopy }) {
  return (
    <ul className="border-b border-hairline">
      {items.map((item, index) => {
        const active = item.status === "active" || item.status === "有効";
        return (
          <li key={index} className="grid items-center gap-x-6 gap-y-2 border-t border-hairline py-4 first:border-t-0 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_11rem]">
            <a href={item.href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
              <img loading="lazy" src={item.logoUrl} alt="" className="size-8 border border-hairline bg-white object-contain p-0.5" />
              <span className="text-sm font-medium group-hover:underline group-hover:underline-offset-4">{item.school}</span>
            </a>
            <span className="text-sm text-ink-muted">{item.degree}</span>
            <span className="flex flex-col gap-1 md:items-end">
              {active && (
                <span className="text-sm tabular-nums text-ink-faint">
                  {item.start} – {item.end === "Present" ? copy.detail.present : item.end}
                </span>
              )}
              {item.image && (
                <Dialog>
                  <DialogTrigger asChild>
                    <button type="button" className="link-quiet !text-[13px]">
                      {copy.education.view}
                      <ChevronRight className="size-3.5" />
                    </button>
                  </DialogTrigger>
                  <DialogContent className="flex max-h-[92vh] max-w-lg flex-col !rounded-none p-5" aria-describedby={undefined}>
                    <DialogHeader className="mb-4 pr-10">
                      <DialogTitle className="text-base font-medium">{item.school}</DialogTitle>
                      <a href={item.image} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-foreground">
                        {copy.education.open}
                        <ExternalLink className="size-3" />
                      </a>
                    </DialogHeader>
                    <div className="flex-1 overflow-auto border border-hairline bg-white p-2">
                      <img src={item.image} alt={item.school} className="mx-auto max-h-[70vh] w-auto max-w-full object-contain" />
                    </div>
                  </DialogContent>
                </Dialog>
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
