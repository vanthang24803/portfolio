"use client";

import { useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import { Bilingual } from "@/components/site/bilingual";
import { ART, DraftingPaper, Grain, IsoScene } from "@/components/site/project-art";
import { useHoverMotion } from "@/components/site/use-hover-motion";
import { DATA, DATA_JP } from "@/data/resume";
import { COPY } from "@/data/site-copy";

/* A small globe whose meridians turn while the card is hovered */
function Globe() {
  return (
    <svg viewBox="0 0 16 16" className="size-4 shrink-0 text-ink-faint" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" />
      <path d="M1.5 8h13" />
      {[0.9, 2.5].map((offset) => (
        <ellipse key={offset} cx="8" cy="8" rx={6.5 * Math.abs(Math.cos(offset))} ry="6.5" data-motion={JSON.stringify({ kind: "spin", radius: 6.5, offset })} />
      ))}
    </svg>
  );
}

function Card({ index, onSelect }: { index: number; onSelect: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState(false);
  useHoverMotion(ref, active);
  const art = ART[index];

  return (
    <button
      ref={ref}
      type="button"
      onClick={onSelect}
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      onFocus={(e) => e.currentTarget.matches(":focus-visible") && setActive(true)}
      onBlur={() => setActive(false)}
      className="group flex flex-col border-b border-r border-hairline text-left last:border-b-0 sm:[&:nth-child(2n)]:border-r-0 sm:[&:nth-last-child(-n+2)]:border-b-0 lg:border-b-0 lg:[&:nth-child(2)]:border-r lg:last:border-r-0"
    >
      <span
        className="relative isolate block h-72 w-full overflow-hidden transition-colors duration-700 ease-in-out motion-reduce:transition-none lg:h-80"
        style={{ backgroundColor: active ? (art.hoverSurface ?? art.surface) : art.surface }}
      >
        {art.paper && <DraftingPaper />}
        <IsoScene boxes={art.boxes} viewBox={art.viewBox} dim={art.dim} backdrop={art.backdrop} className="relative size-full" />
        <Grain />
      </span>
      <Bilingual
        as="div"
        className="w-full flex-1 px-6 pb-6 pt-5"
        render={(locale) => (
          <div className="flex h-full flex-col">
            <span className="flex items-center gap-2 text-base font-medium">
              <span className="underline-offset-4 group-hover:underline">{(locale === "ja" ? DATA_JP : DATA).work[0].project[index].name}</span>
              <Globe />
            </span>
            <span className="mt-2 text-sm leading-relaxed text-ink-muted">{COPY[locale].strip.blurbs[index]}</span>
            <span className="link-quiet mt-auto pt-10 !text-[13px]">
              {COPY[locale].strip.action}
              <ChevronRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        )}
      />
    </button>
  );
}

export function ProjectStrip({ onSelect }: { onSelect: (index: number) => void }) {
  return (
    <div className="grid border-b border-hairline sm:grid-cols-2 lg:grid-cols-4">
      {ART.map((_, i) => (
        <Card key={i} index={i} onSelect={() => onSelect(i)} />
      ))}
    </div>
  );
}
