import Image from "next/image";
import { ArrowLeftRight, Flame, Dumbbell, Leaf, Scale, Soup, type LucideIcon } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs, type BreadcrumbEntry } from "@/components/layout/Breadcrumbs";
import { LastUpdated } from "@/components/layout/LastUpdated";
import { AuthorByline } from "@/components/layout/AuthorByline";
import { AuthorCard } from "@/components/layout/AuthorCard";
import { ArticleContentLayout } from "@/components/layout/ArticleContentLayout";
import { CalculatorCTA } from "@/components/layout/CalculatorCTA";
import { RelatedGuides } from "@/components/layout/RelatedGuides";
import { PAGE_LAST_UPDATED } from "@/lib/site-config";

const VARIANT_ICON: Record<
  "keto" | "high-protein" | "lowest-calorie" | "healthy" | "bowl" | "chipotle",
  LucideIcon
> = {
  keto: Flame,
  "high-protein": Dumbbell,
  "lowest-calorie": Scale,
  healthy: Leaf,
  bowl: Soup,
  chipotle: ArrowLeftRight,
};

type GuideShellVariant = keyof typeof VARIANT_ICON;

type GuidePageShellProps = {
  variant: GuideShellVariant;
  heroBadgeLabel: string;
  title: string;
  subtitle: string;
  heroImageSrc: string;
  heroImageAlt: string;
  breadcrumbs?: BreadcrumbEntry[];
  currentPath?: string;
  lastUpdated?: string;
  children: React.ReactNode;
};

export function GuidePageShell({
  variant,
  heroBadgeLabel,
  title,
  subtitle,
  heroImageSrc,
  heroImageAlt,
  breadcrumbs,
  currentPath,
  lastUpdated = PAGE_LAST_UPDATED.guides,
  children,
}: GuidePageShellProps) {
  const BadgeIcon = VARIANT_ICON[variant];
  const crumbItems: BreadcrumbEntry[] = breadcrumbs ?? [
    { label: "Home", href: "/" },
    { label: "Guides", href: "/guides" },
    { label: title },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground py-16 md:py-20">
          <div className="container px-4">
            <div className="mb-4 max-w-3xl mx-auto">
              <Breadcrumbs items={crumbItems} tone="hero" />
            </div>
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/15 backdrop-blur-sm text-sm font-medium mb-6 calculator-font">
                <BadgeIcon className="h-4 w-4" aria-hidden />
                {heroBadgeLabel}
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 calculator-font leading-tight">{title}</h1>
              <p className="text-lg text-primary-foreground/90 calculator-font leading-relaxed">{subtitle}</p>
            </div>
          </div>
        </section>

        <div className="border-b border-border bg-muted/40">
          <div className="container px-4 py-4 flex justify-center">
            <AuthorByline date={lastUpdated} />
          </div>
        </div>

        <section className="container py-8 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <Image
                src={heroImageSrc}
                alt={heroImageAlt}
                width={1200}
                height={630}
                loading="lazy"
                className="w-full h-auto object-cover"
                sizes="(max-width: 768px) 100vw, 896px"
              />
            </div>
          </div>
        </section>

        <section className="container py-6 md:py-10 pb-16 px-4">
          <div className="max-w-5xl mx-auto">
            <ArticleContentLayout
              contentId="guide-article-content"
              sidebar={<RelatedGuides currentPath={currentPath} />}
              footer={
                <div className="mt-12 space-y-8">
                  <AuthorCard variant="featured" />
                  <CalculatorCTA />
                  <RelatedGuides currentPath={currentPath} limit={6} />
                </div>
              }
            >
              <div className="space-y-8 calculator-font article-content">{children}</div>
            </ArticleContentLayout>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
