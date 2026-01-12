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
import { Calendar, User, ArrowLeft, Clock, List } from "lucide-react";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useEffect, useState, useRef } from "react";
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

interface TableOfContentsItem {
  id: string;
  text: string;
  level: number;
}

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [tableOfContents, setTableOfContents] = useState<TableOfContentsItem[]>([]);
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

  // SEO hook - must be called unconditionally before any early returns
  const seoElement = useSEO({
    title: post?.metaTitle || post?.title || "Blog Post",
    description: post?.metaDescription || post?.shortDescription || "",
    keywords: post?.categories?.map((c) => c.title).join(", ") || "",
  });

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
                if (!closestHeading || distanceFromTop < closestHeading.distance) {
                  closestHeading = { id: heading.id, distance: distanceFromTop };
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
          threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]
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
              if (!closestHeading || distanceFromTop < closestHeading.distance) {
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
          if (element) {
            refs.set(heading.id, element);
            observer.observe(element);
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
    }
  }, [post?.body]);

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

  // Add IDs to headings in portable text (using same ID generation function)
  const portableTextComponents = {
    block: {
      h1: ({ children, ...props }: any) => {
        const text = extractText(children);
        const id = generateHeadingId(text);
        return (
          <h1 id={id} className="text-3xl md:text-4xl font-bold mt-8 mb-4 calculator-font scroll-mt-24" {...props}>
            {children}
          </h1>
        );
      },
      h2: ({ children, ...props }: any) => {
        const text = extractText(children);
        const id = generateHeadingId(text);
        return (
          <h2 id={id} className="text-2xl md:text-3xl font-bold mt-6 mb-3 calculator-font scroll-mt-24" {...props}>
            {children}
          </h2>
        );
      },
      h3: ({ children, ...props }: any) => {
        const text = extractText(children);
        const id = generateHeadingId(text);
        return (
          <h3 id={id} className="text-xl md:text-2xl font-semibold mt-4 mb-2 calculator-font scroll-mt-24" {...props}>
            {children}
          </h3>
        );
      },
      h4: ({ children, ...props }: any) => {
        const text = extractText(children);
        const id = generateHeadingId(text);
        return (
          <h4 id={id} className="text-lg md:text-xl font-semibold mt-4 mb-2 calculator-font scroll-mt-24" {...props}>
            {children}
          </h4>
        );
      },
      normal: ({ children }: any) => (
        <p className="text-base md:text-lg text-muted-foreground mb-4 leading-relaxed calculator-font">
          {children}
        </p>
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
          className="text-primary hover:underline"
        >
          {children}
        </a>
      ),
    },
    types: {
      image: ({ value }: any) => (
        <div className="my-6">
          <img
            src={value?.asset?.url}
            alt={value?.alt || ""}
            className="w-full rounded-lg"
          />
          {value?.caption && (
            <p className="text-sm text-muted-foreground mt-2 text-center calculator-font">
              {value.caption}
            </p>
          )}
        </div>
      ),
      table: ({ value }: any) => {
        if (!value || (!value.headers && !value.rows)) {
          return null;
        }

        const headers = value.headers || [];
        const rows = value.rows || [];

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
                      {headers.map((header: string, idx: number) => (
                        <TableHead
                          key={idx}
                          className="font-semibold text-foreground p-3 text-left"
                        >
                          {String(header ?? "")}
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
                      {Array.isArray(row)
                        ? row.map((cell: string, cellIdx: number) => (
                            <TableCell
                              key={cellIdx}
                              className="text-foreground/90 p-3"
                            >
                              {String(cell ?? "")}
                            </TableCell>
                          ))
                        : headers.map((header: string, cellIdx: number) => (
                            <TableCell
                              key={cellIdx}
                              className="text-foreground/90 p-3"
                            >
                              {String(row[header] ?? "")}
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
          <h1 className="text-2xl font-bold mb-4 calculator-font">Post Not Found</h1>
          <Button onClick={() => navigate("/blog")} variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Blog
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  const relatedPosts = allPosts
    ?.filter((p) => p._id !== post._id)
    .slice(0, 3) || [];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {seoElement}
      <Navbar />

      <main className="flex-1">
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
                    <span>{format(new Date(post._createdAt), "MMMM d, yyyy")}</span>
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
                    <h2 className="font-semibold calculator-font text-foreground">Table of Contents</h2>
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
                            }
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
                              borderLeft: activeHeading === item.id ? "3px solid hsl(var(--primary))" : "3px solid transparent"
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
              className={`prose prose-lg max-w-none ${
                (post.table || tableOfContents.length > 0) ? "lg:col-span-3" : "lg:col-span-4"
              }`}
            >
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
                <div className="calculator-font">
                  <PortableText value={post.body} components={portableTextComponents} />
                </div>
              )}

              {/* Table Section */}
              {post.table && (() => {
                // Handle different table formats from Sanity
                let headers: any[] = [];
                let rows: any[] = [];

                // Case 1: Table is an object with headers and rows
                if (
                  post.table &&
                  typeof post.table === "object" &&
                  !Array.isArray(post.table)
                ) {
                  if ("headers" in post.table && "rows" in post.table) {
                    headers = Array.isArray(post.table.headers)
                      ? post.table.headers
                      : [];
                    rows = Array.isArray(post.table.rows) ? post.table.rows : [];
                  } else if ("rows" in post.table) {
                    // Only rows provided, extract headers from first row
                    rows = Array.isArray(post.table.rows) ? post.table.rows : [];
                    if (rows.length > 0) {
                      if (Array.isArray(rows[0])) {
                        // First row is array (likely headers)
                        headers = rows[0];
                        rows = rows.slice(1);
                      } else if (typeof rows[0] === "object") {
                        // First row is object, use keys as headers
                        headers = Object.keys(rows[0]);
                      }
                    }
                  }
                }
                // Case 2: Table is an array (array of arrays or array of objects)
                else if (Array.isArray(post.table) && post.table.length > 0) {
                  rows = post.table;
                  if (Array.isArray(rows[0])) {
                    // Array of arrays - first row is headers
                    headers = rows[0];
                    rows = rows.slice(1);
                  } else if (typeof rows[0] === "object") {
                    // Array of objects - use keys from first object as headers
                    headers = Object.keys(rows[0]);
                  }
                }

                // If no valid data, don't render
                if (headers.length === 0 && rows.length === 0) return null;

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
                                  {String(header ?? "")}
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
                              {Array.isArray(row)
                                ? // Row is an array
                                  row.map((cell: any, cellIdx: number) => (
                                    <TableCell
                                      key={cellIdx}
                                      className="text-foreground/90 p-3"
                                    >
                                      {String(cell ?? "")}
                                    </TableCell>
                                  ))
                                : // Row is an object
                                  headers.map((header: any, cellIdx: number) => (
                                    <TableCell
                                      key={cellIdx}
                                      className="text-foreground/90 p-3"
                                    >
                                      {String(row[header] ?? "")}
                                    </TableCell>
                                  ))}
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                );
              })()}

              {/* FAQs Section */}
              {post.faqs && post.faqs.length > 0 && (
                <div className="mt-12 pt-8 border-t">
                  <h2 className="text-2xl font-bold mb-6 calculator-font">Frequently Asked Questions</h2>
                  <Accordion type="single" collapsible className="space-y-3">
                    {post.faqs.map((faq, index) => (
                      <AccordionItem
                        key={index}
                        value={`faq-${index}`}
                        className="bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
                      >
                        <AccordionTrigger className="text-left font-medium text-foreground hover:no-underline py-4 calculator-font">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground pb-4 calculator-font">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              )}
            </article>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <section className="mt-16 pt-8 border-t">
              <h2 className="text-2xl font-bold mb-6 calculator-font">Related Posts</h2>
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
                        {relatedPost.categories && relatedPost.categories.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-3">
                            {relatedPost.categories.slice(0, 2).map((category) => (
                              <Badge key={category._id} variant="outline" className="text-xs">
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
                            <span>{format(new Date(relatedPost._createdAt), "MMM d, yyyy")}</span>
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
    </div>
  );
};

export default BlogPost;

