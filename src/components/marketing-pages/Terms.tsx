import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import {
  FileText,
  CheckCircle2,
  Calculator,
  AlertTriangle,
  Building2,
  Copyright,
  RefreshCw,
  Mail,
} from "lucide-react";
import { PageFaqSection } from "@/components/guides/GuideHomeStyleFaq";
import { TERMS_FAQS } from "@/lib/seo/page-faqs";

const Terms = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground py-14 md:py-16">
          <div className="container max-w-3xl mx-auto px-4">
            <div className="mb-4">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Terms of Service" },
                ]}
                tone="hero"
              />
            </div>
            <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/15 backdrop-blur-sm text-sm font-medium mb-6 calculator-font">
              <FileText className="h-4 w-4 shrink-0" aria-hidden />
              Legal Information
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 calculator-font">
              Terms and Conditions
            </h1>
            <p className="text-lg text-primary-foreground/90 calculator-font leading-relaxed">
              Rules for using{" "}
              <a
                href="https://pandaexpressnutritioncalcu.com"
                className="font-semibold underline-offset-2 hover:underline"
              >
                PandaExpressNutritionCalcu.com
              </a>
              , including our nutrition calculator and related content.
            </p>
            </div>
          </div>
        </section>

        <section className="container max-w-3xl mx-auto py-12 md:py-16 px-4 space-y-10 md:space-y-12">
          {/* 1) Acceptance of Terms */}
          <article
            className="rounded-2xl border border-border/60 bg-card p-6 md:p-8 shadow-soft"
            aria-labelledby="acceptance-heading"
          >
            <div className="flex items-center gap-3 mb-5">
              <CheckCircle2 className="h-6 w-6 text-primary shrink-0" aria-hidden />
              <h2
                id="acceptance-heading"
                className="text-2xl md:text-3xl font-bold text-foreground calculator-font"
              >
                Acceptance of terms
              </h2>
            </div>
            <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
              By accessing or using this website, you confirm that you have read,
              understood, and agree to be bound by these Terms and Conditions. If
              you do not agree, you must not use the site or the calculator. We
              may update these terms from time to time; continued use after
              changes constitutes acceptance of the revised terms (see{" "}
              <span className="font-semibold text-foreground">Changes to terms</span>{" "}
              below).
            </p>
          </article>

          {/* 2) Use of the Calculator */}
          <article
            className="rounded-2xl border border-border/60 bg-card p-6 md:p-8 shadow-soft"
            aria-labelledby="calculator-use-heading"
          >
            <div className="flex items-center gap-3 mb-5">
              <Calculator className="h-6 w-6 text-primary shrink-0" aria-hidden />
              <h2
                id="calculator-use-heading"
                className="text-2xl md:text-3xl font-bold text-foreground calculator-font"
              >
                Use of the calculator
              </h2>
            </div>
            <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed mb-4">
              The nutrition calculator and related tools are provided for{" "}
              <span className="font-semibold text-foreground">
                personal, non commercial
              </span>{" "}
              use only. You may not scrape, resell, sublicense, or integrate our
              tools into another product or service without our prior written
              permission. You agree not to misuse the site (including attempting
              to disrupt servers, overload systems, or circumvent technical
              limits).
            </p>
          </article>

          {/* 3) Accuracy Disclaimer */}
          <article
            className="rounded-2xl border-2 border-amber-500/30 bg-amber-500/5 p-6 md:p-8"
            aria-labelledby="accuracy-heading"
          >
            <div className="flex items-start gap-3 mb-4">
              <AlertTriangle
                className="h-6 w-6 text-amber-600 shrink-0 mt-0.5"
                aria-hidden
              />
              <h2
                id="accuracy-heading"
                className="text-2xl md:text-3xl font-bold text-foreground calculator-font"
              >
                Accuracy disclaimer
              </h2>
            </div>
            <p className="text-foreground calculator-font text-base md:text-lg leading-relaxed font-medium">
              Nutritional values are estimates based on official data. Actual
              values may vary.
            </p>
            <p className="mt-4 text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
              Menu items, recipes, and supplier information can change. Portion
              sizes, preparation methods, and regional differences can affect
              real world nutrition. This site is not a substitute for professional
              medical or dietary advice. Always verify critical information with
              official Panda Express materials or a qualified professional if you
              have allergies, intolerances, or health conditions.
            </p>
          </article>

          {/* 4) Not Affiliated Disclaimer (AdSense) */}
          <article
            className="rounded-2xl border-2 border-primary/30 bg-primary/5 p-6 md:p-8"
            aria-labelledby="affiliation-heading"
          >
            <div className="flex items-center gap-3 mb-5">
              <Building2 className="h-6 w-6 text-primary shrink-0" aria-hidden />
              <h2
                id="affiliation-heading"
                className="text-2xl md:text-3xl font-bold text-foreground calculator-font"
              >
                Not affiliated disclaimer
              </h2>
            </div>
            <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
              <span className="font-semibold text-foreground">
                PandaExpressNutritionCalcu.com is an independent fan and
                informational resource.
              </span>{" "}
              We are{" "}
              <span className="font-semibold text-foreground">
                not affiliated with, endorsed by, sponsored by, or officially
                connected to Panda Express, Panda Restaurant Group, or any of
                their affiliates
              </span>
              . Panda Express® and related names and marks are trademarks of
              their respective owners. Any references to Panda Express are for
              identification and educational context only. For official nutrition,
              allergen, and menu information, please rely on Panda Express&apos;s
              own website, app, or in restaurant materials.
            </p>
          </article>

          {/* 5) Intellectual Property */}
          <article
            className="rounded-2xl border border-border/60 bg-card p-6 md:p-8 shadow-soft"
            aria-labelledby="ip-heading"
          >
            <div className="flex items-center gap-3 mb-5">
              <Copyright className="h-6 w-6 text-primary shrink-0" aria-hidden />
              <h2
                id="ip-heading"
                className="text-2xl md:text-3xl font-bold text-foreground calculator-font"
              >
                Intellectual property
              </h2>
            </div>
            <div className="space-y-4 text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
              <p>
                Original text, layout, graphics, and code on this site (except
                where third party rights apply) are owned by the operators of
                PandaExpressNutritionCalcu.com and are protected by applicable
                copyright and intellectual property laws.
              </p>
              <p>
                Third party trademarks, logos, and product names mentioned on
                this site belong to their respective owners. Our use of such
                marks is nominative and for clarity only, as described in the{" "}
                <span className="font-semibold text-foreground">
                  Not affiliated disclaimer
                </span>{" "}
                above.
              </p>
            </div>
          </article>

          {/* 6) Changes to Terms */}
          <article
            className="rounded-2xl border border-border/60 bg-card p-6 md:p-8 shadow-soft"
            aria-labelledby="changes-heading"
          >
            <div className="flex items-center gap-3 mb-5">
              <RefreshCw className="h-6 w-6 text-primary shrink-0" aria-hidden />
              <h2
                id="changes-heading"
                className="text-2xl md:text-3xl font-bold text-foreground calculator-font"
              >
                Changes to terms
              </h2>
            </div>
            <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
              We may revise these Terms and Conditions at any time. When we do,
              we will update this page. Your continued use of the website after
              changes are posted means you accept the updated terms. If a change
              is material and we are required to provide additional notice under
              applicable law, we will do so to the extent required.
            </p>
          </article>

          {/* 7) Contact Information */}
          <article
            className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 p-6 md:p-8"
            aria-labelledby="contact-heading"
          >
            <div className="flex items-center gap-3 mb-4">
              <Mail className="h-6 w-6 text-primary shrink-0" aria-hidden />
              <h2
                id="contact-heading"
                className="text-2xl md:text-3xl font-bold text-foreground calculator-font"
              >
                Contact information
              </h2>
            </div>
            <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed mb-4">
              Questions about these Terms and Conditions? Use our contact form
              and we will get back to you as soon as we can.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-base font-semibold text-primary-foreground calculator-font hover:bg-primary/90 transition-colors"
            >
              Open contact form
            </Link>
          </article>
        </section>
        <PageFaqSection items={TERMS_FAQS} className="pb-16" />
      </main>

      <Footer />
    </div>
  );
};

export default Terms;
