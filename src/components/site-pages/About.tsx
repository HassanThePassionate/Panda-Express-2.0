import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  Database,
  HeartHandshake,
  Sparkles,
  AlertTriangle,
  Mail,
} from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground py-14 md:py-20">
          <div className="container max-w-4xl">
            <p className="text-sm font-medium uppercase tracking-wide text-primary-foreground/80 calculator-font mb-3">
              Transparency &amp; trust
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 calculator-font leading-tight">
              About the Panda Express Nutrition Calculator
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 calculator-font leading-relaxed">
              We built a fast, honest place to plan your bowl, plate, or bigger
              plate before you order—so you can see calories, macros, and
              allergen flags without digging through PDFs on a tiny screen.
            </p>
          </div>
        </section>

        <div className="container max-w-3xl py-12 md:py-16 space-y-12 md:space-y-16">
          <section aria-labelledby="who-we-are-heading">
            <h2
              id="who-we-are-heading"
              className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4"
            >
              Who we are
            </h2>
            <div className="rounded-2xl border border-border/60 bg-card p-6 md:p-8 shadow-soft">
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                We are a small, independent team of builders and nutrition
                enthusiasts who use Panda Express the same way you do: on busy
                weeknights, after practice, or when we want something hot and
                filling without guessing whether we are still inside our calorie
                budget. We publish{" "}
                <Link
                  href="/"
                  className="font-semibold text-primary hover:underline"
                >
                  PandaExpressNutritionCalcu.com
                </Link>{" "}
                so you can stack entrées and sides, watch totals update
                instantly, and walk into the restaurant—or open the delivery
                app—with a plan you trust. We write in plain language, we ship
                improvements when menus change, and we treat your time as
                valuable: no clutter, no account wall, and no mystery about
                where the numbers come from.
              </p>
            </div>
          </section>

          <section aria-labelledby="data-source-heading">
            <h2
              id="data-source-heading"
              className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 flex items-center gap-2"
            >
              <Database className="h-7 w-7 text-primary shrink-0" aria-hidden />
              Our data source
            </h2>
            <div className="rounded-2xl border border-primary/25 bg-primary/5 p-6 md:p-8">
              <p className="text-foreground calculator-font text-base md:text-lg leading-relaxed font-medium">
                All nutrition data comes directly from official Panda Express
                nutritional information, updated for 2026.
              </p>
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed mt-4">
                When Panda Express revises recipes, serving sizes, or sodium
                levels, we align our calculator and supporting guides with those
                published figures so you are not relying on crowd-sourced guesses
                or outdated screenshots. If you ever spot a mismatch between our
                tool and the latest company nutrition PDF, tell us through the{" "}
                <Link href="/contact" className="text-primary font-semibold hover:underline">
                  contact page
                </Link>{" "}
                and we will investigate and correct it.
              </p>
            </div>
          </section>

          <section aria-labelledby="why-built-heading">
            <h2
              id="why-built-heading"
              className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 flex items-center gap-2"
            >
              <HeartHandshake className="h-7 w-7 text-primary shrink-0" aria-hidden />
              Why we built this
            </h2>
            <div className="space-y-5 rounded-2xl border border-border/60 bg-card p-6 md:p-8 shadow-soft">
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                You told us—through comments, emails, and search queries—that
                the hardest part of eating at Panda Express is not finding the
                menu; it is comparing two entrées under time pressure, or
                helping a family member avoid a specific allergen while still
                building a meal everyone will actually eat. Restaurant apps
                rarely let you experiment with combinations, and static PDFs
                do not behave well on phones. We built this calculator because
                we wanted one trustworthy surface where you could answer the
                questions you already ask in line: How much sodium am I adding
                if I upgrade the side? Is there a lower-calorie swap that still
                feels like a treat? What happens to protein if I double the
                veggies?
              </p>
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                Every improvement since launch has come from real ordering
                scenarios: meal prep on Sunday night, parents juggling Cub Meals,
                athletes dialing in macros, and travelers who need a quick
                snapshot before they grab takeout. We obsess over clarity—large
                type, readable tables, and filters that stay out of your way—
                because nutrition tools only help when you actually use them.
                If this site saves you one regretful order or one confusing
                moment at the register, we consider that a win worth maintaining
                for years to come.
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
                  You can explore the full menu, run unlimited meal combinations,
                  and read our nutrition guides without paying a subscription or
                  unlocking &quot;premium&quot; rows.
                </li>
                <li>
                  <span className="font-semibold text-foreground">No signup.</span>{" "}
                  We do not force you to create an account or hand over personal
                  data just to see calories and macros—open the page and start
                  planning.
                </li>
                <li>
                  <span className="font-semibold text-foreground">Allergen tags.</span>{" "}
                  We surface major allergen context alongside items so you can
                  filter and compare more safely, then double-check with official
                  allergen documentation before you order.
                </li>
                <li>
                  <span className="font-semibold text-foreground">Mobile-friendly.</span>{" "}
                  The layout is tuned for thumbs, small screens, and spotty
                  connections so you can adjust your meal in the parking lot or
                  on the couch without pinching and zooming a PDF.
                </li>
              </ul>
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed mt-6">
                Together, those choices keep the experience fast and respectful:
                you stay in control, and we stay focused on accurate math and
                helpful context instead of growth hacks.
              </p>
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
                Group, Inc.
              </p>
              <p className="text-muted-foreground calculator-font text-sm md:text-base leading-relaxed mt-4">
                Nutrition values can vary by location, recipe tweaks, and portion
                practices. Use this calculator for planning and education, not
                as a substitute for medical advice or official allergen
                confirmations from the restaurant when your health is on the line.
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
