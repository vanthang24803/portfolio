"use client";

import { Dock, DockIcon } from "@/components/magicui/dock";
import { ModeToggle } from "@/components/mode-toggle";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { LanguageToggle } from "@/components/language-toggle";
import { useTranslations } from "@/components/locale-provider";
import { DownloadCV } from "@/components/download-cv";
import { SettingsPanel } from "@/components/settings-panel";

export default function Navbar() {
  const t = useTranslations("Actions");
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 mx-auto mb-4 flex origin-bottom h-full max-h-14">
      <div className="fixed bottom-0 inset-x-0 h-16 w-full bg-background to-transparent backdrop-blur-lg [-webkit-mask-image:linear-gradient(to_top,black,transparent)] dark:bg-background"></div>
      <Dock className="z-50 pointer-events-auto relative mx-auto flex min-h-full h-full items-center px-1.5 sm:px-2 gap-0.5 sm:gap-1 glass-panel">
        {DATA.navbar.map((item) => (
          <DockIcon key={item.href}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  href={item.href}
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "icon" }),
                    "size-8 sm:size-9 p-0 flex items-center justify-center rounded-full"
                  )}
                >
                  <item.icon className="size-4" />
                </Link>
              </TooltipTrigger>
              <TooltipContent>
                <p>{t(item.label)}</p>
              </TooltipContent>
            </Tooltip>
          </DockIcon>
        ))}
        <Separator orientation="vertical" className="h-5 sm:h-6 my-auto mx-0.5 sm:mx-1 opacity-40" />
        {Object.entries(DATA.contact.social)
          .filter(([_, social]) => social.navbar)
          .map(([name, social]) => (
            <DockIcon key={name}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    href={social.url}
                    target={social.url.startsWith("tel:") ? undefined : "_blank"}
                    rel={social.url.startsWith("tel:") ? undefined : "noopener noreferrer"}
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "icon" }),
                    "size-8 sm:size-9 p-0 flex items-center justify-center rounded-full"
                  )}
                >
                    <social.icon className="size-4" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{t(name)}</p>
                </TooltipContent>
              </Tooltip>
            </DockIcon>
          ))}
        <Separator orientation="vertical" className="h-5 sm:h-6 my-auto mx-0.5 sm:mx-1 opacity-40" />

        <DockIcon>
          <Tooltip>
            <TooltipTrigger asChild>
              <ModeToggle />
            </TooltipTrigger>
            <TooltipContent>
              <p>{t("Theme")}</p>
            </TooltipContent>
          </Tooltip>
        </DockIcon>

        <DockIcon>
          <Tooltip>
            <TooltipTrigger asChild>
              <LanguageToggle />
            </TooltipTrigger>
            <TooltipContent>
              <p>{t("Language")}</p>
            </TooltipContent>
          </Tooltip>
        </DockIcon>

        <DockIcon>
          <Tooltip>
            <TooltipTrigger asChild>
              <DownloadCV />
            </TooltipTrigger>
            <TooltipContent>
              <p>{t("Download CV")}</p>
            </TooltipContent>
          </Tooltip>
        </DockIcon>

        <DockIcon>
          <SettingsPanel />
        </DockIcon>
      </Dock>
    </div>
  );
}
