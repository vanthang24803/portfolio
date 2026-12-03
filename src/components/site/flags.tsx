import { useId } from "react";
import type { Locale } from "@/components/locale-provider";

const FRAME = "size-[22px] overflow-hidden rounded-full ring-1 ring-black/10 dark:ring-white/20";

function Japan() {
  return (
    <svg viewBox="0 0 20 20" className={FRAME} aria-hidden="true" focusable="false">
      <rect width="20" height="20" fill="#fff" />
      <circle cx="10" cy="10" r="5.6" fill="#bc002d" />
    </svg>
  );
}

function UnitedKingdom() {
  /* The header renders this twice (desktop and mobile), so the clip id must be unique */
  const clip = useId();
  return (
    <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" className={FRAME} aria-hidden="true" focusable="false">
      <clipPath id={clip}>
        <path d="M30 15h30v15zv15H0zH0V0zV0h30z" />
      </clipPath>
      <path d="M0 0h60v30H0z" fill="#012169" />
      <path d="M0 0l60 30M60 0L0 30" stroke="#fff" strokeWidth="6" />
      <path d="M0 0l60 30M60 0L0 30" stroke="#c8102e" strokeWidth="4" clipPath={`url(#${clip})`} />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#c8102e" strokeWidth="6" />
    </svg>
  );
}

export function Flag({ locale }: { locale: Locale }) {
  return locale === "ja" ? <Japan /> : <UnitedKingdom />;
}
