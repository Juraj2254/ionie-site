import type { Metadata, Viewport } from "next";

import { isProduction, pageMetadata } from "@/config/seo";
import { SITE_ORIGIN } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  ...pageMetadata({ path: "/" }),
  robots: isProduction ? { index: true, follow: true } : { index: false, follow: false },
  icons: { icon: [{ url: "/logo/favicon.svg", type: "image/svg+xml" }], apple: "/logo/apple-touch-icon.png" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#f1f8f1", colorScheme: "light" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/geomini-800.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/golos-text-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
