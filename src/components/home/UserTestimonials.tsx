import Link from "next/link";
import Image from "next/image";
import { MessageCircle, Star, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    name: "Eymen",
    avatar: "/reviews/eymen.png",
    quote:
      "Finally a nutrition calculator that actually works on my phone without making me sign up. The allergen filters are a nice touch, saved me a headache at the lunch counter.",
    highlight: "mobile",
  },
  {
    name: "İkra Tekmen",
    avatar: "/reviews/ikra-tekmen.png",
    quote:
      "This is a great tool for anyone watching their macros. One thing that would make it even better is a meal builder where you can add multiple sides and entrees together to see the full nutritional breakdown for a whole tray, not just individual items.",
    highlight: "meal-builder",
  },
  {
    name: "Ferdi",
    avatar: "/reviews/ferdi.png",
    quote:
      "Love how quick this is to use, no account needed is huge. One thing that would make it even better is letting me build a meal by combining multiple dishes and see the totals for the whole plate, since I usually order an entree with a side.",
    highlight: "meal-builder",
  },
];

export function UserTestimonials() {
  return (
    <section className="w-full" aria-labelledby="user-testimonials-heading">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 calculator-font">
          <MessageCircle className="h-4 w-4" aria-hidden />
          What Users Are Saying
        </div>
        <h2
          id="user-testimonials-heading"
          className="text-3xl md:text-4xl font-bold text-foreground mb-3 calculator-font"
        >
          Real Feedback From Our Community
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto calculator-font">
        We listen to what you need. Based on recent requests, our full tray meal builder is now available to make meal planning easier. Build your order by combining sides and entrées, then view the complete nutrition totals in one place. Try the meal builder below and create a combination that works for you.

        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5 md:gap-6 mb-8">
        {testimonials.map((t) => (
          <article
            key={t.name}
            className="bg-card rounded-2xl border border-border/60 shadow-soft p-5 md:p-6 flex flex-col"
          >
            <div className="flex items-center gap-1 mb-3" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-amber-400 text-amber-400"
                />
              ))}
            </div>
            <blockquote className="text-sm md:text-base text-muted-foreground calculator-font leading-relaxed flex-1">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <footer className="mt-4 pt-4 border-t border-border/40 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Image
                  src={t.avatar}
                  alt={`${t.name} profile photo`}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full object-cover border border-border/60 shrink-0"
                />
                <p className="text-sm font-semibold text-foreground calculator-font truncate">
                  {t.name}
                </p>
              </div>
              {t.highlight === "meal-builder" && (
                <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-full bg-emerald-500/15 text-emerald-700 calculator-font whitespace-nowrap shrink-0">
                  Now available
                </span>
              )}
            </footer>
          </article>
        ))}
      </div>

      <div className="text-center">
        <Link
          href="/meal-builder"
          className={cn(
            buttonVariants({ size: "lg" }),
            "rounded-xl h-14 px-8 text-base font-semibold calculator-font gap-2",
          )}
        >
          Try the Meal Builder
          <ArrowRight className="h-4 w-4" />
        </Link>
        <p className="text-xs text-muted-foreground mt-3 calculator-font max-w-[600px] mx-auto">
        Combine your favorite sides and entrées to create a bowl, plate, bigger plate, family tray, or another meal combination that fits your preferences. See the combined nutrition information for your selections in one place, including calories, protein, carbs, fat, and sugar. No sign-up or account is required, so you can build and compare different meals quickly and easily.
        </p>
      </div>
    </section>
  );
}
