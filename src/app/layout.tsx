import type { Metadata, Viewport } from "next";
import { DesignScripts } from "@/components/design-scripts";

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

const JS_GATE = 'document.documentElement.classList.add("js");';

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="hr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_GATE }}></script>
        <link rel="preload" href="/fonts/MonaSans-Variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
        <DesignScripts src={["/assets/motion.js", "/assets/v2.js"]} />
      </body>
    </html>
  );
}
