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
            Nutrition Calculator
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3 calculator-font">
            Build Your Meal & Calculate Calories
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto calculator-font mb-6">
            Build your own meal by selecting the ingredients you enjoy and instantly see the total calorie count. Choose individual foods, adjust the portions, and understand how each ingredient contributes to your meal. This makes it easier to plan balanced meals, keep track of what you eat, and make more informed food choices without complicated calculations.
          </p>
          <Link
            href="/meal-builder"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "calculator-font gap-2 rounded-full",
            )}
          >
            <UtensilsCrossed className="h-4 w-4" />
            Build a full tray — sides + entrées combined
          </Link>
          <Link
            href="/guides/panda-express-cub-meal-calculator"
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
