import React from "react";
import { Utensils, CheckCircle2 } from "lucide-react";

export const HighProteinContentSection: React.FC = () => {
  return (
    <section
      id="high-protein-foods-guide"
      className="bg-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-soft scroll-mt-20"
      aria-labelledby="high-protein-heading"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
          <Utensils className="w-4 h-4" />
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
          Dietary Planning Guide
        </span>
      </div>

      <h2
        id="high-protein-heading"
        className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-4"
      >
        High-Protein Foods to Add to Your Diet
      </h2>

      <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
        <p>
          Protein is the primary macronutrient responsible for repairing muscle tissue, synthesizing essential hormones and neurotransmitters, and promoting long-lasting satiety. Whether your objective is gaining lean muscle or staying in a calorie deficit for fat loss, prioritizing protein-dense whole foods ensures you hit your daily goals without consuming excessive unwanted calories.
        </p>

        <p>
          The most bioavailable protein sources are complete proteins that provide all nine essential amino acids in optimal ratios. Lean poultry like roasted chicken breast (31g protein per 100g) and wild-caught salmon (25g protein per 100g) offer outstanding protein-to-calorie density, supplying rich amounts of branched-chain amino acids (BCAAs)—especially leucine—which triggers muscle protein synthesis.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-2">
          <div className="p-4 rounded-xl bg-muted/30 border border-border/60">
            <h4 className="font-bold text-foreground text-sm mb-1.5 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              Lean Animal Proteins
            </h4>
            <p className="text-xs text-muted-foreground leading-normal">
              Cooked skinless chicken breast, 93/7 lean ground turkey, canned tuna, and sirloin steak provide roughly 26g to 31g of protein per 100g serving with virtually zero carbohydrates.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-muted/30 border border-border/60">
            <h4 className="font-bold text-foreground text-sm mb-1.5 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              Dairy & Eggs
            </h4>
            <p className="text-xs text-muted-foreground leading-normal">
              Plain 0% nonfat Greek yogurt (10g protein/100g), low-fat cottage cheese (12g protein/100g), and liquid egg whites offer slow-digesting casein and albumin protein for lasting fullness.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-muted/30 border border-border/60">
            <h4 className="font-bold text-foreground text-sm mb-1.5 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              Plant-Based Powerhouses
            </h4>
            <p className="text-xs text-muted-foreground leading-normal">
              Extra firm tofu (10g/100g), steamed tempeh (20g/100g), edamame, and boiled lentils deliver complete plant amino acid profiles alongside prebiotic fiber and micronutrients.
            </p>
          </div>
        </div>

        <p>
          When dining out or eating convenience meals, strategic pairing is key. For instance, pairing a high-protein Panda Express entree like <strong>Grilled Teriyaki Chicken (36g protein)</strong> or <strong>String Bean Chicken Breast (14g protein)</strong> with <strong>Super Greens</strong> instead of heavy fried sides allows you to secure over 40 grams of quality protein in a single satisfying, nutrient-dense meal.
        </p>
      </div>
    </section>
  );
};
