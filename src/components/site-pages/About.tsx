import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LastUpdated } from "@/components/layout/LastUpdated";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Calculator,
  UtensilsCrossed,
  BookOpen,
  Shield,
  BarChart3,
  Flame,
  Salad,
  Filter,
  Scale,
  Database,
  Mail,
  Landmark,
  Users,
  Target,
  HeartHandshake,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { PAGE_LAST_UPDATED } from "@/lib/site-config";
import { PageFaqSection } from "@/components/guides/GuideHomeStyleFaq";
import { ABOUT_FAQS } from "@/lib/seo/page-faqs";

const FEATURE_CARDS = [
  {
    href: "/meal-builder",
    icon: UtensilsCrossed,
    title: "Meal Builder",
    text: "Combine sides and entrées and see nutrition totals for the whole tray.",
  },
  {
    href: "/",
    icon: Calculator,
    title: "Nutrition Calculator",
    text: "Look up calories, protein, carbohydrates, fat, and sugar for menu items.",
  },
  {
    href: "/panda-express-menu",
    icon: BookOpen,
    title: "Menu Nutrition",
    text: "Browse nutrition information for individual Panda Express dishes.",
  },
  {
    href: "/panda-express-allergen-menu",
    icon: Shield,
    title: "Allergen Guide",
    text: "Review available allergen information while you plan a meal.",
  },
  {
    href: "/guides",
    icon: BarChart3,
    title: "Nutrition Guides",
    text: "Read guides on popular combinations and nutrition topics.",
  },
] as const;

const FOUNDERS = [
  {
    name: "Ali Hassan",
    role: "Co-Founder & Lead Engineer",
    bio: "Directs web engineering, algorithmic calculation modeling, and performance optimization to ensure instant, mobile-friendly macro tracking.",
  },
  {
    name: "Maayer Hassan",
    role: "Co-Founder & Product Lead",
    bio: "Leads user experience design, tool feature development, and menu data architecture across Panda Express catalog updates.",
  },
  {
    name: "Rehan Hussain",
    role: "Co-Founder & Head of Research",
    bio: "Oversees nutritional data integrity, cross-referencing official restaurant disclosures, allergen audits, and editorial accuracy verification.",
  },
] as const;

const TOOL_CARDS = [
  {
    icon: Flame,
    title: "Calculate Nutrition",
    text: "Check calories, protein, carbohydrates, fat, sugar, and sodium for menu items.",
  },
  {
    icon: UtensilsCrossed,
    title: "Build a Meal",
    text: "Combine sides and entrées and see the nutrition totals for your complete order.",
  },
  {
    icon: BookOpen,
    title: "Explore Menu Items",
    text: "Browse nutrition information for individual Panda Express dishes.",
  },
  {
    icon: Filter,
    title: "Check Allergens",
    text: "Use available allergen information to narrow down menu options.",
  },
  {
    icon: Scale,
    title: "Compare Meals",
    text: "Build different combinations and compare their nutritional values.",
  },
  {
    icon: Salad,
    title: "Read Nutrition Guides",
    text: "Explore guides covering popular meal combinations and nutrition topics.",
  },
] as const;

const TRANSPARENCY_CARDS = [
  {
    title: "Independent",
    text: "We operate this website independently.",
  },
  {
    title: "Source-Based",
    text: "We use published nutrition information as the basis for our data.",
  },
  {
    title: "No Account Required",
    text: "Users can explore the calculator without creating an account.",
  },
  {
    title: "Regular Updates",
    text: "We review information and update the site when relevant data changes.",
  },
] as const;

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

const About = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground py-14 md:py-20">
          <div className="container max-w-4xl px-4">
            <div className="mb-4">
              <Breadcrumbs
                items={[{ label: "Home", href: "/" }, { label: "About" }]}
                tone="hero"
              />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 calculator-font leading-tight">
              About the Panda Express Nutrition Calculator
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 calculator-font leading-relaxed">
              We built a simple, free nutrition tool to make it easier to
              understand Panda Express menu nutrition, build complete meals, and
              compare calories and other nutritional values before ordering.
            </p>
          </div>
        </section>

        <div className="border-b border-border bg-muted/40">
          <div className="container max-w-3xl px-4 py-4 flex justify-center">
            <LastUpdated date={PAGE_LAST_UPDATED.about} />
          </div>
        </div>

        <div className="container max-w-3xl py-12 md:py-16 px-4 space-y-12 md:space-y-16 article-content">
          <section aria-labelledby="started-heading">
            <h2
              id="started-heading"
              className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4"
            >
              How It Started
            </h2>
            <div className="rounded-2xl border border-border/60 bg-card p-6 md:p-8 shadow-soft space-y-4">
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                The idea for Panda Express Nutrition Calculator started with a
                simple problem shared by a client.
              </p>
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                The three of us were working together on web projects when a
                client told us about a problem he regularly faced when ordering
                at Panda Express. He wanted to know the nutrition information
                for the meal he was building, but comparing different sides and
                entrées and calculating the totals manually was frustrating.
              </p>
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                We started researching the problem and looking at how the
                available nutrition information could be made easier to use.
                Instead of making people check individual items and add
                everything themselves, we decided to build an interactive
                calculator where users could select their meal and instantly see
                the combined nutrition totals.
              </p>
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                That became the starting point for Panda Express Nutrition
                Calculator.
              </p>
            </div>
          </section>

          <section aria-labelledby="grew-heading">
            <h2
              id="grew-heading"
              className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4"
            >
              From a Simple Calculator to a Complete Nutrition Resource
            </h2>
            <div className="rounded-2xl border border-border/60 bg-card p-6 md:p-8 shadow-soft space-y-4 mb-6">
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                What started as a simple meal calculator gradually grew into a
                larger resource for exploring Panda Express nutrition. We added
                individual menu-item pages, meal-building options, allergen
                information, nutrition guides, and tools for comparing different
                combinations.
              </p>
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                The goal has stayed the same: make publicly available nutrition
                information easier to explore, understand, and use.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {FEATURE_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <Link
                    key={card.title}
                    href={card.href}
                    className="bg-card rounded-2xl border border-border/60 shadow-soft p-5 hover:border-primary/40 transition-colors"
                  >
                    <Icon className="h-6 w-6 text-primary mb-3" />
                    <h3 className="text-lg font-semibold text-foreground calculator-font mb-1">
                      {card.title}
                    </h3>
                    <p className="text-sm text-muted-foreground calculator-font leading-relaxed">
                      {card.text}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="founders-heading">
            <h2
              id="founders-heading"
              className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-2 flex items-center gap-2"
            >
              <Users className="h-7 w-7 text-primary shrink-0" aria-hidden />
              Meet the Founders
            </h2>
            <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed mb-6">
              Three founders. One practical problem.
            </p>
            <div className="grid gap-4">
              {FOUNDERS.map((founder) => (
                <div
                  key={founder.name}
                  className="rounded-2xl border border-border/60 bg-card p-6 shadow-soft flex items-start gap-4"
                >
                  <div
                    className="h-14 w-14 rounded-full bg-primary/10 text-primary font-bold calculator-font flex items-center justify-center shrink-0"
                    aria-hidden
                  >
                    {initials(founder.name)}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground calculator-font">
                      {founder.name}
                    </h3>
                    <p className="text-sm font-medium text-primary calculator-font mt-0.5">
                      {founder.role}
                    </p>
                    <p className="text-muted-foreground calculator-font text-base leading-relaxed mt-2">
                      {founder.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="mission-heading">
            <h2
              id="mission-heading"
              className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 flex items-center gap-2"
            >
              <Target className="h-7 w-7 text-primary shrink-0" aria-hidden />
              Our Mission
            </h2>
            <div className="rounded-2xl border border-primary/25 bg-primary/5 p-6 md:p-8">
              <p className="text-foreground calculator-font text-base md:text-lg leading-relaxed">
                Our mission is to make Panda Express nutrition information
                easier to access and understand. We want people to be able to
                explore menu items, build meals, compare combinations, and see
                nutrition totals without manually working through spreadsheets
                or multiple pages.
              </p>
            </div>
          </section>

          <section aria-labelledby="why-exists-heading">
            <h2
              id="why-exists-heading"
              className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 flex items-center gap-2"
            >
              <HeartHandshake className="h-7 w-7 text-primary shrink-0" aria-hidden />
              Why This Website Exists
            </h2>
            <div className="space-y-4 rounded-2xl border border-border/60 bg-card p-6 md:p-8 shadow-soft">
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                Nutrition information can be difficult to compare when you are
                choosing multiple items for one meal. A side, an entrée, a
                drink, and an appetizer can all contribute to the final
                nutrition totals.
              </p>
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                We built this website to make that process simpler. Instead of
                calculating each item separately, you can use the calculator to
                build your meal and see the combined nutrition information in
                one place.
              </p>
            </div>
          </section>

          <section aria-labelledby="tools-heading">
            <h2
              id="tools-heading"
              className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-6"
            >
              What You Can Do With Our Tools
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {TOOL_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="bg-card rounded-2xl border border-border/60 shadow-soft p-5"
                  >
                    <Icon className="h-6 w-6 text-primary mb-3" />
                    <h3 className="text-lg font-semibold text-foreground calculator-font mb-1">
                      {card.title}
                    </h3>
                    <p className="text-sm text-muted-foreground calculator-font leading-relaxed">
                      {card.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="accuracy-heading">
            <h2
              id="accuracy-heading"
              className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 flex items-center gap-2"
            >
              <Database className="h-7 w-7 text-primary shrink-0" aria-hidden />
              Our Commitment to Data Accuracy & Methodology
            </h2>
            <div className="rounded-2xl border border-primary/25 bg-primary/5 p-6 md:p-8 space-y-4">
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                We use official Panda Express nutritional disclosures and published laboratory reports as the primary source for all nutritional information on this website, including calories, protein, carbohydrates, fat, sugar, sodium, and allergen tags. Read our complete verification process on the{" "}
                <Link
                  href="/data-sources"
                  className="text-primary font-semibold hover:underline"
                >
                  Data Sources
                </Link>{" "}
                page.
              </p>
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                Fast-casual recipes and supplier ingredients can evolve over time. To maintain data integrity, our research team conducts scheduled audits against newly published menu updates. We also maintain transparent methodology for portioning calculations across Bowls, Plates, Bigger Plates, and Cub Meals.
              </p>
            </div>
          </section>

          <section aria-labelledby="editorial-heading">
            <h2
              id="editorial-heading"
              className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 flex items-center gap-2"
            >
              <Shield className="h-7 w-7 text-primary shrink-0" aria-hidden />
              Editorial & Corrections Policy
            </h2>
            <div className="rounded-2xl border border-border/60 bg-card p-6 md:p-8 shadow-soft space-y-4">
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                Accuracy is our highest priority. If an ingredient, allergen, or nutritional figure on our website differs from current in-store disclosures or official releases, our editorial policy requires immediate investigation and correction within 48 hours of verification.
              </p>
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                Have you noticed a discrepancy or recipe change at your local Panda Express? We actively welcome corrections and suggestions from our community. Please reach out directly through our{" "}
                <Link
                  href="/contact"
                  className="text-primary font-semibold hover:underline"
                >
                  Contact Page
                </Link>{" "}
                so our research team can verify and publish the updated information.
              </p>
            </div>
          </section>

          <section aria-labelledby="independent-heading">
            <h2
              id="independent-heading"
              className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 flex items-center gap-2"
            >
              <Landmark className="h-7 w-7 text-primary shrink-0" aria-hidden />
              Independently Operated
            </h2>
            <div className="rounded-2xl border border-border/60 bg-card p-6 md:p-8 shadow-soft space-y-4">
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                PandaExpressNutritionCalcu.com is an independent website and is
                not affiliated with, sponsored by, or endorsed by Panda Express
                or Panda Restaurant Group, Inc.
              </p>
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                We use publicly available nutrition information to create tools
                that make it easier to explore and calculate meal nutrition. See
                our full{" "}
                <Link
                  href="/disclaimer"
                  className="text-primary font-semibold hover:underline"
                >
                  Disclaimer
                </Link>
                .
              </p>
            </div>
          </section>

          <section aria-labelledby="transparency-heading">
            <h2
              id="transparency-heading"
              className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-6 flex items-center gap-2"
            >
              <Sparkles className="h-7 w-7 text-primary shrink-0" aria-hidden />
              Our Approach to Transparency
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {TRANSPARENCY_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="bg-card rounded-2xl border border-border/60 shadow-soft p-5"
                >
                  <h3 className="text-lg font-semibold text-foreground calculator-font mb-1">
                    {card.title}
                  </h3>
                  <p className="text-sm text-muted-foreground calculator-font leading-relaxed">
                    {card.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="contact-heading"
            className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 p-6 md:p-8"
          >
            <h2
              id="contact-heading"
              className="text-xl md:text-2xl font-bold text-foreground calculator-font mb-3 flex items-center gap-2"
            >
              <Mail className="h-6 w-6 text-primary shrink-0" aria-hidden />
              Have a Correction or Question?
            </h2>
            <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed mb-4">
              Found outdated nutrition information, a menu change, or an issue
              with the calculator? Let us know. We review feedback and
              investigate reported discrepancies so we can keep the website
              useful and accurate.
            </p>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ size: "lg" }),
                "calculator-font gap-2",
              )}
            >
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </section>
        </div>
        <PageFaqSection items={ABOUT_FAQS} className="pb-16" />
      </main>

      <Footer />
    </div>
  );
};

export default About;
