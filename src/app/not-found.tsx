import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Calculator, BookOpen, Search, Home } from "lucide-react";
import { POPULAR_PAGES } from "@/lib/site-config";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-muted">
      <Navbar />
      <main className="flex-1 px-4 py-12">
        <div className="container max-w-2xl mx-auto">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Page not found" },
            ]}
            className="mb-8"
          />

          <div className="text-center mb-12">
            <p className="text-6xl md:text-8xl font-extrabold text-primary calculator-font mb-4" aria-hidden>
              404
            </p>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4">
              Page not found
            </h1>
            <p className="text-lg text-muted-foreground calculator-font leading-relaxed mb-8">
              The page you are looking for may have moved or no longer exists.
              Try one of the links below.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground calculator-font hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Home className="h-4 w-4" aria-hidden />
              Return to calculator
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <nav aria-label="Popular pages" className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <div className="flex items-center gap-2 mb-4">
                <Calculator className="h-5 w-5 text-primary" aria-hidden />
                <h2 className="font-bold text-foreground calculator-font">Popular pages</h2>
              </div>
              <ul className="space-y-2 text-sm">
                {POPULAR_PAGES.map((page) => (
                  <li key={page.href}>
                    <Link href={page.href} className="text-muted-foreground hover:text-primary calculator-font transition-colors">
                      {page.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Helpful links" className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="h-5 w-5 text-primary" aria-hidden />
                <h2 className="font-bold text-foreground calculator-font">Explore content</h2>
              </div>
              <ul className="space-y-2 text-sm calculator-font">
                <li>
                  <Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors">
                    Nutrition blog
                  </Link>
                </li>
                <li>
                  <Link href="/guides" className="text-muted-foreground hover:text-primary transition-colors">
                    All guides
                  </Link>
                </li>
                <li>
                  <Link href="/search" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors">
                    <Search className="h-3.5 w-3.5" aria-hidden />
                    Search articles
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                    Contact us
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
