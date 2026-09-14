import React from "react";
import { ShieldCheck, Database, CheckCircle2, AlertCircle } from "lucide-react";

export const AccuracySection: React.FC = () => {
  return (
    <section
      id="how-accurate-is-this-data"
      className="bg-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-soft scroll-mt-20"
      aria-labelledby="accuracy-heading"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
          <ShieldCheck className="w-4 h-4" />
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
          Data Integrity & E-E-A-T Standards
        </span>
      </div>

      <h2
        id="accuracy-heading"
        className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-4"
      >
        How Accurate Is This Nutrition Data?
      </h2>

      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
        Transparency and scientific accuracy are our top priorities. Every nutritional metric in this Protein Calculator is drawn directly from verified government databases and official restaurant laboratory disclosures.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
        {/* Source 1: USDA */}
        <div className="p-5 rounded-xl border border-border/60 bg-muted/20 space-y-2.5">
          <div className="flex items-center gap-2 font-bold text-foreground text-base">
            <Database className="w-4 h-4 text-primary" />
            USDA FoodData Central
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Nutritional metrics for common dietary staples — including skinless cooked chicken breast, large whole eggs, salmon, lentils, oats, and tofu — are sourced from the USDA FoodData Central Standard Reference Legacy release. Values are calculated per 100 grams of edible portion to eliminate brand variance.
          </p>
        </div>

        {/* Source 2: Panda Express Disclosures */}
        <div className="p-5 rounded-xl border border-border/60 bg-muted/20 space-y-2.5">
          <div className="flex items-center gap-2 font-bold text-foreground text-base">
            <ShieldCheck className="w-4 h-4 text-amber-500" />
            Panda Express Official Disclosures
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Data for all Panda Express menu items (e.g. Grilled Teriyaki Chicken, String Bean Chicken Breast, Super Greens) reflects the brand&apos;s latest published corporate nutrition tables, standard serving portion weights, and laboratory-verified macronutrient breakdowns.
          </p>
        </div>
      </div>

      {/* Cooking Nuances Alert */}
      <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 flex items-start gap-3 text-xs sm:text-sm">
        <AlertCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold text-foreground">
            A Note on Raw vs. Cooked Weights:
          </span>
          <p className="text-muted-foreground leading-relaxed">
            Meat and poultry lose approximately 20% to 25% of their water weight during roasting or grilling. As moisture evaporates, the protein concentration per 100 grams increases (e.g., raw chicken breast yields ~22.5g protein per 100g, while cooked boneless chicken breast yields ~31g protein per 100g). Our tool differentiates between raw and cooked states so you always get precise numbers.
          </p>
        </div>
      </div>
    </section>
  );
};
