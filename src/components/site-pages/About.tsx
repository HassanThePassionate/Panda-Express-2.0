import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LastUpdated } from "@/components/layout/LastUpdated";
import {
  Database,
  HeartHandshake,
  Sparkles,
  AlertTriangle,
  Mail,
  Target,
  Users,
} from "lucide-react";
import { PAGE_LAST_UPDATED } from "@/lib/site-config";
import { AuthorCard } from "@/components/layout/AuthorCard";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground py-14 md:py-20">
          <div className="container max-w-4xl px-4">
            <div className="mb-4">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "About" },
                ]}
                tone="hero"
              />
            </div>
            <p className="text-sm font-medium uppercase tracking-wide text-primary-foreground/80 calculator-font mb-3">
              Transparency &amp; trust
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 calculator-font leading-tight">
              About the Panda Express Nutrition Calculator
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 calculator-font leading-relaxed">
              We built a fast, honest place to plan your bowl, plate, or bigger
              plate before you order so you can see calories, macros, and
              allergen flags without digging through PDFs on a tiny screen.
            </p>
          </div>
        </section>

        <div className="border-b border-border bg-muted/40">
          <div className="container max-w-3xl px-4 py-4 flex justify-center">
            <LastUpdated date={PAGE_LAST_UPDATED.about} />
          </div>
        </div>

        <div className="container max-w-3xl py-12 md:py-16 px-4 space-y-12 md:space-y-16 article-content">
          <section aria-labelledby="author-heading">
            <h2
              id="author-heading"
              className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 flex items-center gap-2"
            >
              <Users className="h-7 w-7 text-primary shrink-0" aria-hidden />
              Meet the author
            </h2>
            <AuthorCard variant="featured" />
          </section>

          <section aria-labelledby="mission-heading">
            <h2
              id="mission-heading"
              className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 flex items-center gap-2"
            >
              <Target className="h-7 w-7 text-primary shrink-0" aria-hidden />
              Our mission
            </h2>
            <div className="rounded-2xl border border-primary/25 bg-primary/5 p-6 md:p-8">
              <p className="text-foreground calculator-font text-base md:text-lg leading-relaxed font-medium">
                Make Panda Express nutrition simple, accurate, and free for
                everyone who wants to eat with confidence.
              </p>
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed mt-4">
                We believe you should not need a spreadsheet or a paid app to
                understand what is in your meal. Our mission is to give you
                official data in a format that works on any device, updated
                when menus change, with clear guidance when numbers alone are
                not enough.
              </p>
            </div>
          </section>

          <section aria-labelledby="who-built-heading">
            <h2
              id="who-built-heading"
              className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 flex items-center gap-2"
            >
              <Users className="h-7 w-7 text-primary shrink-0" aria-hidden />
              Who built this
            </h2>
            <div className="rounded-2xl border border-border/60 bg-card p-6 md:p-8 shadow-soft">
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                PandaExpressNutritionCalcu.com is maintained by a small,
                independent team of developers and nutrition enthusiasts. We are
                not employees of Panda Express. We use the restaurant the same
                way you do: on busy weeknights, after practice, or when we want
                something hot and filling without guessing whether we are still
                inside our calorie budget.
              </p>
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed mt-4">
                The site is published at{" "}
                <Link href="/" className="font-semibold text-primary hover:underline">
                  PandaExpressNutritionCalcu.com
                </Link>
                . We write in plain language, ship improvements when menus
                change, and treat your time as valuable: no clutter, no account
                wall, and no mystery about where the numbers come from.
              </p>
            </div>
          </section>

          <section aria-labelledby="why-exists-heading">
            <h2
              id="why-exists-heading"
              className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 flex items-center gap-2"
            >
              <HeartHandshake className="h-7 w-7 text-primary shrink-0" aria-hidden />
              Why this website exists
            </h2>
            <div className="space-y-5 rounded-2xl border border-border/60 bg-card p-6 md:p-8 shadow-soft">
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                The hardest part of eating at Panda Express is not finding the
                menu. It is comparing two entrées under time pressure, or
                helping a family member avoid a specific allergen while still
                building a meal everyone will actually eat. Restaurant apps
                rarely let you experiment with combinations, and static PDFs
                do not behave well on phones.
              </p>
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                We built this calculator because we wanted one trustworthy
                surface where you could answer the questions you already ask in
                line: How much sodium am I adding if I upgrade the side? Is
                there a lower calorie swap that still feels like a treat? What
                happens to protein if I double the veggies?
              </p>
            </div>
          </section>

          <section aria-labelledby="accuracy-heading">
            <h2
              id="accuracy-heading"
              className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 flex items-center gap-2"
            >
              <Database className="h-7 w-7 text-primary shrink-0" aria-hidden />
              Commitment to accuracy
            </h2>
            <div className="rounded-2xl border border-primary/25 bg-primary/5 p-6 md:p-8">
              <p className="text-foreground calculator-font text-base md:text-lg leading-relaxed font-medium">
                All nutrition data comes directly from official Panda Express
                nutritional information, reviewed and updated regularly.
              </p>
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed mt-4">
                When Panda Express revises recipes, serving sizes, or sodium
                levels, we align our calculator and supporting guides with those
                published figures. Read our full process on the{" "}
                <Link href="/editorial-policy" className="text-primary font-semibold hover:underline">
                  Editorial Policy
                </Link>{" "}
                and{" "}
                <Link href="/data-sources" className="text-primary font-semibold hover:underline">
                  Data Sources
                </Link>{" "}
                pages. If you spot a mismatch, tell us through the{" "}
                <Link href="/contact" className="text-primary font-semibold hover:underline">
                  contact page
                </Link>{" "}
                and we will investigate.
              </p>
            </div>
          </section>

          <section aria-labelledby="different-heading">
            <h2
              id="different-heading"
              className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 flex items-center gap-2"
            >
              <Sparkles className="h-7 w-7 text-primary shrink-0" aria-hidden />
              What makes us different
            </h2>
            <div className="rounded-2xl border border-border/60 bg-card p-6 md:p-8 shadow-soft">
              <ul className="list-disc pl-6 space-y-3 text-muted-foreground calculator-font text-base md:text-lg leading-relaxed marker:text-primary">
                <li>
                  <span className="font-semibold text-foreground">Free.</span>{" "}
                  Explore the full menu, run unlimited meal combinations, and
                  read our nutrition guides without a subscription.
                </li>
                <li>
                  <span className="font-semibold text-foreground">No signup.</span>{" "}
                  No account or personal data required to see calories and macros.
                </li>
                <li>
                  <span className="font-semibold text-foreground">Allergen tags.</span>{" "}
                  Major allergen context alongside items so you can filter and
                  compare more safely.
                </li>
                <li>
                  <span className="font-semibold text-foreground">Mobile friendly.</span>{" "}
                  Tuned for thumbs, small screens, and spotty connections.
                </li>
              </ul>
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
              Get in touch
            </h2>
            <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
              Spotted a menu change or want to suggest a guide topic? Visit our{" "}
              <Link href="/contact" className="text-primary font-semibold hover:underline">
                contact page
              </Link>{" "}
              and we will read every thoughtful message.
            </p>
          </section>

          <section aria-labelledby="disclaimer-heading">
            <h2
              id="disclaimer-heading"
              className="text-xl md:text-2xl font-bold text-foreground calculator-font mb-3 flex items-center gap-2"
            >
              <AlertTriangle className="h-6 w-6 text-amber-600 shrink-0" aria-hidden />
              Disclaimer
            </h2>
            <div className="rounded-2xl border border-border/60 bg-muted/40 p-6 md:p-8">
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed font-medium">
                This site is not affiliated with Panda Express or Panda Restaurant
                Group, Inc. See our full{" "}
                <Link href="/disclaimer" className="text-primary font-semibold hover:underline">
                  Disclaimer
                </Link>
                .
              </p>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
