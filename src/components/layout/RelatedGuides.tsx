import Link from "next/link";
import { BookOpen } from "lucide-react";
import { RELATED_GUIDES } from "@/lib/site-config";

type RelatedGuidesProps = {
  currentPath?: string;
  limit?: number;
};

export function RelatedGuides({ currentPath, limit = 4 }: RelatedGuidesProps) {
  const guides = RELATED_GUIDES.filter((g) => g.href !== currentPath).slice(
    0,
    limit,
  );

  if (guides.length === 0) return null;

  return (
    <div className="rounded-2xl border border-border/60 bg-card p-5 md:p-6 not-prose" data-no-toc="true">
      <div className="flex items-center gap-2 mb-4">
        <BookOpen className="h-5 w-5 text-primary shrink-0" aria-hidden />
        <h2 className="text-lg font-bold text-foreground calculator-font">
          Related guides
        </h2>
      </div>
      <ul className="space-y-2">
        {guides.map((guide) => (
          <li key={guide.href}>
            <Link
              href={guide.href}
              className="text-sm font-medium text-muted-foreground hover:text-primary calculator-font transition-colors leading-snug block py-1"
            >
              {guide.label}
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/guides"
        className="inline-block mt-4 text-sm font-semibold text-primary hover:underline calculator-font"
      >
        Browse all guides
      </Link>
    </div>
  );
}
