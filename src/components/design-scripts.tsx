"use client";

import { useEffect } from "react";

/**
 * Load the C2 vanilla scripts only after hydration, so they don't mutate
 * the SSR DOM before React attaches (which would cause a hydration mismatch).
 */
export function DesignScripts({ src }: { src: string | readonly string[] }) {
  const hrefs = (Array.isArray(src) ? src : [src]).join("|");
  useEffect(() => {
    for (const href of hrefs.split("|")) {
      if (document.querySelector(`script[data-design-src="${href}"]`)) continue;
      const el = document.createElement("script");
      el.src = href;
      el.async = false;
      el.dataset.designSrc = href;
      document.body.appendChild(el);
    }
  }, [hrefs]);
  return null;
}
