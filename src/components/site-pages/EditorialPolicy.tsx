import Link from "next/link";
import { FileText, ExternalLink } from "lucide-react";
import { TrustPageShell } from "@/components/layout/TrustPageShell";
import { PAGE_LAST_UPDATED } from "@/lib/site-config";
import { GuideHomeStyleFaq } from "@/components/guides/GuideHomeStyleFaq";
import { EDITORIAL_FAQS } from "@/lib/seo/page-faqs";

const PANDA_OFFICIAL_URL = "https://www.pandaexpress.com/";

export default function EditorialPolicy() {
  return (
    <TrustPageShell
      badge="Editorial standards"
      badgeIcon={<FileText className="h-4 w-4 shrink-0" aria-hidden />}
      title="Editorial Policy"
      subtitle="How we research, verify, and publish nutrition content on PandaExpressNutritionCalcu.com."
      lastUpdated={PAGE_LAST_UPDATED.editorialPolicy}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Editorial Policy" },
      ]}
    >
      <article aria-labelledby="intro-heading">
        <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
          At PandaExpressNutritionCalcu.com, our goal is to provide accurate,
          easy to understand nutrition information that helps visitors make
          informed meal choices. We are committed to maintaining high editorial
          standards through careful research, regular updates, and transparent
          sourcing.
        </p>
      </article>

      <article aria-labelledby="process-heading">
        <h2 id="process-heading" className="text-2xl font-bold text-foreground calculator-font mb-4">
          Our Editorial Process
        </h2>
        <div className="space-y-4 text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
          <p>
            Every calculator entry, nutrition guide, and blog article is researched
            using official information published by{" "}
            <a
              href={PANDA_OFFICIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:underline inline-flex items-center gap-1"
            >
              Panda Express
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden />
            </a>
            . Before any content is published, we review menu updates,{" "}
            <a
              href={PANDA_OFFICIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:underline inline-flex items-center gap-1"
            >
              nutrition guides
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden />
            </a>
            , ingredient information, and{" "}
            <Link href="/panda-express-allergen-menu" className="text-primary font-semibold hover:underline">
              allergen resources
            </Link>{" "}
            to ensure the information reflects the latest available data.
          </p>
          <p>
            When creating educational articles, comparisons, or meal
            recommendations, we use the same verified nutrition data available
            in our{" "}
            <Link href="/" className="text-primary font-semibold hover:underline">
              calculator
            </Link>
            . Any opinions, tips, or meal suggestions are written independently
            and are intended to help users better understand the nutritional
            information.
          </p>
        </div>
      </article>

      <article aria-labelledby="verification-heading">
        <h2 id="verification-heading" className="text-2xl font-bold text-foreground calculator-font mb-4">
          Data Verification
        </h2>
        <div className="space-y-4 text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
          <p>
            We verify nutrition values against the latest official Panda Express
            resources before publishing new content. Whenever Panda Express
            updates its menu or nutrition information, we review the affected
            pages and update our calculator and related articles as quickly as
            possible.
          </p>
          <p>
            If visitors identify a possible error, they can contact us through
            our{" "}
            <Link href="/contact" className="text-primary font-semibold hover:underline">
              Contact page
            </Link>
            . Every report is reviewed, and verified corrections are published
            promptly.
          </p>
        </div>
      </article>

      <article aria-labelledby="standards-heading">
        <h2 id="standards-heading" className="text-2xl font-bold text-foreground calculator-font mb-4">
          Editorial Standards
        </h2>
        <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed mb-4">
          Our content follows these principles:
        </p>
        <ul className="list-disc pl-6 space-y-3 text-muted-foreground calculator-font text-base md:text-lg leading-relaxed marker:text-primary">
          <li>
            <span className="font-semibold text-foreground">Accuracy:</span>{" "}
            Information is checked against official sources before publication.
          </li>
          <li>
            <span className="font-semibold text-foreground">Clarity:</span>{" "}
            We explain nutrition information using simple, easy to understand
            language.
          </li>
          <li>
            <span className="font-semibold text-foreground">Transparency:</span>{" "}
            We clearly distinguish factual nutrition data from educational
            commentary and recommendations.
          </li>
          <li>
            <span className="font-semibold text-foreground">Independence:</span>{" "}
            PandaExpressNutritionCalcu.com is an independent informational
            website and is not affiliated with, endorsed by, or sponsored by
            Panda Express or Panda Restaurant Group.
          </li>
          <li>
            <span className="font-semibold text-foreground">User First:</span>{" "}
            Our priority is helping visitors make informed decisions rather than
            increasing page views or promoting products.
          </li>
        </ul>
      </article>

      <article aria-labelledby="expertise-heading">
        <h2 id="expertise-heading" className="text-2xl font-bold text-foreground calculator-font mb-4">
          Experience &amp; Expertise
        </h2>
        <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
          Our content is created by individuals with experience in building
          nutrition calculators, analyzing restaurant nutrition data, and
          developing educational resources for online users. We focus on
          presenting official nutrition information in a practical format that
          is easier to understand than standard nutrition tables.
        </p>
      </article>

      <article aria-labelledby="updates-heading">
        <h2 id="updates-heading" className="text-2xl font-bold text-foreground calculator-font mb-4">
          Content Updates
        </h2>
        <div className="space-y-4 text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
          <p>
            We regularly monitor official Panda Express announcements for menu
            or nutrition changes. Nutrition data is reviewed at least every three
            months and updated sooner whenever significant changes become
            available.
          </p>
          <p>
            Each page displays its own <strong className="text-foreground">Last Updated</strong> date
            so visitors know when the content was most recently reviewed.
          </p>
        </div>
      </article>

      <article aria-labelledby="sources-heading">
        <h2 id="sources-heading" className="text-2xl font-bold text-foreground calculator-font mb-4">
          Sources
        </h2>
        <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
          Whenever possible, our nutrition information is based on official
          Panda Express publications, including{" "}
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
          , and menu updates. Additional references may be used only to improve
          educational explanations and never replace official nutrition data. See
          our{" "}
          <Link href="/data-sources" className="text-primary font-semibold hover:underline">
            Data Sources
          </Link>{" "}
          page for full details.
        </p>
      </article>

      <article aria-labelledby="medical-heading">
        <h2 id="medical-heading" className="text-2xl font-bold text-foreground calculator-font mb-4">
          Medical Disclaimer
        </h2>
        <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
          The information on this website is provided for educational and
          informational purposes only. It should not be considered medical,
          dietary, or professional healthcare advice. Always consult a qualified
          healthcare professional for personal dietary guidance and verify
          allergen or nutrition information directly with Panda Express before
          placing an order. Read our full{" "}
          <Link href="/disclaimer" className="text-primary font-semibold hover:underline">
            Disclaimer
          </Link>
          .
        </p>
      </article>

      <article aria-labelledby="independence-heading">
        <h2 id="independence-heading" className="text-2xl font-bold text-foreground calculator-font mb-4">
          Editorial Independence
        </h2>
        <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
          We do not accept payment in exchange for favorable reviews, nutrition
          ratings, or recommendations. Our editorial decisions are made
          independently with the goal of providing accurate and trustworthy
          information for our readers.
        </p>
        <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed mt-4">
          If you have questions, feedback, or believe any information should be
          corrected, please contact us through our{" "}
          <Link href="/contact" className="text-primary font-semibold hover:underline">
            Contact page
          </Link>
          .
        </p>
      </article>

      <GuideHomeStyleFaq items={EDITORIAL_FAQS} />
    </TrustPageShell>
  );
}
