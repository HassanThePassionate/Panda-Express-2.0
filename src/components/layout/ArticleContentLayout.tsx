import { StickyTableOfContents } from "@/components/layout/StickyTableOfContents";
import { cn } from "@/lib/utils";

type ArticleContentLayoutProps = {
  contentId: string;
  children: React.ReactNode;
  sidebar?: React.ReactNode;
  className?: string;
};

/**
 * Two column layout: main article content + sticky TOC on wide screens.
 */
export function ArticleContentLayout({
  contentId,
  children,
  sidebar,
  className,
}: ArticleContentLayoutProps) {
  return (
    <div className={cn("grid xl:grid-cols-[1fr_220px] gap-8 xl:gap-12", className)}>
      <div id={contentId} className="article-content min-w-0">
        {children}
      </div>
      <aside className="hidden xl:flex flex-col gap-6">
        <StickyTableOfContents contentId={contentId} />
        {sidebar}
      </aside>
    </div>
  );
}
