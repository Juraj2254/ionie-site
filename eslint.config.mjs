import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Plain <img> with explicit width and height (pre-sized WebP and SVG files, no optimizer),
    // and plain <a>, so every navigation is a full page load.
    rules: {
      "@next/next/no-img-element": "off",
      "@next/next/no-html-link-for-pages": "off",
    },
  },
  {
    // Construct Design components keep their hand-tuned physics: refs synced in render for requestAnimationFrame loops.
    // kit/ holds the shared ones. The others are copies adapted for one page.
    files: ["src/components/kit/**/*.tsx", "src/components/**/{TabsGlide,NotchSlider,WorkRows}.tsx"],
    rules: {
      "react-hooks/refs": "off",
      "react-hooks/purity": "off",
      "react-hooks/exhaustive-deps": "off",
      "react-hooks/set-state-in-effect": "off",
      "@typescript-eslint/no-unused-vars": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // build output of the Cloudflare and Vercel builds, and agents' screenshots
    ".open-next/**",
    ".vercel/**",
    "shots/**",
  ]),
]);

export default eslintConfig;
