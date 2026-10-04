"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type TocItem = {
  id: string;
  label: string;
  level: 2 | 3;
};

type StickyTableOfContentsProps = {
  contentId: string;
  className?: string;
  minHeadings?: number;
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function StickyTableOfContents({
  contentId,
  className,
  minHeadings = 3,
}: StickyTableOfContentsProps) {
  const [items, setItems] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const container = document.getElementById(contentId);
    if (!container) return;

    const headings = container.querySelectorAll("h2, h3");
    const toc: TocItem[] = [];
    const usedIds = new Set<string>();

    headings.forEach((heading) => {
      // Exclude headings that belong to cards, CTAs, footers, or non-article blocks
      if (heading.closest(".not-prose, .no-toc, [data-no-toc], footer, nav, aside")) {
        return;
      }

      const level = heading.tagName === "H2" ? 2 : 3;
      const label = heading.textContent?.trim() ?? "";
      if (!label) return;

      let id = heading.id || slugify(label);
      let suffix = 2;
      while (usedIds.has(id)) {
        id = `${slugify(label)}-${suffix}`;
        suffix += 1;
      }
      usedIds.add(id);
      heading.id = id;
      toc.push({ id, label, level });
    });

    setItems(toc);
  }, [contentId]);

  useEffect(() => {
    if (items.length < minHeadings) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-80px 0px -70% 0px", threshold: 0 },
    );

    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items, minHeadings]);

  if (items.length < minHeadings) return null;

  return (
    <nav
      aria-label="Table of contents"
      className={cn(
        "w-full",
        className,
      )}
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground calculator-font mb-3">
        On this page
      </p>
      <ul className="space-y-1 border-l-2 border-border pl-3">
        {items.map(({ id, label, level }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={cn(
                "block py-1.5 text-sm calculator-font transition-colors leading-snug",
                level === 3 && "pl-3 text-xs",
                activeId === id
                  ? "text-primary font-semibold border-l-2 border-primary -ml-[calc(0.75rem+2px)] pl-[calc(0.75rem+2px)]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
