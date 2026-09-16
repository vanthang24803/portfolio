import Navbar from "@/components/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { getTranslations } from "next-intl/server";
import { Toaster } from "@/components/ui/toaster";
import { ClientLocaleProvider } from "@/components/locale-provider";

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const BASE_URL = "https://cv.thangnguyen.io.vn";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations({ locale: "en", namespace: "Metadata" });

  return {
    metadataBase: new URL(BASE_URL),
    title: {
      default: t("title"),
      template: `%s | ${t("title")}`,
    },
    description: t("description"),
    keywords: t("keywords"),
    authors: [{ name: "Thang Nguyen Van", url: BASE_URL }],
    creator: "Thang Nguyen Van",
    alternates: {
      canonical: BASE_URL,
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: BASE_URL,
      siteName: t("title"),
      locale: "en_US",
      type: "website",
      images: [
        {
          url: "/me.jpeg",
          width: 800,
          height: 800,
          alt: t("title"),
        },
      ],
    },
    twitter: {
      card: "summary",
      title: t("title"),
      description: t("description"),
      images: ["/me.jpeg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "bg-background font-sans antialiased",
          roboto.variable
        )}
      >
        <div className="max-w-3xl mx-auto min-h-screen py-12 sm:py-20 px-6">
          <ClientLocaleProvider initialLocale="en">
            <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
              <TooltipProvider delayDuration={0}>
                {children}
                <Navbar />
                <Toaster />
              </TooltipProvider>
            </ThemeProvider>
          </ClientLocaleProvider>
        </div>
      </body>
    </html>
  );
}
