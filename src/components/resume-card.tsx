"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ChevronRightIcon, ExternalLink, Eye } from "lucide-react";
import Link from "next/link";
import React from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ResumeCardProps } from "@/types";
import { useClientLocale } from "@/components/locale-provider";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

function parsePeriodDate(dateStr: string): Date | null {
  const s = dateStr.trim();
  if (s === "Present" || s === "現在") return new Date();

  // JP: "2025年1月"
  const jpMatch = s.match(/(\d{4})年(\d{1,2})/);
  if (jpMatch) return new Date(parseInt(jpMatch[1]), parseInt(jpMatch[2]) - 1, 1);

  // EN: "Jan 2025", "July 2025"
  const monthMap: Record<string, number> = {
    jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
    jul: 6, july: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
  };
  const enMatch = s.match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (enMatch) {
    const m = monthMap[enMatch[1].toLowerCase()];
    if (m !== undefined) return new Date(parseInt(enMatch[2]), m, 1);
  }
  return null;
}

function calculateDuration(period: string, isJa = false): string {
  const parts = period.split(" - ");
  if (parts.length !== 2) return "";
  const start = parsePeriodDate(parts[0]);
  const end = parsePeriodDate(parts[1]);
  if (!start || !end) return "";
  const total = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
  if (total <= 0) return "";
  const yrs = Math.floor(total / 12);
  const mos = total % 12;
  if (isJa) {
    return [yrs > 0 ? `${yrs}年` : "", mos > 0 ? `${mos}ヶ月` : ""].filter(Boolean).join("");
  }
  return [yrs > 0 ? `${yrs} yr${yrs > 1 ? "s" : ""}` : "", mos > 0 ? `${mos} mo` : ""].filter(Boolean).join(" ");
}

export const ResumeCard = ({
  logoUrl,
  altText,
  title,
  subtitle,
  href,
  period,
  status,
  project,
  image,
}: ResumeCardProps) => {
  const { locale } = useClientLocale();
  const isJa = locale === "ja";
  const [isExpanded, setIsExpanded] = React.useState(true);
  const [isOpenImage, setIsOpenImage] = React.useState(false);

  const handleClick = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (image) {
      setIsOpenImage(true);
    } else if (project) {
      setIsExpanded(!isExpanded);
    }
  };

  return (
    <>
    <div
      className="block cursor-pointer"
      onClick={handleClick}
    >
      <Card className="relative overflow-hidden flex bg-card border border-hairline hover:border-primary/40 hover:shadow-lg hover:shadow-primary/[0.05] transition-all duration-300 rounded-2xl p-5 gap-4 group">
        {/* Subtle ambient top tint matching global primary color */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-primary/[0.03] to-transparent dark:from-primary/[0.06] transition-colors duration-300" />
        <Link href={href || "#"} className="flex-none relative z-10" onClick={(e) => e.stopPropagation()}>
          <Avatar className="border border-hairline group-hover:border-primary/30 transition-colors size-12 bg-canvas-soft">
            <AvatarImage
              src={logoUrl}
              alt={altText}
              className="object-contain"
            />
            <AvatarFallback className="text-xs font-medium">{altText[0]}</AvatarFallback>
          </Avatar>
        </Link>
        <div className="flex-grow items-center flex-col group min-w-0">
          <CardHeader className="p-0">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-x-2 text-base">
              <h3 className="inline-flex items-center font-medium leading-snug text-sm text-foreground group-hover:text-primary transition-colors">
                {title}
                {project && (
                  <ChevronRightIcon
                    className={cn(
                      "size-4 ml-1 text-muted-foreground translate-x-0 transform opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0.5 group-hover:opacity-100",
                      isExpanded ? "rotate-90" : "rotate-0"
                    )}
                  />
                )}
                {image && (
                  <Eye
                    className="size-3.5 ml-1.5 text-muted-foreground opacity-60 group-hover:opacity-100 group-hover:text-primary transition-all"
                  />
                )}
              </h3>
              <div className="flex items-center gap-2 shrink-0">
                {status && (
                  <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                    {status}
                  </Badge>
                )}
                {period && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="text-xs text-muted-foreground whitespace-nowrap cursor-default">
                        {period}
                      </div>
                    </TooltipTrigger>
                    {calculateDuration(period, isJa) && (
                      <TooltipContent side="top" collisionPadding={10} avoidCollisions>
                        <span className="text-xs">{calculateDuration(period, isJa)}</span>
                      </TooltipContent>
                    )}
                  </Tooltip>
                )}
              </div>
            </div>
            {subtitle && (
              <div className="font-sans text-xs text-muted-foreground mt-0.5">{subtitle}</div>
            )}
          </CardHeader>
          {project && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{
                opacity: isExpanded ? 1 : 0,
                height: isExpanded ? "auto" : 0,
              }}
              transition={{
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-4 text-xs sm:text-sm overflow-hidden"
            >
              <div className="relative ml-2 space-y-8 border-l border-hairline">
                {project.map((item, index) => (
                  <div key={index} className="relative pl-6">
                    <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-primary ring-4 ring-primary/15" />

                    <div className="space-y-2">
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
                        <h3 className="font-medium leading-snug text-xs sm:text-sm text-foreground">
                          {item.name}
                        </h3>
                        <div className="flex items-center gap-2 shrink-0">
                          <TooltipProvider>
                            <div className="flex items-center">
                              {item.client.slice(0, 4).map((client, index) => (
                                <div key={index} className="-ml-2 first:ml-0">
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Link
                                        href={client.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-block size-7 rounded-full"
                                        onClick={(e) => e.stopPropagation()}
                                      >
                                        <span className="block size-7 rounded-full">
                                          <Avatar className="size-7 border-2 border-background bg-muted">
                                            <AvatarImage src={client.img} alt={client.name} />
                                            <AvatarFallback>{client.name[0]}</AvatarFallback>
                                          </Avatar>
                                        </span>
                                      </Link>
                                    </TooltipTrigger>
                                    <TooltipContent side="top">
                                      <span className="text-xs">{client.name}</span>
                                    </TooltipContent>
                                  </Tooltip>
                                </div>
                              ))}
                            </div>
                          </TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span className="text-xs text-muted-foreground whitespace-nowrap cursor-default">
                                {item.start} - {item.end}
                              </span>
                            </TooltipTrigger>
                            {calculateDuration(`${item.start} - ${item.end}`) && (
                              <TooltipContent side="top">
                                <span className="text-xs">{calculateDuration(`${item.start} - ${item.end}`)}</span>
                              </TooltipContent>
                            )}
                          </Tooltip>
                        </div>
                      </div>

                      {item.location && (
                        <div className="text-xs text-muted-foreground">
                          {item.location}
                        </div>
                      )}

                      <div className="flex flex-wrap gap-1.5">
                        {item.badges.map((badge, i) => (
                          <Badge key={i} variant="outline" className="text-[10px] px-2 py-0.5 border-border/80 text-muted-foreground hover:border-primary/40 hover:bg-primary/5 hover:text-primary transition-all">
                            {badge}
                          </Badge>
                        ))}
                      </div>

                      <ul className="list-disc pl-4 text-xs text-muted-foreground space-y-1 leading-relaxed">
                        {item.description.map((desc, i) => (
                          <li key={i}>{desc}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </Card>
    </div>

    {image && (
      <Dialog open={isOpenImage} onOpenChange={setIsOpenImage}>
        <DialogContent
          className="max-w-lg max-h-[92vh] p-4 sm:p-5 flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          <DialogHeader className="mb-3 pr-8">
            <div className="flex items-center justify-between gap-2">
              <DialogTitle className="text-base font-semibold">
                {title}
              </DialogTitle>
              <a
                href={image}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors shrink-0"
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink className="size-3" />
                <span>{isJa ? "拡大" : "Open"}</span>
              </a>
            </div>
            {subtitle && (
              <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>
            )}
          </DialogHeader>
          <div className="relative flex-1 overflow-auto rounded-lg border border-hairline bg-muted/20 flex items-center justify-center p-2">
            <img
              src={image}
              alt={altText || title}
              className="max-h-[72vh] w-auto max-w-full rounded object-contain shadow-sm"
            />
          </div>
        </DialogContent>
      </Dialog>
    )}
    </>
  );
};
