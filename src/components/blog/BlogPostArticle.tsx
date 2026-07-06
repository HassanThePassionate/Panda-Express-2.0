"use client";

import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";
import { PortableText } from "@portabletext/react";
import { Calendar, User, ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LastUpdated } from "@/components/layout/LastUpdated";
import { StickyTableOfContents } from "@/components/layout/StickyTableOfContents";
import { CalculatorCTA } from "@/components/layout/CalculatorCTA";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Post } from "@/lib/types";
import {
  getPostExcerpt,
  getPostPublishedIso,
} from "@/lib/blog/blogPostHelpers";
import { blogPortableTextComponents } from "@/components/blog/blogPortableText";

type Props = {
  post: Post;
  relatedPosts: Post[];
};

export function BlogPostArticle({ post, relatedPosts }: Props) {
  const publishedIso = getPostPublishedIso(post);
  const updatedIso = post._updatedAt || publishedIso;
  const excerpt = getPostExcerpt(post);
  const displayDate = format(new Date(publishedIso), "MMMM d, yyyy");

  return (
    <>
      <div className="container py-4 px-4">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: post.title },
          ]}
        />
      </div>

      <div className="container pb-6 px-4">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline calculator-font focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to Blog
        </Link>
      </div>

      <article className="container max-w-5xl pb-16 px-4">
        <header className="mb-10 border-b border-border pb-8 max-w-4xl">
          <div className="flex flex-wrap gap-2 mb-4">
            {post.categories?.map((category) => (
              <Badge key={category._id} variant="outline">
                {category.title}
              </Badge>
            ))}
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-foreground calculator-font mb-4 leading-tight">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 mb-4">
            <time
              className="text-sm text-muted-foreground calculator-font"
              dateTime={publishedIso}
            >
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 shrink-0" aria-hidden />
                Published {displayDate}
              </span>
            </time>
            <LastUpdated date={updatedIso.split("T")[0]} />
          </div>
          <p className="excerpt text-lg md:text-xl text-muted-foreground calculator-font leading-relaxed">
            {excerpt}
          </p>
        </header>

        <div className="grid xl:grid-cols-[1fr_220px] gap-8 xl:gap-12">
          <div
            id="blog-article-content"
            className="content calculator-font prose prose-lg dark:prose-invert max-w-none article-content min-w-0
          [&_p]:mb-6 [&_p]:text-lg [&_p]:leading-[1.85] [&_p]:text-foreground/90
          [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:text-foreground [&_h2]:border-b [&_h2]:border-border/50 [&_h2]:pb-2
          [&_h3]:text-2xl [&_h3]:font-semibold [&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-foreground
          [&_h4]:text-xl [&_h4]:font-semibold [&_h4]:mt-6 [&_h4]:mb-2 [&_h4]:text-foreground
          [&_ul]:list-disc [&_ul]:ml-6 [&_ul]:mb-6 [&_ul]:space-y-2
          [&_ol]:list-decimal [&_ol]:ml-6 [&_ol]:mb-6 [&_ol]:space-y-2
          [&_li]:mb-2 [&_li]:leading-relaxed
          [&_a]:text-primary [&_a]:underline [&_a]:hover:text-primary/80 [&_a]:transition-colors [&_a]:font-medium
          [&_strong]:font-bold [&_strong]:text-foreground
          [&_em]:italic
          [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:pl-6 [&_blockquote]:pr-4 [&_blockquote]:py-4 [&_blockquote]:italic [&_blockquote]:my-6 [&_blockquote]:bg-primary/5 [&_blockquote]:rounded-r-lg
          [&_code]:bg-muted [&_code]:px-2 [&_code]:py-1 [&_code]:rounded [&_code]:text-sm [&_code]:font-mono [&_code]:text-foreground [&_code]:border [&_code]:border-border
          [&_pre]:bg-muted [&_pre]:p-6 [&_pre]:rounded-xl [&_pre]:overflow-x-auto [&_pre]:my-6 [&_pre]:border [&_pre]:border-border
          [&_img]:rounded-xl [&_img]:shadow-lg [&_img]:my-8
          [&_hr]:my-8 [&_hr]:border-border"
          >
            {post.mainImage?.asset?.url &&
              typeof post.mainImage.asset.url === "string" && (
                <div className="mb-10 not-prose">
                  <Image
                    src={post.mainImage.asset.url}
                    alt={post.mainImage.alt || post.title}
                    width={1200}
                    height={675}
                    className="w-full rounded-lg shadow-lg"
                    priority
                    sizes="(max-width: 768px) 100vw, 896px"
                  />
                </div>
              )}

            {post.body && post.body.length > 0 && (
              <PortableText value={post.body} components={blogPortableTextComponents} />
            )}

            {post.embeddedVideo?.trim() && (
              <div className="my-10 not-prose aspect-video w-full rounded-xl overflow-hidden border border-border shadow-lg">
                <iframe
                  src={post.embeddedVideo.trim()}
                  title={`Video: ${post.title}`}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}

            {post.table && Array.isArray(post.table) && post.table.length > 0 && (
              <div className="mt-12">
                <PortableText value={post.table} components={blogPortableTextComponents} />
              </div>
            )}

            {post.faqs && post.faqs.length > 0 && (
              <div className="mt-12 space-y-3 not-prose">
                <h2 className="text-2xl font-bold text-foreground calculator-font mb-4">
                  Frequently Asked Questions
                </h2>
                {post.faqs.map((faq, index) => (
                  <details
                    key={`${faq.question}-${index}`}
                    className="group rounded-xl border border-border/60 bg-card/50 px-4 py-1 open:bg-card open:shadow-md"
                  >
                    <summary className="cursor-pointer list-none py-4 font-semibold text-foreground calculator-font [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded">
                      <span className="inline-flex w-full items-center justify-between gap-2">
                        {faq.question}
                        <span className="text-muted-foreground text-sm group-open:rotate-180 transition-transform" aria-hidden>
                          ▾
                        </span>
                      </span>
                    </summary>
                    <div className="border-t border-border/40 pb-4 pt-2 text-foreground/85 calculator-font leading-relaxed">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            )}

            <div className="mt-10 not-prose">
              <CalculatorCTA />
            </div>
          </div>

          <aside className="hidden xl:block sticky top-24 self-start">
            <StickyTableOfContents contentId="blog-article-content" />
          </aside>
        </div>

        <footer className="mt-14 border-t border-border pt-10 space-y-10 max-w-4xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2 text-muted-foreground calculator-font">
              {post.author && (
                <span className="inline-flex items-center gap-2 text-foreground">
                  <User className="h-4 w-4 shrink-0" aria-hidden />
                  <span className="font-medium">{post.author}</span>
                </span>
              )}
            </div>
            {post.categories && post.categories.length > 0 && (
              <div className="flex flex-wrap gap-2">
                <span className="text-sm font-medium text-muted-foreground calculator-font w-full sm:w-auto sm:mr-2">
                  Tags
                </span>
                {post.categories.map((category) => (
                  <Badge key={category._id} variant="secondary">
                    {category.title}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {relatedPosts.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-foreground calculator-font mb-4">
                Related articles
              </h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 not-prose">
                {relatedPosts.map((related) => (
                  <Link
                    key={related._id}
                    href={`/blog/${related.slug.current}`}
                    className="block group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl"
                  >
                    <Card className="h-full overflow-hidden border-border/60 transition-all hover:border-primary/40 hover:shadow-lg">
                      {related.mainImage?.asset?.url &&
                        typeof related.mainImage.asset.url === "string" && (
                          <div className="relative h-40 w-full overflow-hidden">
                            <Image
                              src={related.mainImage.asset.url}
                              alt={related.mainImage.alt || related.title}
                              width={640}
                              height={360}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform group-hover:scale-105"
                            />
                          </div>
                        )}
                      <CardContent className="p-4">
                        <h3 className="font-semibold calculator-font line-clamp-2 group-hover:text-primary">
                          {related.title}
                        </h3>
                        {related._createdAt && (
                          <p className="mt-2 text-xs text-muted-foreground calculator-font">
                            {format(new Date(related._createdAt), "MMM d, yyyy")}
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </footer>
      </article>
    </>
  );
}
