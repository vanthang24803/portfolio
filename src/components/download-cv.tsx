"use client";

import * as React from "react";
import { buttonVariants } from "@/components/ui/button";
import { DownloadIcon } from "@radix-ui/react-icons";
import confetti from "canvas-confetti";
import { useClientLocale } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

export const DownloadCV = React.forwardRef<
  HTMLAnchorElement,
  React.AnchorHTMLAttributes<HTMLAnchorElement>
>(function DownloadCV(props, ref) {
  const { locale } = useClientLocale();
  const filePath =
    locale === "ja"
      ? "/cv/CV_NguyenVanThang_SE_ja.pdf"
      : "/cv/CV_NguyenVanThang_SE_en.pdf";

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    props.onClick?.(e);
    const rect = e.currentTarget.getBoundingClientRect();
    confetti({
      particleCount: 40,
      spread: 50,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
    });
  };

  return (
    <a
      {...props}
      ref={ref}
      href={filePath}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        buttonVariants({ variant: "ghost", size: "icon" }),
        "size-8 sm:size-9 p-0 flex items-center justify-center rounded-full cursor-pointer",
        props.className
      )}
      onClick={handleClick}
      aria-label="Preview CV"
    >
      <DownloadIcon className="h-[1.1rem] w-[1.1rem] text-neutral-800 dark:text-neutral-200" />
    </a>
  );
});

DownloadCV.displayName = "DownloadCV";
