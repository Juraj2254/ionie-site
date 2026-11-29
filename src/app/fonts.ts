import localFont from "next/font/local";

/**
 * Mona Sans (brand book 05-book/fonts), self-hosted. Variable font with wght 200-900
 * and wdth 75-125; converted from the brand TTF to WOFF2 (same glyphs, smaller file).
 * Exposed as --font-mona-sans, which src/styles/tokens.css puts first in --font.
 */
export const monaSans = localFont({
  src: "../fonts/MonaSans-Variable.woff2",
  variable: "--font-mona-sans",
  weight: "200 900",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});
