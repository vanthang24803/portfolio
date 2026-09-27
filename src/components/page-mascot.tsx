"use client";

import { Mascot } from "page-mascot";
import { useEffect, useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const CHARACTERS = [
  { id: "fox", name: "Fox", emoji: "🦊" },
  { id: "otter", name: "Otter", emoji: "🦦" },
  { id: "cat", name: "Cat", emoji: "🐱" },
  { id: "panda", name: "Panda", emoji: "🐼" },
  { id: "penguin", name: "Penguin", emoji: "🐧" },
  { id: "dino", name: "Dino", emoji: "🦕" },
  { id: "frog", name: "Frog", emoji: "🐸" },
];

interface PageMascotProps {
  size?: number;
  className?: string;
  mascotClassName?: string;
  defaultChar?: string;
}

export function PageMascot({
  size = 112,
  className = "",
  mascotClassName = "",
  defaultChar = "fox",
}: PageMascotProps) {
  const [charIndex, setCharIndex] = useState(() => {
    const found = CHARACTERS.findIndex((c) => c.id === defaultChar);
    return found !== -1 ? found : 0;
  });

  useEffect(() => {
    const saved = localStorage.getItem("page-mascot-char");
    if (saved) {
      const idx = CHARACTERS.findIndex((c) => c.id === saved);
      if (idx !== -1) setCharIndex(idx);
    }
  }, []);

  const char = CHARACTERS[charIndex];

  const cycleCharacter = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = (charIndex + 1) % CHARACTERS.length;
    setCharIndex(next);
    localStorage.setItem("page-mascot-char", CHARACTERS[next].id);
  };

  const directionsPath = "/mascots/" + char.id + "-directions.webp";
  const reactionsPath = "/mascots/" + char.id + "-reactions.webp";

  return (
    <div className={"relative inline-flex flex-col items-center select-none " + className}>
      <TooltipProvider delayDuration={200}>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="cursor-pointer transition-transform hover:scale-105 active:scale-95">
              <Mascot
                key={char.id}
                directions={directionsPath}
                reactions={reactionsPath}
                size={size}
                className={mascotClassName}
                label={char.name + " mascot"}
              />
            </div>
          </TooltipTrigger>
          <TooltipContent side="top" className="text-[11px] font-mono py-1 px-2.5">
            <p>Boop me! Poke to interact ✨</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      {/* Switch Character pill button */}
      <button
        type="button"
        onClick={cycleCharacter}
        title="Click to switch mascot character"
        className="mt-0.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono text-muted-foreground hover:text-foreground bg-canvas-soft border border-hairline hover:border-primary/40 transition-all cursor-pointer shadow-xs active:scale-95"
      >
        <span>{char.emoji}</span>
        <span className="uppercase text-[9px] font-semibold tracking-wider">{char.name}</span>
      </button>
    </div>
  );
}
