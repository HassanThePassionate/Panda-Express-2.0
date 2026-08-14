import Link from "next/link";
import { AlertTriangle, ExternalLink } from "lucide-react";
import { TrustPageShell } from "@/components/layout/TrustPageShell";
import { PAGE_LAST_UPDATED } from "@/lib/site-config";
import { GuideHomeStyleFaq } from "@/components/guides/GuideHomeStyleFaq";
import { DISCLAIMER_FAQS } from "@/lib/seo/page-faqs";

const PANDA_OFFICIAL_URL = "https://www.pandaexpress.com/";

export default function Disclaimer() {
  return (
    <TrustPageShell
      badge="Important notice"
      badgeIcon={<AlertTriangle className="h-4 w-4 shrink-0" aria-hidden />}
      title="Disclaimer"
      subtitle="Please read this before using our calculator, guides, or blog content."
      lastUpdated={PAGE_LAST_UPDATED.disclaimer}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Disclaimer" },
      ]}
    >
      <article aria-labelledby="intro-heading">
        <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
          The information provided on PandaExpressNutritionCalcu.com is intended
          for educational and informational purposes only. By using this website,
          you acknowledge and agree to the terms outlined in this disclaimer.
        </p>
      </article>

      <article aria-labelledby="educational-heading">
        <h2 id="educational-heading" className="text-2xl font-bold text-foreground calculator-font mb-4">
          Educational Purpose Only
        </h2>
        <div className="space-y-4 text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
          <p>
            PandaExpressNutritionCalcu.com is an independent nutrition information
            and meal planning resource designed to help users better understand
            the nutritional content of Panda Express menu items.
          </p>
          <p>
            Our{" "}
            <Link href="/" className="text-primary font-semibold hover:underline">
              calculator
            </Link>
            ,{" "}
            <Link href="/blog" className="text-primary font-semibold hover:underline">
              blog articles
            </Link>
            ,{" "}
            <Link href="/guides" className="text-primary font-semibold hover:underline">
              meal guides
            </Link>
            , and other resources are provided to support general education and
            personal meal planning. They should not be considered official
            nutritional advice or a substitute for professional guidance.
          </p>
        </div>
      </article>

      <article aria-labelledby="medical-heading">
        <h2 id="medical-heading" className="text-2xl font-bold text-foreground calculator-font mb-4">
          Not Medical or Dietary Advice
        </h2>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800 p-6 md:p-8 space-y-4">
          <p className="text-foreground calculator-font text-base md:text-lg leading-relaxed font-medium">
            The content on this website does <strong>not</strong> constitute
            medical, nutritional, dietary, or healthcare advice.
          </p>
          <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
            Always consult a qualified physician, registered dietitian, or other
            licensed healthcare professional before making dietary changes,
            especially if you have diabetes, food allergies, celiac disease,
            heart disease, or any other medical condition.
          </p>
          <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
            Never disregard professional medical advice because of information
            found on this website.
          </p>
        </div>
      </article>

      <article aria-labelledby="nutrition-heading">
        <h2 id="nutrition-heading" className="text-2xl font-bold text-foreground calculator-font mb-4">
          Nutrition Information
        </h2>
        <div className="space-y-4 text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
          <p>
            We strive to keep our nutrition information as accurate and current
            as possible by referencing official{" "}
            <a
              href={PANDA_OFFICIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:underline inline-flex items-center gap-1"
            >
              Panda Express nutrition resources
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden />
            </a>
            .
          </p>
          <p>
            However, nutrition values may change over time due to recipe updates,
            ingredient substitutions, portion size variations, regional menu
            differences, or other operational changes. As a result, we cannot
            guarantee that every value displayed will exactly match the meal
            served at your local restaurant.
          </p>
          <p>
            Each page includes a <strong className="text-foreground">Last Updated</strong> date
            indicating when the information was most recently reviewed. Learn how
            we verify data on our{" "}
            <Link href="/data-sources" className="text-primary font-semibold hover:underline">
              Data Sources
            </Link>{" "}
            page.
          </p>
        </div>
      </article>

      <article aria-labelledby="allergen-heading">
        <h2 id="allergen-heading" className="text-2xl font-bold text-foreground calculator-font mb-4">
          Allergen Information
        </h2>
        <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
          Although we publish allergen information based on official resources,
          ingredient handling and food preparation practices may vary between
          restaurant locations. If you have food allergies or severe dietary
          restrictions, always verify allergen information directly with{" "}
          <a
            href={PANDA_OFFICIAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-semibold hover:underline inline-flex items-center gap-1"
          >
            Panda Express
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden />
          </a>{" "}
          or through our{" "}
          <Link href="/panda-express-allergen-menu" className="text-primary font-semibold hover:underline">
            allergen guide
          </Link>{" "}
          before placing your order.
        </p>
      </article>

      <article aria-labelledby="affiliation-heading">
        <h2 id="affiliation-heading" className="text-2xl font-bold text-foreground calculator-font mb-4">
          No Affiliation
        </h2>
        <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
          PandaExpressNutritionCalcu.com is an <strong className="text-foreground">independent website</strong> and
          is <strong className="text-foreground">not affiliated with, endorsed by, sponsored by, or officially associated with Panda Express or Panda Restaurant Group, Inc.</strong>
        </p>
        <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed mt-4">
          All trademarks, logos, brand names, and product names remain the
          property of their respective owners and are used solely for
          identification and educational purposes. Visit{" "}
          <a
            href={PANDA_OFFICIAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-semibold hover:underline inline-flex items-center gap-1"
          >
            pandaexpress.com
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden />
          </a>{" "}
          for official company information.
        </p>
      </article>

      <article aria-labelledby="liability-heading">
        <h2 id="liability-heading" className="text-2xl font-bold text-foreground calculator-font mb-4">
          Accuracy and Liability
        </h2>
        <div className="space-y-4 text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
          <p>
            We make every reasonable effort to maintain accurate and up to date
            information. However, we do not guarantee the completeness, accuracy,
            or suitability of any information presented on this website.
          </p>
          <p>
            Your use of the information and tools provided on this website is
            entirely at your own risk. PandaExpressNutritionCalcu.com and its
            owners shall not be liable for any loss, damage, or consequences
            arising from the use of this website or reliance on its content.
          </p>
        </div>
      </article>

      <article aria-labelledby="learn-more-heading">
        <h2 id="learn-more-heading" className="text-2xl font-bold text-foreground calculator-font mb-4">
          Learn More
        </h2>
        <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
          To better understand how our content is created and maintained, please
          visit our{" "}
          <Link href="/editorial-policy" className="text-primary font-semibold hover:underline">
            Editorial Policy
          </Link>{" "}
          and{" "}
          <Link href="/data-sources" className="text-primary font-semibold hover:underline">
            Data Sources
          </Link>{" "}
          pages.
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

      <GuideHomeStyleFaq items={DISCLAIMER_FAQS} />
    </TrustPageShell>
  );
}
