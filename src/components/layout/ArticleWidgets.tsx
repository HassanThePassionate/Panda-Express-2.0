import Link from "next/link";
import { format } from "date-fns";
import { getPosts } from "@/lib/queries/getPosts";
import { ArrowRight, TrendingUp, Clock } from "lucide-react";

type ArticleWidgetsProps = {
  variant?: "sidebar" | "footer";
  className?: string;
};

/**
 * Server component: Popular and Latest blog article widgets.
 */
export async function ArticleWidgets({
  variant = "sidebar",
  className,
}: ArticleWidgetsProps) {
  let posts: Awaited<ReturnType<typeof getPosts>> = [];
  try {
    posts = await getPosts();
  } catch {
    posts = [];
  }

  if (posts.length === 0) return null;

  const featured = posts.filter((p) => p.isFeatured).slice(0, 5);
  const popular = featured.length >= 3 ? featured : posts.slice(0, 5);
  const latest = [...posts]
    .sort(
      (a, b) =>
        new Date(b._createdAt ?? 0).getTime() -
        new Date(a._createdAt ?? 0).getTime(),
    )
    .slice(0, 5);

  const isCompact = variant === "sidebar";

  return (
    <div className={className}>
      <WidgetSection
        title="Popular articles"
        icon={<TrendingUp className="h-4 w-4 text-primary" aria-hidden />}
        posts={popular}
        compact={isCompact}
      />
      <WidgetSection
        title="Latest articles"
        icon={<Clock className="h-4 w-4 text-primary" aria-hidden />}
        posts={latest}
        compact={isCompact}
        className="mt-8"
      />
    </div>
  );
}

function WidgetSection({
  title,
  icon,
  posts,
  compact,
  className,
}: {
  title: string;
  icon: React.ReactNode;
  posts: Awaited<ReturnType<typeof getPosts>>;
  compact: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="flex items-center gap-2 mb-3">
        {icon}
        <h3 className="text-sm font-bold text-foreground calculator-font">{title}</h3>
      </div>
      <ul className="space-y-2">
        {posts.map((post) => {
          const slug = post.slug?.current;
          if (!slug) return null;
          const dateStr = post._createdAt
            ? format(new Date(post._createdAt), "MMM d, yyyy")
            : null;

          return (
            <li key={post._id}>
              <Link
                href={`/blog/${slug}`}
                className="group flex items-start gap-2 text-sm calculator-font text-muted-foreground hover:text-primary transition-colors leading-snug"
              >
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-hidden
                />
                <span>
                  <span className="font-medium text-foreground group-hover:text-primary line-clamp-2">
                    {post.title}
                  </span>
                  {!compact && dateStr && (
                    <span className="block text-xs text-muted-foreground mt-0.5">
                      {dateStr}
                    </span>
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <Link
        href="/blog"
        className="inline-block mt-3 text-xs font-semibold text-primary hover:underline calculator-font"
      >
        View all articles
      </Link>
    </div>
  );
}
