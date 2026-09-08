import React from "react";
import Link from "next/link";
import { BookOpen, CheckCircle2, FileText, ExternalLink, Award } from "lucide-react";

export const MethodologySection: React.FC = () => {
  return (
    <section
      id="methodology"
      className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20"
      aria-labelledby="methodology-heading"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
          <BookOpen className="w-4 h-4" />
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-primary calculator-font">
          Scientific Methodology & E-E-A-T Basis
        </span>
      </div>

      <h2
        id="methodology-heading"
        className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
      >
        How This Protein Calculator Is Calculated
      </h2>

      <p className="text-muted-foreground leading-relaxed text-base mb-6">
        Most generic online calculators produce a single, overly specific number (like 143.7 grams) that creates false precision. In peer-reviewed sports nutrition science, dietary protein requirements are universally expressed as a <strong>range in grams per kilogram of body weight per day (g/kg/day)</strong>. Our calculator applies the definitive consensus benchmarks established by the International Society of Sports Nutrition (ISSN) and standard Recommended Dietary Allowance (RDA) guidelines.
      </p>

      {/* 3 Step Process Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        <div className="bg-muted/20 border border-border/60 rounded-xl p-5">
          <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center mb-3">
            1
          </div>
          <h3 className="font-bold text-foreground text-sm calculator-font mb-2">
            Unit Standardized Weight
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Your body weight is converted to metric kilograms (1 lb = 0.4536 kg). When body fat percentage is supplied, we calculate your Lean Body Mass (LBM = weight × (1 − body fat %)) to avoid overestimating needs for higher body fat percentages.
          </p>
        </div>

        <div className="bg-muted/20 border border-border/60 rounded-xl p-5">
          <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center mb-3">
            2
          </div>
          <h3 className="font-bold text-foreground text-sm calculator-font mb-2">
            Goal-Specific ISSN Multipliers
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Your weight (or lean mass) is multiplied by target ranges: 0.8–1.0 g/kg for general health, 1.2–1.6 g/kg for active maintenance, 1.6–2.2 g/kg for hypertrophy, and 1.8–2.4 g/kg for fat loss during energy deficits.
          </p>
        </div>

        <div className="bg-muted/20 border border-border/60 rounded-xl p-5">
          <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center mb-3">
            3
          </div>
          <h3 className="font-bold text-foreground text-sm calculator-font mb-2">
            Per-Meal Distribution
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Daily totals are divided across an average of 3.5 meals (3 to 4 eating opportunities). Research demonstrates that spreading 25g–45g of high-quality protein evenly triggers optimal muscle protein synthesis (the leucine threshold).
          </p>
        </div>
      </div>

      {/* Formal Citation Box (E-E-A-T Anchor) */}
      <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 md:p-6">
        <div className="flex items-start gap-3">
          <Award className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-foreground calculator-font">
              Primary Academic Sources & Peer-Reviewed Consensus
            </h4>
            <ul className="space-y-2 text-xs text-muted-foreground leading-relaxed">
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong>ISSN Position Stand on Protein and Exercise:</strong> Jäger, R., Kerksick, C.M., Campbell, B.I., et al. (2017). <em>Journal of the International Society of Sports Nutrition</em>, 14(20). Confirms that an overall daily intake in the range of 1.4–2.0 g/kg/day is optimal for most exercising individuals, and up to 2.4 g/kg/day is safe and beneficial during hypocaloric fat-loss phases.
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Institute of Medicine (IOM) Dietary Reference Intakes:</strong> Establishes the baseline RDA of 0.8 g/kg/day for healthy sedentary adults to prevent deficiency, with an Acceptable Macronutrient Distribution Range (AMDR) of 10% to 35% of total daily energy intake.
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong>PROT-AGE Study Group Recommendations for Older Adults:</strong> Bauer, J., Biolo, G., Cederholm, T., et al. (2013). Recommends 1.0–1.2 g/kg/day for individuals aged 65 and older to overcome anabolic resistance and preserve functional independence.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
