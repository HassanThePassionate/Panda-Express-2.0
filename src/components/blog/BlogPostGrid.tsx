import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { Calendar, ArrowRight } from "lucide-react";
import type { Post } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  estimateReadingMinutes,
  postSnippet,
} from "@/lib/blog/blogListingUtils";

type Props = {
  posts: Post[];
  hideHeader?: boolean;
};

export function BlogPostGrid({ posts, hideHeader = false }: Props) {
  return (
    <>
      {!hideHeader && (
        <>
          <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4 calculator-font text-center max-w-4xl mx-auto">
            Panda Express Nutrition Guides & Blog
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground calculator-font text-center max-w-3xl mx-auto mb-10 md:mb-12">
            Discover nutrition insights, healthy eating tips, and menu guides
          </p>
        </>
      )}

      {posts.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => {
            const snippet = postSnippet(post);
            const readMin = estimateReadingMinutes(post);
            const dateStr = post._createdAt
              ? format(new Date(post._createdAt), "MMM d, yyyy")
              : null;

            return (
              <Link
                key={post._id}
                href={`/blog/${post.slug.current}`}
                className="block h-full group"
              >
                <Card className="h-full flex flex-col hover:shadow-xl transition-all duration-300 border-border/60 hover:border-primary/50 cursor-pointer hover:-translate-y-1">
                  {post.mainImage?.asset?.url &&
                    typeof post.mainImage.asset.url === "string" && (
                      <div className="relative h-48 w-full overflow-hidden rounded-t-lg">
                        <Image
                          src={post.mainImage.asset.url}
                          alt={post.mainImage.alt || post.title}
                          width={800}
                          height={450}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        {post.isFeatured && (
                          <Badge className="absolute top-2 right-2 bg-primary z-10">
                            Featured
                          </Badge>
                        )}
                      </div>
                    )}
                  <CardHeader>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {post.categories?.map((category) => (
                        <Badge
                          key={category._id}
                          variant="outline"
                          className="text-xs"
                        >
                          {category.title}
                        </Badge>
                      ))}
                    </div>
                    <CardTitle className="calculator-font line-clamp-2 group-hover:text-primary transition-colors">
                      {post.title}
                    </CardTitle>
                    {snippet ? (
                      <CardDescription className="calculator-font line-clamp-3 text-muted-foreground">
                        {snippet}
                      </CardDescription>
                    ) : null}
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col justify-end mt-auto">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground calculator-font">
                      {dateStr && (
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-4 w-4 shrink-0" aria-hidden />
                          <time dateTime={post._createdAt}>{dateStr}</time>
                        </span>
                      )}
                      <span className="text-muted-foreground/80">·</span>
                      <span>{readMin} min read</span>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-2 text-primary group-hover:gap-3 transition-all calculator-font font-medium">
                      Read more
                      <ArrowRight
                        className="h-4 w-4 group-hover:translate-x-1 transition-transform"
                        aria-hidden
                      />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12 rounded-xl border border-dashed border-border bg-muted/20">
          <p className="text-muted-foreground calculator-font text-lg">
            No posts match your filters. Try another category or search term.
          </p>
        </div>
      )}
    </>
  );
}
