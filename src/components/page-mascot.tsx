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
  return null;
}
