import type { Metadata, Viewport } from "next";
import Script from "next/script";

import { isProduction, SITE_ORIGIN } from "@/config/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  robots: isProduction ? { index: true, follow: true } : { index: false, follow: false },
  icons: {
    icon: [
      { url: "/logo/favicon.svg", type: "image/svg+xml" },
      { url: "/logo/favicon.ico", sizes: "any" },
    ],
    apple: "/logo/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

/**
 * The reveal gate from the design: `html.js` is set before first paint, so
 * [data-reveal] tiles stay visible when JavaScript is off. suppressHydrationWarning
 * is for that one class only.
 */
const JS_GATE = 'document.documentElement.classList.add("js");';

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="hr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_GATE }} />
        <link rel="preload" href="/fonts/MonaSans-Variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
        <Script src="/assets/motion.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
