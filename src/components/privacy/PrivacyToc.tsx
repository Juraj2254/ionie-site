"use client";

import { useEffect, useState } from "react";

import "./PrivacyToc.css";

export type TocItem = {
  readonly id: string;
  readonly label: string;
};

export function PrivacyToc({ items }: { items: readonly TocItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!elements.length) return;

    let raf = 0;
    const sync = () => {
      raf = 0;
      const offset = 132;
      let current = elements[0].id;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= offset) {
          current = el.id;
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        current = elements[elements.length - 1].id;
      }
      setActiveId(current);
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(sync);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    sync();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  return (
    <nav className="ptoc-nav" aria-label="Notice contents">
      <p className="ptoc-title">Contents</p>
      <ol className="ptoc-list" role="list">
        {items.map((item) => {
          const isCurrent = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="ptoc-link"
                aria-current={isCurrent ? "location" : undefined}
                data-active={isCurrent ? "true" : "false"}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
