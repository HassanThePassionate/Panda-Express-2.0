import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs, type BreadcrumbEntry } from "@/components/layout/Breadcrumbs";
import { LastUpdated } from "@/components/layout/LastUpdated";

type TrustPageShellProps = {
  badge: string;
  badgeIcon?: React.ReactNode;
  title: string;
  subtitle: string;
  lastUpdated: string;
  breadcrumbs: BreadcrumbEntry[];
  children: React.ReactNode;
};

/**
 * Shared shell for editorial, legal, and trust pages with breadcrumbs and Last Updated.
 */
export function TrustPageShell({
  badge,
  badgeIcon,
  title,
  subtitle,
  lastUpdated,
  breadcrumbs,
  children,
}: TrustPageShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground py-12 md:py-16">
          <div className="container max-w-3xl px-4">
            <div className="mb-4">
              <Breadcrumbs items={breadcrumbs} tone="hero" />
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/15 backdrop-blur-sm text-sm font-medium mb-5 calculator-font">
              {badgeIcon}
              {badge}
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-4 calculator-font leading-tight">
              {title}
            </h1>
            <p className="text-base md:text-lg text-primary-foreground/90 calculator-font leading-relaxed">
              {subtitle}
            </p>
          </div>
        </section>

        <div className="border-b border-border bg-muted/40">
          <div className="container max-w-3xl px-4 py-4 flex justify-center">
            <LastUpdated date={lastUpdated} />
          </div>
        </div>

        <section className="container max-w-3xl mx-auto py-12 md:py-16 px-4 space-y-8 md:space-y-10 article-content trust-page-content">
          {children}
        </section>

        <section className="container max-w-3xl mx-auto px-4 pb-16">
          <p className="text-sm text-muted-foreground calculator-font text-center">
            Questions about this page?{" "}
            <Link href="/contact" className="text-primary font-semibold hover:underline">
              Contact our team
            </Link>
            .
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
