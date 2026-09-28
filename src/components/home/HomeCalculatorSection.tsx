import { Calculator, UtensilsCrossed } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
};

/**
 * Server-rendered shell for #calculator: anchor target + headings/copy for crawlers.
 * Interactive UI is passed as `children` (client component).
 */
export function HomeCalculatorSection({ children }: Props) {
  return (
    <section
      id="calculator"
      className="py-8 md:py-16 bg-gradient-to-br from-background via-muted/30 to-background scroll-mt-20 pb-20 md:pb-16"
    >
      <div className="container px-3 md:px-4 lg:px-6">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 calculator-font">
            <Calculator className="h-4 w-4" aria-hidden />
            Panda Express Calories & Nutrition Calculator
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3 calculator-font">
            Build Your Panda Express Meal & See Total Calories and Macros
          </h2>
          <div className="text-muted-foreground max-w-2xl mx-auto calculator-font mb-6 space-y-2">
            <p>
              Select the Panda Express menu items you want to order and instantly
              see the combined calories and nutrition for your meal.
            </p>
            <p>
              Add entrées, sides, drinks, sauces, and extras to calculate total
              calories, protein, carbohydrates, fat, sugar, and sodium. You can
              also compare different Bowl, Plate, Bigger Plate, Cub Meal, or
              custom meal combinations before ordering.
            </p>
          </div>
          <Link
            href="/meal-builder"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "calculator-font gap-2 rounded-full",
            )}
          >
            <UtensilsCrossed className="h-4 w-4" />
            Panda Express Meal Builder
          </Link>
          <Link
            href="/panda-express-cub-meal-calculator"
            className="ml-2 text-sm text-primary hover:underline calculator-font"
          >
            Open the Cub Meal calculator
          </Link>
        </div>
        {children}
      </div>
    </section>
  );
}
