import { StickyTableOfContents } from "@/components/layout/StickyTableOfContents";
import { cn } from "@/lib/utils";

type ArticleContentLayoutProps = {
  contentId: string;
  children: React.ReactNode;
  sidebar?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
};

/**
 * Two column layout: main article content + sticky TOC on wide screens.
 */
export function ArticleContentLayout({
  contentId,
  children,
  sidebar,
  footer,
  className,
}: ArticleContentLayoutProps) {
  return (
    <div className={cn("grid xl:grid-cols-[1fr_220px] gap-8 xl:gap-12", className)}>
      <div className="min-w-0">
        <div id={contentId} className="article-content min-w-0">
          {children}
        </div>
        {footer}
      </div>
      <aside className="hidden xl:flex flex-col gap-6 sticky top-24 self-start max-h-[calc(100vh-7rem)] overflow-y-auto custom-scrollbar pr-1">
        <StickyTableOfContents contentId={contentId} />
        {sidebar}
      </aside>
    </div>
  );
}
