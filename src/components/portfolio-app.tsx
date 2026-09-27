"use client";

import { ClientLocaleProvider } from "@/components/locale-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/navbar";
import { Toaster } from "@/components/ui/toaster";
import Page from "@/app/page";

export default function PortfolioApp() {
  return (
    <ClientLocaleProvider initialLocale="en">
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
        <TooltipProvider delayDuration={0}>
          <Page />
          <Navbar />
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </ClientLocaleProvider>
  );
}
export { PortfolioApp };
