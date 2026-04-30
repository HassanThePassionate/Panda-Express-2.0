<<<<<<< HEAD:src/components/blog/BlogPostClient.tsx
"use client";

import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link2, Check, Facebook } from "lucide-react";

type BlogPostClientProps = {
  /** Full URL for sharing and copy */
  shareUrl: string;
  shareTitle: string;
};

export default function BlogPostClient({ shareUrl, shareTitle }: BlogPostClientProps) {
  const [copied, setCopied] = useState(false);

  const onCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
=======
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery } from "@tanstack/react-query";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getPostBySlug } from "@/lib/queries/getPostBySlug";
import { getPosts } from "@/lib/queries/getPosts";
import { Post } from "@/lib/types";
import { useSEO } from "@/hooks/useSEO";
import { PortableText } from "@portabletext/react";
import {
  Calendar,
  User,
  ArrowLeft,
  Clock,
  List,
  HelpCircle,
} from "lucide-react";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useEffect, useState, useRef, useMemo } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { getBreadcrumbSchema, getWebPageSchema, getArticleSchema } from "@/lib/seo/schemas";

interface TableOfContentsItem {
  id: string;
  text: string;
  level: number;
}

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [tableOfContents, setTableOfContents] = useState<TableOfContentsItem[]>(
    []
  );
  const [activeHeading, setActiveHeading] = useState<string>("");
  const headingRefs = useRef<Map<string, HTMLHeadingElement>>(new Map());

  const { data: post, isLoading } = useQuery<Post | null>({
    queryKey: ["post", slug],
    queryFn: () => (slug ? getPostBySlug(slug) : null),
    enabled: !!slug,
  });

  const { data: allPosts } = useQuery<Post[]>({
    queryKey: ["posts"],
    queryFn: getPosts,
  });

  const baseUrl =
    typeof window !== "undefined"
      ? window.location.origin
      : "https://pandaexpressnutritioncalcu.com";
  const blogBaseUrl = `${baseUrl}/blog`;
  const currentUrl = slug ? `${blogBaseUrl}/${slug}` : blogBaseUrl;

  // Compute SEO props - ensure they update when post data loads
  const seoProps = useMemo(() => {
    const title = post?.metaTitle || post?.title || "Blog Post";
    
    // Ensure description is never empty - use fallback if needed
    let description = post?.metaDescription || post?.shortDescription || "";
    if (!description || description.trim().length === 0) {
      description = `Learn about ${title} at Panda Express. Find nutrition information, calories, and more for your favorite menu items.`;
    }
    
    // Truncate description if too long (max 160 characters for optimal SEO)
    if (description.length > 160) {
      description = description.substring(0, 157) + "...";
    }
    
    const keywords = post?.categories?.map((c) => c.title).join(", ") || "";
    
    // Generate canonical URL - use from post if available, otherwise generate from slug
    // Always ensure canonical is set to prevent fallback to homepage
    let canonical: string;
    if (post?.canonicalUrl && post.canonicalUrl.trim().length > 0) {
      canonical = post.canonicalUrl;
    } else {
      canonical = currentUrl;
    }
    
    const ogImage = post?.ogImage || post?.mainImage?.asset?.url || undefined;

    const breadcrumbSchema = getBreadcrumbSchema([
      { name: "Home", url: `${baseUrl}/` },
      { name: "Blog", url: blogBaseUrl },
      { name: post?.title || "Article", url: canonical },
    ]);

    const webPageSchema = getWebPageSchema(title, description, canonical);

    const articleSchema =
      post && post._createdAt
        ? getArticleSchema(
            title,
            description,
            canonical,
            post.author || "Panda Express Nutrition Calculator",
            post._createdAt,
            undefined,
            ogImage,
          )
        : null;

    const schemas = [webPageSchema, breadcrumbSchema];
    if (articleSchema) {
      schemas.push(articleSchema);
    }

    return {
      title,
      description,
      keywords,
      canonical,
      ogImage,
      ogType: "article" as const,
      schema: schemas,
    };
  }, [
    post?.metaTitle,
    post?.title,
    post?.metaDescription,
    post?.shortDescription,
    post?.categories,
    post?.canonicalUrl,
    post?.slug,
    post?.ogImage,
    post?.mainImage?.asset?.url,
    post?.author,
    post?._createdAt,
    slug, // Add slug from URL params to ensure canonical updates
    currentUrl,
    blogBaseUrl,
    baseUrl,
  ]);

  // SEO hook - must be called unconditionally before any early returns
  const seoElement = useSEO(seoProps);

  // Helper function to generate consistent IDs (must match PortableText component logic)
  const generateHeadingId = (text: string): string => {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  // Extract headings and generate table of contents
  useEffect(() => {
    if (post?.body) {
      const headings: TableOfContentsItem[] = [];
      const refs = new Map<string, HTMLHeadingElement>();

      const extractTextFromChildren = (children: any[]): string => {
        if (!children || !Array.isArray(children)) return "";
        return children
          .map((child) => {
            if (typeof child === "string") return child;
            if (child?.text) return child.text;
            if (child?.children) return extractTextFromChildren(child.children);
            return "";
          })
          .join("");
      };

      const extractHeadings = (blocks: any[]): void => {
        if (!Array.isArray(blocks)) return;

        blocks.forEach((block) => {
          if (block._type === "block" && block.style) {
            const level = parseInt(block.style.replace("h", "")) || 0;
            if (level >= 1 && level <= 6) {
              const text = extractTextFromChildren(block.children || []);
              if (text.trim()) {
                const id = generateHeadingId(text);
                headings.push({ id, text: text.trim(), level });
              }
            }
          }
          if (block.children) {
            extractHeadings(block.children);
          }
          if (Array.isArray(block)) {
            extractHeadings(block);
          }
        });
      };

      extractHeadings(post.body);
      setTableOfContents(headings);

      // Set up intersection observer for active heading with improved logic
      const observer = new IntersectionObserver(
        (entries) => {
          // Find the heading closest to the top of the viewport
          let closestHeading: { id: string; distance: number } | null = null;

          headings.forEach((heading) => {
            const element = document.getElementById(heading.id);
            if (element) {
              const rect = element.getBoundingClientRect();
              const distanceFromTop = Math.abs(rect.top - 150); // 150px offset for sticky header

              // Heading is in viewport or just above it
              if (rect.top <= window.innerHeight && rect.bottom >= 0) {
                if (
                  !closestHeading ||
                  distanceFromTop < closestHeading.distance
                ) {
                  closestHeading = {
                    id: heading.id,
                    distance: distanceFromTop,
                  };
                }
              }
            }
          });

          if (closestHeading) {
            setActiveHeading(closestHeading.id);
          }
        },
        {
          rootMargin: "-150px 0px -60% 0px",
          threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
        }
      );

      // Also add scroll listener for better tracking
      const handleScroll = () => {
        let closestHeading: { id: string; distance: number } | null = null;

        headings.forEach((heading) => {
          const element = document.getElementById(heading.id);
          if (element) {
            const rect = element.getBoundingClientRect();
            const distanceFromTop = Math.abs(rect.top - 150);

            if (rect.top <= 200 && rect.top >= -100) {
              if (
                !closestHeading ||
                distanceFromTop < closestHeading.distance
              ) {
                closestHeading = { id: heading.id, distance: distanceFromTop };
              }
            }
          }
        });

        if (closestHeading) {
          setActiveHeading(closestHeading.id);
        }
      };

      // Observe headings after render with multiple attempts
      const observeHeadings = () => {
        const foundElements: string[] = [];
        headings.forEach((heading) => {
          const element = document.getElementById(heading.id);
          if (element && (element.tagName === 'H1' || element.tagName === 'H2' || element.tagName === 'H3' || element.tagName === 'H4' || element.tagName === 'H5' || element.tagName === 'H6')) {
            const headingElement = element as HTMLHeadingElement;
            refs.set(heading.id, headingElement);
            observer.observe(headingElement);
            foundElements.push(heading.id);
          }
        });
        headingRefs.current = refs;

        // If not all headings found, try again after a short delay
        if (foundElements.length < headings.length) {
          setTimeout(observeHeadings, 200);
        }
      };

      const timeoutId = setTimeout(observeHeadings, 300);
      window.addEventListener("scroll", handleScroll, { passive: true });

      return () => {
        clearTimeout(timeoutId);
        observer.disconnect();
        window.removeEventListener("scroll", handleScroll);
      };
    } else {
      setTableOfContents([]);
      setActiveHeading("");
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817:src/pages/BlogPost.tsx
    }
  }, [shareUrl]);

<<<<<<< HEAD:src/components/blog/BlogPostClient.tsx
  const encoded = encodeURIComponent(shareUrl);
  const titleEnc = encodeURIComponent(shareTitle);
  const twitterHref = `https://twitter.com/intent/tweet?url=${encoded}&text=${titleEnc}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encoded}`;

  return (
    <div className="container max-w-4xl pb-8">
      <div
        className="flex flex-col gap-3 rounded-xl border border-border bg-muted/30 p-4 sm:flex-row sm:items-center sm:justify-between"
        aria-label="Share this post"
      >
        <p className="text-sm font-medium text-foreground calculator-font">
          Share this guide
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="calculator-font"
            onClick={onCopy}
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden />
                Copied
              </>
            ) : (
              <>
                <Link2 className="h-4 w-4" aria-hidden />
                Copy link
              </>
            )}
          </Button>
          <Button variant="outline" size="sm" className="calculator-font" asChild>
            <a href={twitterHref} target="_blank" rel="noopener noreferrer">
              Share on X
            </a>
          </Button>
          <Button variant="outline" size="sm" className="calculator-font" asChild>
            <a href={facebookHref} target="_blank" rel="noopener noreferrer">
              <Facebook className="h-4 w-4" aria-hidden />
              Facebook
            </a>
          </Button>
        </div>
      </div>
=======
  // Helper to extract text from portable text children
  const extractText = (children: any): string => {
    if (typeof children === "string") return children;
    if (Array.isArray(children)) {
      return children
        .map((child) => {
          if (typeof child === "string") return child;
          if (child?.props?.text) return child.props.text;
          if (child?.props?.children) return extractText(child.props.children);
          return "";
        })
        .join("");
    }
    return "";
  };

  // Helper to extract text from PortableText block structure
  const extractTextFromBlock = (block: any): string => {
    if (typeof block === "string") return block;
    if (block === null || block === undefined) return "";
    if (block?.text) return block.text;
    
    // Handle array of blocks or children
    if (Array.isArray(block)) {
      return block
        .map((item: any) => extractTextFromBlock(item))
        .join("");
    }
    
    // Handle block with children
    if (block?.children && Array.isArray(block.children)) {
      return block.children
        .map((child: any) => {
          if (typeof child === "string") return child;
          if (child?.text) return child.text;
          if (child?.children) return extractTextFromBlock(child);
          // Try to get text from any nested structure
          if (typeof child === "object") {
            return extractTextFromBlock(child);
          }
          return "";
        })
        .join("");
    }
    
    // Try to find text in object properties
    if (typeof block === "object") {
      // Check common text properties
      if (block.value?.text) return block.value.text;
      if (block.content?.text) return block.content.text;
      // Try to stringify if it's a simple object
      try {
        const stringified = JSON.stringify(block);
        // If it's just an object wrapper, return empty
        if (stringified === "{}" || stringified === "[]") return "";
      } catch (e) {
        // Ignore JSON errors
      }
    }
    
    return "";
  };

  // Helper to render table cell content (handles both strings and PortableText blocks)
  const renderTableCell = (cell: any) => {
    if (cell === null || cell === undefined) return "";
    
    // If it's a string, return it directly
    if (typeof cell === "string") return cell;
    
    // If it's a number, convert to string
    if (typeof cell === "number") return String(cell);
    
    // If it's a boolean, convert to string
    if (typeof cell === "boolean") return String(cell);
    
    // If it's a PortableText block (has _type and children)
    if (cell._type && cell.children) {
      return <PortableText value={cell} components={portableTextComponents} />;
    }
    
    // If it's an array of blocks
    if (Array.isArray(cell)) {
      if (cell.length === 0) return "";
      // Check if it's an array of PortableText blocks
      if (cell[0]?._type) {
        return <PortableText value={cell} components={portableTextComponents} />;
      }
      // If it's an array of strings/numbers, join them
      return cell.map((item: any, idx: number) => {
        if (typeof item === "string" || typeof item === "number") {
          return <span key={idx}>{item}</span>;
        }
        return renderTableCell(item);
      });
    }
    
    // If it's an object, try to extract text or render as PortableText
    if (typeof cell === "object") {
      // Check if it has a text property
      if (cell.text) return cell.text;
      
      // Check if it has children (might be a block structure)
      if (cell.children) {
        const text = extractTextFromBlock(cell);
        if (text) return text;
        // Try rendering as PortableText
        if (cell._type) {
          return <PortableText value={cell} components={portableTextComponents} />;
        }
      }
      
      // Try to extract text from block structure
      const text = extractTextFromBlock(cell);
      if (text) return text;
    }
    
    // Fallback to string conversion
    return String(cell);
  };

  // Add IDs to headings in portable text (using same ID generation function)
  const portableTextComponents = {
    block: {
      h1: ({ children, ...props }: any) => {
        const text = extractText(children);
        const id = generateHeadingId(text);
        return (
          <h1
            id={id}
            className="text-4xl md:text-5xl font-bold mt-12 mb-6 pb-3 border-b border-border text-foreground calculator-font scroll-mt-24"
            {...props}
          >
            {children}
          </h1>
        );
      },
      h2: ({ children, ...props }: any) => {
        const text = extractText(children);
        const id = generateHeadingId(text);
        return (
          <h2
            id={id}
            className="text-3xl md:text-4xl font-bold mt-10 mb-4 pb-2 border-b border-border/50 text-foreground calculator-font scroll-mt-24"
            {...props}
          >
            {children}
          </h2>
        );
      },
      h3: ({ children, ...props }: any) => {
        const text = extractText(children);
        const id = generateHeadingId(text);
        return (
          <h3
            id={id}
            className="text-2xl md:text-3xl font-semibold mt-8 mb-3 text-foreground calculator-font scroll-mt-24"
            {...props}
          >
            {children}
          </h3>
        );
      },
      h4: ({ children, ...props }: any) => {
        const text = extractText(children);
        const id = generateHeadingId(text);
        return (
          <h4
            id={id}
            className="text-xl md:text-2xl font-semibold mt-6 mb-2 text-foreground calculator-font scroll-mt-24"
            {...props}
          >
            {children}
          </h4>
        );
      },
      normal: ({ children }: any) => (
        <p className="text-base md:text-lg text-foreground/90 mb-6 leading-[1.8] calculator-font">
          {children}
        </p>
      ),
      blockquote: ({ children }: any) => (
        <blockquote className="border-l-4 border-primary pl-6 pr-4 py-4 my-6 italic bg-primary/5 rounded-r-lg calculator-font">
          {children}
        </blockquote>
      ),
      ul: ({ children }: any) => (
        <ul className="list-disc list-outside ml-6 mb-6 space-y-2 calculator-font text-foreground/90">
          {children}
        </ul>
      ),
      ol: ({ children }: any) => (
        <ol className="list-decimal list-outside ml-6 mb-6 space-y-2 calculator-font text-foreground/90">
          {children}
        </ol>
      ),
      li: ({ children }: any) => (
        <li className="leading-relaxed">{children}</li>
      ),
    },
    marks: {
      strong: ({ children }: any) => (
        <strong className="font-bold text-foreground">{children}</strong>
      ),
      em: ({ children }: any) => <em className="italic">{children}</em>,
      link: ({ children, value }: any) => (
        <a
          href={value?.href}
          target={value?.blank ? "_blank" : undefined}
          rel={value?.blank ? "noopener noreferrer" : undefined}
          className="text-primary hover:text-primary/80 underline underline-offset-2 transition-colors font-medium"
        >
          {children}
        </a>
      ),
      code: ({ children }: any) => (
        <code className="bg-muted px-2 py-1 rounded text-sm font-mono text-foreground border border-border">
          {children}
        </code>
      ),
    },
    types: {
      image: ({ value }: any) => (
        <div className="my-10 group">
          <div className="relative rounded-xl overflow-hidden shadow-2xl border-2 border-border/50 hover:border-primary/30 transition-all duration-300">
            <img
              src={value?.asset?.url}
              alt={value?.alt || ""}
              className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            {value?.caption && (
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-sm calculator-font">
                  {value.caption}
                </p>
              </div>
            )}
          </div>
          {value?.alt && !value?.caption && (
            <p className="text-sm text-muted-foreground mt-3 text-center calculator-font italic">
              {value.alt}
            </p>
          )}
        </div>
      ),
      table: ({ value }: { value: any }) => {
        if (!value || !value.headers || !value.rows) {
          return null;
        }

        return (
          <div className="my-12 overflow-x-auto">
            <div className="rounded-xl border-2 border-border overflow-hidden shadow-lg bg-card">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    {value.headers.map((header: string, idx: number) => (
                      <TableHead
                        key={idx}
                        className="font-semibold text-foreground p-3 text-left"
                      >
                        {header}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {value.rows.map((row: any, idx: number) => (
                    <TableRow
                      key={idx}
                      className="hover:bg-muted/30 transition-colors"
                    >
                      {row.cells?.map((cell: string, cidx: number) => (
                        <TableCell key={cidx} className="text-foreground/90 p-3">
                          {renderTableCell(cell)}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        );
      },
    },
  };

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 container py-12">
          <Skeleton className="h-12 w-3/4 mb-4" />
          <Skeleton className="h-6 w-1/2 mb-8" />
          <Skeleton className="h-64 w-full" />
        </main>
        <Footer />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 container py-12 text-center">
          <h1 className="text-2xl font-bold mb-4 calculator-font">
            Post Not Found
          </h1>
          <Button onClick={() => navigate("/blog")} variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Blog
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  const relatedPosts =
    allPosts?.filter((p) => p._id !== post._id).slice(0, 3) || [];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {seoElement}
      <Navbar />

      <main className="flex-1">
        <div className="container py-4">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: post.title },
            ]}
          />
        </div>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-muted/30 py-12 md:py-16">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Button
                variant="ghost"
                onClick={() => navigate("/blog")}
                className="mb-6 calculator-font"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Blog
              </Button>

              <div className="flex flex-wrap gap-2 mb-4">
                {post.categories?.map((category) => (
                  <Badge key={category._id} variant="outline">
                    {category.title}
                  </Badge>
                ))}
              </div>

              <h1 className="text-3xl md:text-5xl font-extrabold text-foreground mb-4 calculator-font">
                {post.title}
              </h1>

              {post.shortDescription && (
                <p className="text-lg md:text-xl text-muted-foreground mb-6 calculator-font">
                  {post.shortDescription}
                </p>
              )}

              <div className="flex items-center gap-4 text-muted-foreground calculator-font">
                {post.author && (
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>{post.author}</span>
                  </div>
                )}
                {post._createdAt && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>
                      {format(new Date(post._createdAt), "MMMM d, yyyy")}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Main Content */}
        <section className="container py-8 md:py-12">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Table of Contents Sidebar */}
            {(post.table || tableOfContents.length > 0) && (
              <aside className="lg:col-span-1">
                <Card className="sticky top-24 p-4 border-primary/20 shadow-md">
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b">
                    <List className="h-5 w-5 text-primary" />
                    <h2 className="font-semibold calculator-font text-foreground">
                      Table of Contents
                    </h2>
                  </div>
                  <ScrollArea className="h-[calc(100vh-200px)]">
                    {/* Show Sanity table if available, otherwise show auto-generated */}
                    {post.table ? (
                      <div className="calculator-font">
                        <PortableText
                          value={post.table}
                          components={{
                            ...portableTextComponents,
                            block: {
                              ...portableTextComponents.block,
                              // Make headings in table clickable
                              h1: ({ children, ...props }: any) => {
                                const text = extractText(children);
                                const id = generateHeadingId(text);
                                return (
                                  <button
                                    onClick={() => scrollToHeading(id)}
                                    className={`block w-full text-left px-3 py-2 rounded-md text-sm calculator-font transition-all duration-200 ${
                                      activeHeading === id
                                        ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                                    }`}
                                  >
                                    {children}
                                  </button>
                                );
                              },
                              h2: ({ children, ...props }: any) => {
                                const text = extractText(children);
                                const id = generateHeadingId(text);
                                return (
                                  <button
                                    onClick={() => scrollToHeading(id)}
                                    className={`block w-full text-left px-3 py-2 rounded-md text-sm calculator-font transition-all duration-200 ml-4 ${
                                      activeHeading === id
                                        ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                                    }`}
                                  >
                                    {children}
                                  </button>
                                );
                              },
                              h3: ({ children, ...props }: any) => {
                                const text = extractText(children);
                                const id = generateHeadingId(text);
                                return (
                                  <button
                                    onClick={() => scrollToHeading(id)}
                                    className={`block w-full text-left px-3 py-2 rounded-md text-sm calculator-font transition-all duration-200 ml-8 ${
                                      activeHeading === id
                                        ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                                    }`}
                                  >
                                    {children}
                                  </button>
                                );
                              },
                              normal: ({ children }: any) => (
                                <p className="text-sm text-muted-foreground mb-2 calculator-font">
                                  {children}
                                </p>
                              ),
                            },
                          }}
                        />
                      </div>
                    ) : (
                      <nav className="space-y-1">
                        {tableOfContents.map((item) => (
                          <button
                            key={item.id}
                            onClick={() => scrollToHeading(item.id)}
                            className={`block w-full text-left px-3 py-2 rounded-md text-sm calculator-font transition-all duration-200 ${
                              activeHeading === item.id
                                ? "bg-primary text-primary-foreground font-semibold shadow-sm scale-[1.02]"
                                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                            }`}
                            style={{
                              paddingLeft: `${(item.level - 1) * 16 + 12}px`,
                              borderLeft:
                                activeHeading === item.id
                                  ? "3px solid hsl(var(--primary))"
                                  : "3px solid transparent",
                            }}
                          >
                            {item.text}
                          </button>
                        ))}
                      </nav>
                    )}
                  </ScrollArea>
                </Card>
              </aside>
            )}

            {/* Article Content */}
            <article
              className={` ${
                post.table || tableOfContents.length > 0
                  ? "lg:col-span-3"
                  : "lg:col-span-4"
              }`}
            >
              <div className="prose prose-lg max-w-none">
                {post.mainImage?.asset?.url && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mb-8"
                  >
                    <img
                      src={post.mainImage.asset.url}
                      alt={post.mainImage.alt || post.title}
                      className="w-full rounded-lg shadow-lg"
                    />
                  </motion.div>
                )}

                {post.body && (
                  <div
                    className="calculator-font prose prose-lg dark:prose-invert max-w-none
                  [&_p]:mb-6 [&_p]:text-lg [&_p]:leading-[1.8] [&_p]:text-foreground/90
                  [&_h1]:text-4xl [&_h1]:font-bold [&_h1]:mt-12 [&_h1]:mb-6 [&_h1]:text-foreground [&_h1]:border-b [&_h1]:border-border [&_h1]:pb-3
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
                    <PortableText
                      value={post.body}
                      components={portableTextComponents}
                    />
                  </div>
                )}

                {/* Table Section */}
                {post.table &&
                  (() => {
                    // First, try to render using PortableText (handles table type blocks)
                    if (Array.isArray(post.table) && post.table.length > 0) {
                      // Check if it contains table type blocks that should be handled by PortableText
                      const hasTableBlocks = post.table.some(
                        (item: any) => item?._type === 'table'
                      );
                      
                      if (hasTableBlocks) {
                        return (
                          <div className="my-12">
                            <PortableText
                              value={post.table}
                              components={portableTextComponents}
                            />
                          </div>
                        );
                      }
                    }

                    // Fallback: Handle different table formats manually
                    let headers: any[] = [];
                    let rows: any[] = [];

                    // Case 1: Table is an array of PortableText blocks
                    if (Array.isArray(post.table) && post.table.length > 0) {
                      // Check if first item is a table type block
                      const firstItem = post.table[0];
                      
                      // If it's a custom table type block with _type === 'table'
                      if (firstItem?._type === 'table' && firstItem?.value) {
                        const tableData = firstItem.value;
                        headers = Array.isArray(tableData.headers) ? tableData.headers : [];
                        rows = Array.isArray(tableData.rows) ? tableData.rows : [];
                      }
                      // If the array contains a single object with headers/rows
                      else if (post.table.length === 1 && typeof post.table[0] === 'object' && !post.table[0]._type) {
                        const tableObj = post.table[0];
                        if ("headers" in tableObj && "rows" in tableObj) {
                          headers = Array.isArray(tableObj.headers) ? tableObj.headers : [];
                          rows = Array.isArray(tableObj.rows) ? tableObj.rows : [];
                        }
                      }
                      // If array of arrays (first row is headers)
                      else if (Array.isArray(post.table[0])) {
                        headers = post.table[0].map((h: any) => {
                          const text = extractTextFromBlock(h);
                          return text || h;
                        });
                        rows = post.table.slice(1).map((row: any) => {
                          if (Array.isArray(row)) {
                            return row.map((cell: any) => {
                              const text = extractTextFromBlock(cell);
                              return text || cell;
                            });
                          }
                          return row;
                        });
                      }
                    }
                    // Case 2: Table is a single object with headers and rows
                    else if (
                      post.table &&
                      typeof post.table === "object" &&
                      !Array.isArray(post.table)
                    ) {
                      const tableObj = post.table as { headers?: any[]; rows?: any[] };
                      if ("headers" in tableObj && "rows" in tableObj) {
                        headers = Array.isArray(tableObj.headers)
                          ? tableObj.headers
                          : [];
                        rows = Array.isArray(tableObj.rows)
                          ? tableObj.rows
                          : [];
                      }
                    }

                    // If no valid data, don't render
                    if (headers.length === 0 && rows.length === 0) {
                      return null;
                    }

                    return (
                      <div className="my-12 overflow-x-auto">
                        <div className="rounded-xl border-2 border-border overflow-hidden shadow-lg bg-card">
                          <Table>
                            {headers.length > 0 && (
                              <TableHeader>
                                <TableRow className="bg-muted/50">
                                  {headers.map((header: any, idx: number) => (
                                    <TableHead
                                      key={idx}
                                      className="font-semibold text-foreground p-3 text-left"
                                    >
                                      {renderTableCell(header)}
                                    </TableHead>
                                  ))}
                                </TableRow>
                              </TableHeader>
                            )}
                            <TableBody>
                              {rows.map((row: any, rowIdx: number) => (
                                <TableRow
                                  key={rowIdx}
                                  className="hover:bg-muted/30 transition-colors"
                                >
                                  {row.cells && Array.isArray(row.cells)
                                    ? // Row has cells property (preferred structure)
                                      row.cells.map((cell: any, cellIdx: number) => (
                                        <TableCell
                                          key={cellIdx}
                                          className="text-foreground/90 p-3"
                                        >
                                          {renderTableCell(cell)}
                                        </TableCell>
                                      ))
                                    : Array.isArray(row)
                                    ? // Row is an array
                                      row.map((cell: any, cellIdx: number) => (
                                        <TableCell
                                          key={cellIdx}
                                          className="text-foreground/90 p-3"
                                        >
                                          {renderTableCell(cell)}
                                        </TableCell>
                                      ))
                                    : // Row is an object
                                      headers.map(
                                        (header: any, cellIdx: number) => (
                                          <TableCell
                                            key={cellIdx}
                                            className="text-foreground/90 p-3"
                                          >
                                            {renderTableCell(row[header])}
                                          </TableCell>
                                        )
                                      )}
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>
                      </div>
                    );
                  })()}
              </div>
              {post.faqs && post.faqs.length > 0 && (
                <Card className="mt-12 border-2 bg-gradient-to-br from-card to-card/50 shadow-lg">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-2xl flex items-center gap-3 calculator-font">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <HelpCircle className="h-5 w-5 text-primary" />
                      </div>
                      Frequently Asked Questions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Accordion
                      type="single"
                      collapsible
                      className="w-full space-y-3"
                    >
                      {post.faqs.map((faq, index) => (
                        <AccordionItem
                          key={index}
                          value={`faq-${index}`}
                          className="border border-border/50 rounded-xl bg-card/50 data-[state=open]:bg-card data-[state=open]:shadow-md transition-all duration-200 overflow-hidden "
                        >
                          <AccordionTrigger className="text-left my-0! font-semibold text-lg py-5 px-5 hover:no-underline hover:text-primary transition-colors duration-200 calculator-font">
                            {faq.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-foreground/80 leading-relaxed px-5 pb-5 pt-2 calculator-font text-base">
                            {faq.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              )}
            </article>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <section className="mt-16 pt-8 border-t">
              <h2 className="text-2xl font-bold mb-6 calculator-font">
                Related Posts
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedPosts.map((relatedPost) => (
                  <Link
                    key={relatedPost._id}
                    to={`/blog/${relatedPost.slug.current}`}
                    className="block group"
                  >
                    <Card className="h-full hover:shadow-xl transition-all duration-300 overflow-hidden border-border/60 hover:border-primary/50 cursor-pointer transform hover:-translate-y-1">
                      {relatedPost.mainImage?.asset?.url && (
                        <div className="h-48 w-full overflow-hidden relative">
                          <img
                            src={relatedPost.mainImage.asset.url}
                            alt={relatedPost.mainImage.alt || relatedPost.title}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                      )}
                      <div className="p-5">
                        {relatedPost.categories &&
                          relatedPost.categories.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-3">
                              {relatedPost.categories
                                .slice(0, 2)
                                .map((category) => (
                                  <Badge
                                    key={category._id}
                                    variant="outline"
                                    className="text-xs"
                                  >
                                    {category.title}
                                  </Badge>
                                ))}
                            </div>
                          )}
                        <h3 className="font-semibold mb-2 calculator-font line-clamp-2 group-hover:text-primary transition-colors">
                          {relatedPost.title}
                        </h3>
                        {relatedPost.shortDescription && (
                          <p className="text-sm text-muted-foreground calculator-font line-clamp-3 mb-3">
                            {relatedPost.shortDescription}
                          </p>
                        )}
                        {relatedPost._createdAt && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground calculator-font">
                            <Calendar className="h-3 w-3" />
                            <span>
                              {format(
                                new Date(relatedPost._createdAt),
                                "MMM d, yyyy"
                              )}
                            </span>
                          </div>
                        )}
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </section>
      </main>

      <Footer />
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817:src/pages/BlogPost.tsx
    </div>
  );
};

export default BlogPost;
