"use client";

import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getPosts } from "@/lib/queries/getPosts";
import { Post } from "@/lib/types";
import { useSEO } from "@/hooks/useSEO";
import Link from "next/link";
import { Calendar, User, ArrowRight, Clock } from "lucide-react";
import { format } from "date-fns";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo/schemas";

const Blog = () => {
  const { data: posts, isLoading } = useQuery<Post[]>({
    queryKey: ["posts"],
    queryFn: getPosts,
  });

  const baseUrl = typeof window !== "undefined" ? window.location.origin : "https://pandaexpressnutritioncalcu.com";
  const currentUrl = `${baseUrl}/blog`;

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: `${baseUrl}/` },
    { name: "Blog", url: currentUrl },
  ]);

  const webPageSchema = getWebPageSchema(
    "Blog | Panda Express Nutrition Guide",
    "Read articles about Panda Express nutrition, healthy eating tips, and menu insights.",
    currentUrl,
  );

  // SEO hook - must be called unconditionally before any early returns
  const seoElement = useSEO({
    title: "Blog | Panda Express Nutrition Guide",
    description: "Read articles about Panda Express nutrition, healthy eating tips, and menu insights.",
    keywords: "panda express blog, nutrition articles, healthy eating tips",
    canonical: currentUrl,
    schema: [webPageSchema, breadcrumbSchema],
  });

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {seoElement}
      <Navbar />

      <main className="flex-1">
        <div className="container py-4">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Blog" },
            ]}
          />
        </div>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-muted/30 py-16 md:py-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4 calculator-font">
                Panda Express Blog
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground calculator-font">
                Discover nutrition insights, healthy eating tips, and menu guides
              </p>
            </motion.div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="container py-12 md:py-16">
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i}>
                  <Skeleton className="h-48 w-full rounded-t-lg" />
                  <CardHeader>
                    <Skeleton className="h-6 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-full" />
                  </CardHeader>
                </Card>
              ))}
            </div>
          ) : posts && posts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post, index) => (
                <motion.div
                  key={post._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={`/blog/${post.slug.current}`}
                    className="block h-full group"
                  >
                    <Card className="h-full flex flex-col hover:shadow-xl transition-all duration-300 border-border/60 hover:border-primary/50 cursor-pointer transform hover:-translate-y-1">
                      {post.mainImage?.asset?.url && (
                        <div className="relative h-48 w-full overflow-hidden rounded-t-lg">
                          <img
                            src={post.mainImage.asset.url}
                            alt={post.mainImage.alt || post.title}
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
                        {post.shortDescription && (
                          <CardDescription className="calculator-font line-clamp-3">
                            {post.shortDescription}
                          </CardDescription>
                        )}
                      </CardHeader>
                      <CardContent className="flex-1 flex flex-col justify-between">
                        <div className="space-y-3">
                          <div className="flex items-center gap-4 text-sm text-muted-foreground calculator-font">
                            {post.author && (
                              <div className="flex items-center gap-1">
                                <User className="h-4 w-4" />
                                <span>{post.author}</span>
                              </div>
                            )}
                            {post._createdAt && (
                              <div className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                <span>
                                  {format(new Date(post._createdAt), "MMM d, yyyy")}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="mt-4 inline-flex items-center gap-2 text-primary group-hover:gap-3 transition-all calculator-font font-medium">
                          Read More
                          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground calculator-font text-lg">
                No blog posts found.
              </p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;

