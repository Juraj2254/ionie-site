import type { Metadata, Viewport } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { monaSans } from "@/app/fonts";
import "./globals.css";

/** Only the production deployment may be indexed; previews carry noindex (AC-18). */
const isProduction = process.env.VERCEL_ENV === "production";

export const metadata: Metadata = {
  metadataBase: new URL("https://ionie.io"),
  title: { default: "ionie", template: "%s · ionie" },
  description: "[NEED: meta opis iz seo.md / copy.md]",
  alternates: { canonical: "/" },
  robots: isProduction ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { type: "website", locale: "hr_HR", siteName: "ionie", url: "https://ionie.io/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="hr" className={`${monaSans.variable} antialiased`}>
      <body className="flex min-h-svh flex-col">
        <a
          href="#sadrzaj"
          className="sr-only focus:not-sr-only focus:fixed focus:top-s2 focus:left-s2 focus:z-50 focus:bg-white focus:p-s3 focus:text-ink"
        >
          Preskoči na sadržaj
        </a>
        <SiteHeader />
        <main id="sadrzaj" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
