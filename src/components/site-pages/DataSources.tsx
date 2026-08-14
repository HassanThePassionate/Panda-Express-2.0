import Link from "next/link";
import { Database, ExternalLink } from "lucide-react";
import { TrustPageShell } from "@/components/layout/TrustPageShell";
import { PAGE_LAST_UPDATED } from "@/lib/site-config";
import { GuideHomeStyleFaq } from "@/components/guides/GuideHomeStyleFaq";
import { DATA_SOURCES_FAQS } from "@/lib/seo/page-faqs";

const PANDA_OFFICIAL_URL = "https://www.pandaexpress.com/";

export default function DataSources() {
  return (
    <TrustPageShell
      badge="Data transparency"
      badgeIcon={<Database className="h-4 w-4 shrink-0" aria-hidden />}
      title="Data Sources"
      subtitle="Where our nutrition information comes from, how we verify it, and how we keep our content up to date."
      lastUpdated={PAGE_LAST_UPDATED.dataSources}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Data Sources" },
      ]}
    >
      <article aria-labelledby="intro-heading">
        <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
          At PandaExpressNutritionCalcu.com, transparency is one of our core
          principles. This page explains where our nutrition information comes
          from, how we verify it, and how we keep our calculator and educational
          content up to date.
        </p>
      </article>

      <article aria-labelledby="primary-source-heading">
        <h2 id="primary-source-heading" className="text-2xl font-bold text-foreground calculator-font mb-4">
          Primary Data Source
        </h2>
        <div className="rounded-2xl border border-primary/25 bg-primary/5 p-6 md:p-8 space-y-4">
          <p className="text-foreground calculator-font text-base md:text-lg leading-relaxed">
            The nutrition information displayed on this website is based on the
            official nutrition resources published by{" "}
            <a
              href={PANDA_OFFICIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:underline inline-flex items-center gap-1"
            >
              Panda Express
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden />
            </a>{" "}
            and Panda Restaurant Group. These resources include official{" "}
            <a
              href={PANDA_OFFICIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:underline inline-flex items-center gap-1"
            >
              nutrition guides
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden />
            </a>
            ,{" "}
            <Link href="/panda-express-allergen-menu" className="text-primary font-semibold hover:underline">
              allergen information
            </Link>
            , and menu updates.
          </p>
          <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
            Our{" "}
            <Link href="/" className="text-primary font-semibold hover:underline">
              calculator
            </Link>{" "}
            is designed to present this information in a faster, more user
            friendly format to help visitors compare menu items, estimate meal
            nutrition, and make informed food choices.
          </p>
          <a
            href={PANDA_OFFICIAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:underline calculator-font"
          >
            View official Panda Express nutrition information
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden />
          </a>
        </div>
      </article>

      <article aria-labelledby="what-we-track-heading">
        <h2 id="what-we-track-heading" className="text-2xl font-bold text-foreground calculator-font mb-4">
          What We Track
        </h2>
        <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed mb-4">
          Our database includes official values where available, including:
        </p>
        <ul className="list-disc pl-6 space-y-3 text-muted-foreground calculator-font text-base md:text-lg leading-relaxed marker:text-primary">
          <li>Calories per serving</li>
          <li>Protein, carbohydrates, and total fat</li>
          <li>Saturated fat and trans fat (when published)</li>
          <li>Sodium, cholesterol, dietary fiber, sugars, and added sugars (when available)</li>
          <li>Serving sizes</li>
          <li>Major allergen information</li>
          <li>Nutrition values for entrées, sides, appetizers, beverages, and desserts</li>
        </ul>
      </article>

      <article aria-labelledby="verify-heading">
        <h2 id="verify-heading" className="text-2xl font-bold text-foreground calculator-font mb-4">
          How We Verify Data
        </h2>
        <div className="space-y-4 text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
          <p>
            Before new information is published, we compare it against the latest
            official Panda Express nutrition resources. If Panda Express updates
            a menu item, recipe, serving size, or nutrition value, we review the
            changes and update our calculator and related content accordingly.
          </p>
          <p>
            In addition to routine reviews, we investigate user reported issues
            submitted through our{" "}
            <Link href="/contact" className="text-primary font-semibold hover:underline">
              Contact page
            </Link>{" "}
            and correct verified inaccuracies as quickly as possible. Our process
            is outlined on the{" "}
            <Link href="/editorial-policy" className="text-primary font-semibold hover:underline">
              Editorial Policy
            </Link>{" "}
            page.
          </p>
        </div>
      </article>

      <article aria-labelledby="refresh-heading">
        <h2 id="refresh-heading" className="text-2xl font-bold text-foreground calculator-font mb-4">
          Data Refresh Schedule
        </h2>
        <div className="space-y-4 text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
          <p>
            We review our nutrition database at least once every three months and
            perform additional updates whenever Panda Express releases new menu
            items or nutrition information.
          </p>
          <p>
            Every page on our website includes a{" "}
            <strong className="text-foreground">Last Updated</strong> date so
            visitors can easily see when the information was most recently
            reviewed.
          </p>
        </div>
      </article>

      <article aria-labelledby="limitations-heading">
        <h2 id="limitations-heading" className="text-2xl font-bold text-foreground calculator-font mb-4">
          Known Limitations
        </h2>
        <div className="space-y-4 text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
          <p>
            Although we strive for accuracy, actual nutrition values may vary due
            to restaurant preparation methods, ingredient sourcing, regional menu
            differences, seasonal items, and portion variations.
          </p>
          <p>
            For this reason, the information on this website should be used as a
            helpful reference rather than an absolute guarantee.
          </p>
          <p>
            If you have food allergies, medical conditions, or strict dietary
            requirements, always confirm nutrition and allergen information
            directly with{" "}
            <a
              href={PANDA_OFFICIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:underline inline-flex items-center gap-1"
            >
              Panda Express
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden />
            </a>{" "}
            before placing your order. See our{" "}
            <Link href="/disclaimer" className="text-primary font-semibold hover:underline">
              Disclaimer
            </Link>{" "}
            for more information.
          </p>
        </div>
      </article>

      <article aria-labelledby="independence-heading">
        <h2 id="independence-heading" className="text-2xl font-bold text-foreground calculator-font mb-4">
          Editorial Independence
        </h2>
        <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
          PandaExpressNutritionCalcu.com is an independent informational website.
          We are <strong className="text-foreground">not affiliated with, endorsed by, or sponsored by Panda Express or Panda Restaurant Group</strong>.
        </p>
        <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed mt-4">
          Our educational content, calculator, and meal guides are created
          independently with the goal of providing accurate, transparent, and easy
          to understand nutrition information.
        </p>
      </article>

      <article aria-labelledby="accuracy-heading">
        <h2 id="accuracy-heading" className="text-2xl font-bold text-foreground calculator-font mb-4">
          Our Commitment to Accuracy
        </h2>
        <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
          If you believe any nutrition value is incorrect or outdated, we
          encourage you to{" "}
          <Link href="/contact" className="text-primary font-semibold hover:underline">
            contact us
          </Link>
          . Every report is reviewed, and verified corrections are reflected in
          our calculator and related content as quickly as possible.
        </p>
        <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed mt-4">
          Our goal is to maintain a reliable nutrition resource that users can
          trust for educational purposes.
        </p>
      </article>

      <GuideHomeStyleFaq items={DATA_SOURCES_FAQS} />
    </TrustPageShell>
  );
}
