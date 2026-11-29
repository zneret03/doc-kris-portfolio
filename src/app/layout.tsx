import type { Metadata, Viewport } from "next";
import { Geist, Newsreader } from "next/font/google";

import { AmbientGlow } from "@/components/ambient-glow";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/layout/skip-link";
import { brandColors } from "@/config/brand-colors";
import { doctorFullName, doctorName, site } from "@/config/site";
import { JsonLd } from "@/features/seo/components/json-ld";
import { physicianJsonLd, websiteJsonLd } from "@/features/seo/structured-data";
import { getSiteUrl, isIndexable } from "@/lib/site-url";
import { cn } from "@/lib/utils";
import "./globals.css";

// Geist sets the text; Newsreader, a sharp roman serif, sets the display and
// headline sizes and the wordmark. Its optical-size axis cuts finer detail
// into the large sizes (design.md, Typography).
const geist = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-heading",
  subsets: ["latin"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: `${site.searchTitle} | ${doctorName}`,
    template: `%s | ${doctorName}`,
  },
  description: site.description,
  applicationName: doctorFullName,
  authors: [{ name: doctorFullName }],
  creator: doctorFullName,
  category: "health",
  robots: isIndexable() ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    siteName: doctorFullName,
    locale: site.locale,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: brandColors.background,
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("dark h-full antialiased", geist.variable, newsreader.variable)}>
      <body className="flex min-h-full flex-col">
        <AmbientGlow />
        <SkipLink />
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="flex-1 pt-20 outline-none sm:pt-24">
          {children}
        </main>
        <SiteFooter />
        <JsonLd data={[physicianJsonLd(), websiteJsonLd()]} />
      </body>
    </html>
  );
}
