"use client";

import { ClientLocaleProvider } from "@/components/locale-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/navbar";
import { Footer } from "@/components/site/footer";
import Page from "@/app/page";

export default function PortfolioApp() {
  return (
    <ClientLocaleProvider initialLocale="en">
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
        <TooltipProvider delayDuration={0}>
          <div className="sm:px-6 lg:px-10">
            <div className="mx-auto min-h-screen max-w-[1320px] border-hairline sm:border-x">
              <Navbar />
              <Page />
              <Footer />
            </div>
          </div>
        </TooltipProvider>
      </ThemeProvider>
    </ClientLocaleProvider>
  );
}
export { PortfolioApp };
