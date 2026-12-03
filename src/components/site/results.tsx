"use client";

import { useRef, useState, type CSSProperties } from "react";
import { Grain } from "@/components/site/project-art";
import { RESULT_ART } from "@/components/site/results-art";
import { Section } from "@/components/site/section";
import { useHoverMotion } from "@/components/site/use-hover-motion";
import { cn } from "@/lib/utils";
import type { SiteCopy } from "@/data/site-copy";

/* Which project each figure comes from: [company index, project index] */
const SOURCES: [number, number][] = [
  [0, 0],
  [0, 0],
  [1, 0],
];

const FINE_GRID: CSSProperties = {
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.18) 1px, transparent 1px)",
  backgroundSize: "12px 12px",
};

function ResultCard({ index, item, onSelect }: { index: number; item: SiteCopy["results"]["items"][number]; onSelect: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState(false);
  useHoverMotion(ref, active);
  const middle = index === 1;

  return (
    <button
      ref={ref}
      type="button"
      onClick={onSelect}
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      onFocus={(e) => e.currentTarget.matches(":focus-visible") && setActive(true)}
      onBlur={() => setActive(false)}
      className={cn("group text-left", middle && "sm:mt-10")}
    >
      <span className={cn("relative isolate block overflow-hidden bg-[#004cff] text-white", middle ? "aspect-[10/11]" : "aspect-[4/3]")}>
        {/* drafting sheet: a dashed margin and a patch of fine grid */}
        <span className="absolute inset-3 border border-dashed border-white/20" />
        <span className="absolute left-3 top-[28%] h-12 w-24 opacity-70" style={FINE_GRID} />
        <span className="absolute bottom-[3%] right-[4%] top-[17%] w-[72%]">{RESULT_ART[index]}</span>
        <Grain />
        <span className="absolute left-5 top-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.08em]">
          <span className="h-3 w-1.5 shrink-0 bg-white" />
          {item.label}
        </span>
        <span className="absolute bottom-4 left-5 text-[28px] font-medium tracking-[-0.03em]">{item.figure}</span>
      </span>
      <span className="mt-4 block text-sm font-medium leading-snug group-hover:underline group-hover:underline-offset-4">{item.title}</span>
      <span className="mt-1.5 block text-sm text-ink-faint">{item.source}</span>
    </button>
  );
}

export function Results({ copy, onSelect }: { copy: SiteCopy; onSelect: (company: number, project: number) => void }) {
  return (
    <Section id="results" title={copy.results.title} subtitle={copy.results.subtitle}>
      <div className="grid items-start gap-x-5 gap-y-10 sm:grid-cols-3">
        {copy.results.items.map((item, i) => (
          <ResultCard key={item.figure} index={i} item={item} onSelect={() => onSelect(...SOURCES[i])} />
        ))}
      </div>
    </Section>
  );
}
