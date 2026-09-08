import React from "react";
import { Users, Dumbbell, Flame, Heart, Activity, ShieldCheck } from "lucide-react";

export const ProteinNeedsByGoal: React.FC = () => {
  return (
    <section
      id="protein-needs-by-goal"
      className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20"
      aria-labelledby="protein-needs-heading"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
          <Users className="w-4 h-4" />
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-primary calculator-font">
          Comprehensive Guide
        </span>
      </div>

      <h2
        id="protein-needs-heading"
        className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
      >
        How Much Protein Do Different People Need?
      </h2>

      <p className="text-muted-foreground leading-relaxed text-base mb-6">
        Daily protein requirements vary considerably depending on lifestyle, physical demands, age, and energy balance. Below is a comprehensive breakdown of how nutritional needs shift across different populations and fitness objectives.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Sedentary */}
        <div className="rounded-xl border border-border/60 bg-muted/20 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Heart className="w-4 h-4 text-rose-500" />
              <h3 className="font-bold text-foreground calculator-font text-base">
                Sedentary & General Health
              </h3>
            </div>
            <span className="text-xs font-semibold text-primary block mb-2">
              0.8 – 1.0 g/kg (0.36 – 0.45 g/lb)
            </span>
            <p className="text-xs text-muted-foreground leading-relaxed">
              For adults with desk jobs and minimal physical exertion, 0.8 g/kg prevents deficiency and supports organ function and turnover of enzymes. Aiming closer to 1.0 g/kg provides a comfortable safety buffer for immune resilience.
            </p>
          </div>
        </div>

        {/* Active & Maintenance */}
        <div className="rounded-xl border border-border/60 bg-muted/20 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-4 h-4 text-blue-500" />
              <h3 className="font-bold text-foreground calculator-font text-base">
                Active / Maintenance
              </h3>
            </div>
            <span className="text-xs font-semibold text-primary block mb-2">
              1.2 – 1.6 g/kg (0.55 – 0.73 g/lb)
            </span>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Recreational exercisers who run, lift casually, or take fitness classes 3–4 times weekly experience increased turnover of muscle tissue. Intake of 1.2–1.6 g/kg accelerates systemic recovery without demanding extreme meal scheduling.
            </p>
          </div>
        </div>

        {/* Muscle Building */}
        <div className="rounded-xl border border-border/60 bg-muted/20 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Dumbbell className="w-4 h-4 text-emerald-500" />
              <h3 className="font-bold text-foreground calculator-font text-base">
                Muscle Building (Hypertrophy)
              </h3>
            </div>
            <span className="text-xs font-semibold text-primary block mb-2">
              1.6 – 2.2 g/kg (0.73 – 1.0 g/lb)
            </span>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Weightlifters and athletes seeking hypertrophy require elevated amino acid availability. Meta-analyses by Morton et al. indicate that muscle protein synthesis plateaus around 1.62 g/kg, with 2.2 g/kg providing an upper confidence limit for peak gains.
            </p>
          </div>
        </div>

        {/* Fat Loss */}
        <div className="rounded-xl border border-border/60 bg-muted/20 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Flame className="w-4 h-4 text-amber-500" />
              <h3 className="font-bold text-foreground calculator-font text-base">
                Fat Loss (Preserve Muscle)
              </h3>
            </div>
            <span className="text-xs font-semibold text-primary block mb-2">
              1.8 – 2.4 g/kg (0.82 – 1.1 g/lb)
            </span>
            <p className="text-xs text-muted-foreground leading-relaxed">
              During a hypocaloric diet, your body risks converting skeletal muscle into glucose. Elevating intake to 1.8–2.4 g/kg spares lean mass, increases dietary thermogenesis, and suppresses hunger hormones like ghrelin during fat-cutting cycles.
            </p>
          </div>
        </div>

        {/* Endurance Athletes */}
        <div className="rounded-xl border border-border/60 bg-muted/20 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-4 h-4 text-purple-500" />
              <h3 className="font-bold text-foreground calculator-font text-base">
                Endurance Athletes
              </h3>
            </div>
            <span className="text-xs font-semibold text-primary block mb-2">
              1.2 – 2.4 g/kg (0.55 – 1.1 g/lb)
            </span>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Distance runners, cyclists, and triathletes oxidize branched-chain amino acids for energy during long-duration endurance bouts. Consuming up to 2.4 g/kg during high-mileage blocks mitigates excessive muscle breakdown.
            </p>
          </div>
        </div>

        {/* Older Adults 65+ */}
        <div className="rounded-xl border border-border/60 bg-muted/20 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck className="w-4 h-4 text-teal-500" />
              <h3 className="font-bold text-foreground calculator-font text-base">
                Older Adults (Age 65+)
              </h3>
            </div>
            <span className="text-xs font-semibold text-primary block mb-2">
              1.0 – 1.2 g/kg (0.45 – 0.55 g/lb)
            </span>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Aging is accompanied by &ldquo;anabolic resistance,&rdquo; where muscles become less sensitive to circulating amino acids. Research shows that older adults need at least 1.0–1.2 g/kg alongside 30g+ per meal to stave off sarcopenia and bone density loss.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
