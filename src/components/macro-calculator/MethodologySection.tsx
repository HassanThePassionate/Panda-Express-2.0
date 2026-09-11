import React from "react";
import { BookOpen, Calculator, Flame, Dumbbell, HeartPulse, CheckCircle2, Award } from "lucide-react";

export const MethodologySection: React.FC = () => {
  return (
    <section
      id="how-this-is-calculated"
      className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20 space-y-10"
      aria-labelledby="methodology-heading"
    >
      {/* Part 1: How Does Our Macro Calculator Work? */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Calculator className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary calculator-font">
            Algorithmic Process
          </span>
        </div>

        <h2
          id="methodology-heading"
          className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
        >
          How Does Our Macro Calculator Work?
        </h2>

        <p className="text-muted-foreground leading-relaxed text-base mb-4">
          Our macro calculator works by analyzing your personal information, daily activity level, and fitness goals to estimate your ideal intake of protein, carbohydrates, and fats. Instead of using general recommendations, the calculator creates a personalized macro target based on how much energy your body needs each day.
        </p>

        <p className="text-muted-foreground leading-relaxed text-base mb-6">
          To calculate your daily macros, the tool first estimates your Basal Metabolic Rate (BMR), which represents the calories your body needs while resting. It then adjusts this number using your activity level to calculate your Total Daily Energy Expenditure (TDEE). After determining your daily calorie needs, the calculator divides those calories into the right balance of protein, carbohydrates, and fats according to your selected goal. This helps you create a nutrition plan that supports fat loss, muscle growth, athletic performance, or weight maintenance.
        </p>

        {/* 4-Step Process Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-2">
          {/* Step 1 */}
          <div className="bg-muted/20 border border-border/70 rounded-xl p-4 flex flex-col justify-between">
            <div>
              <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center mb-3">
                1
              </div>
              <h3 className="font-bold text-foreground text-sm calculator-font mb-2">
                Step 1: Enter Your Personal Information
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                The calculator uses basic details to understand your body’s energy requirements. You provide information such as:
              </p>
              <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                <li>Age</li>
                <li>Body weight</li>
                <li>Height</li>
                <li>Biological sex</li>
                <li>Activity level</li>
              </ul>
            </div>
            <p className="text-[11px] text-primary/90 mt-3 font-medium">
              Creates an accurate baseline energy estimate.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-muted/20 border border-border/70 rounded-xl p-4 flex flex-col justify-between">
            <div>
              <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center mb-3">
                2
              </div>
              <h3 className="font-bold text-foreground text-sm calculator-font mb-2">
                Step 2: Select Your Fitness Goal
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                Your goal affects how your calories and macros are calculated:
              </p>
              <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                <li><strong>Weight loss:</strong> Calorie deficit to burn body fat</li>
                <li><strong>Weight maintenance:</strong> Balances energy intake</li>
                <li><strong>Muscle gain:</strong> Calorie surplus to fuel hypertrophy</li>
              </ul>
            </div>
            <p className="text-[11px] text-primary/90 mt-3 font-medium">
              Calorie intake aligns directly with your objective.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-muted/20 border border-border/70 rounded-xl p-4 flex flex-col justify-between">
            <div>
              <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center mb-3">
                3
              </div>
              <h3 className="font-bold text-foreground text-sm calculator-font mb-2">
                Step 3: Calculate Your Daily Calories
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                The calculator uses your BMR and activity level to estimate your TDEE. Your TDEE represents the total calories your body burns throughout the day, including movement, exercise, and normal bodily functions.
              </p>
            </div>
            <p className="text-[11px] text-primary/90 mt-3 font-medium">
              BMR × Physical Activity Factor = TDEE.
            </p>
          </div>

          {/* Step 4 */}
          <div className="bg-muted/20 border border-border/70 rounded-xl p-4 flex flex-col justify-between">
            <div>
              <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center mb-3">
                4
              </div>
              <h3 className="font-bold text-foreground text-sm calculator-font mb-2">
                Step 4: Calculate Your Protein, Carbs, and Fat Targets
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                Once your calorie target is calculated, the tool divides your calories into three main macronutrients:
              </p>
              <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                <li><strong>Protein:</strong> Muscle repair & recovery</li>
                <li><strong>Carbohydrates:</strong> Daily energy & training</li>
                <li><strong>Fats:</strong> Hormones & overall health</li>
              </ul>
            </div>
            <p className="text-[11px] text-primary/90 mt-3 font-medium">
              Final results show exact daily grams to consume.
            </p>
          </div>
        </div>
      </div>

      {/* Part 2: Macro Calculator Formula and Methodology */}
      <div className="pt-8 border-t border-border/70">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <BookOpen className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary calculator-font">
            Mathematical Formulation
          </span>
        </div>

        <h3 className="text-xl md:text-2xl font-bold text-foreground calculator-font mb-4 tracking-tight">
          Macro Calculator Formula and Methodology
        </h3>

        <p className="text-muted-foreground leading-relaxed text-base mb-6">
          Our macro calculator uses established nutrition formulas to estimate your daily calorie needs and create personalized protein, carbohydrate, and fat targets. The calculation process starts by finding your Basal Metabolic Rate (BMR), adjusting it based on your activity level, and then dividing your daily calories into macronutrient targets. This approach helps create more accurate recommendations compared to using fixed calorie or macro percentages because your nutrition needs depend on factors such as body size, age, activity level, and fitness goals.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          {/* Step 1: BMR & Mifflin St Jeor */}
          <div className="bg-muted/20 border border-border/60 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <HeartPulse className="w-4 h-4 text-primary" />
              <h4 className="font-bold text-foreground text-sm calculator-font">
                Step 1: Calculating Basal Metabolic Rate (BMR)
              </h4>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              Basal Metabolic Rate is the amount of energy your body needs to perform essential functions while resting. It represents the calories your body uses for processes such as breathing, circulation, and maintaining body temperature. Our calculator uses the <strong>Mifflin St Jeor equation</strong> to estimate BMR because it considers important factors including body weight, height, age, and biological sex.
            </p>
            <div className="p-3 rounded-lg bg-background/90 border border-border/60 text-xs font-mono text-foreground space-y-1.5">
              <p className="text-primary font-semibold">For men:</p>
              <p className="pl-2">BMR = 10 × weight (kg) + 6.25 × height (cm) − 5 × age + 5</p>
              <p className="text-primary font-semibold pt-1">For women:</p>
              <p className="pl-2">BMR = 10 × weight (kg) + 6.25 × height (cm) − 5 × age − 161</p>
            </div>
          </div>

          {/* Step 2: TDEE */}
          <div className="bg-muted/20 border border-border/60 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Flame className="w-4 h-4 text-amber-500" />
              <h4 className="font-bold text-foreground text-sm calculator-font">
                Step 2: Calculating Total Daily Energy Expenditure (TDEE)
              </h4>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              After calculating BMR, the calculator adjusts your energy requirements based on your activity level. This creates your Total Daily Energy Expenditure, which estimates the total calories you burn throughout an average day.
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed mb-2 font-medium">
              Your activity level includes factors such as:
            </p>
            <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside mb-3">
              <li>Daily movement</li>
              <li>Exercise frequency</li>
              <li>Training intensity</li>
              <li>Lifestyle habits</li>
            </ul>
            <p className="text-[11px] text-muted-foreground italic">
              A person with a more active lifestyle generally requires more calories compared to someone with lower daily activity.
            </p>
          </div>

          {/* Step 3: Adjusting Calories */}
          <div className="bg-muted/20 border border-border/60 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Dumbbell className="w-4 h-4 text-emerald-500" />
              <h4 className="font-bold text-foreground text-sm calculator-font">
                Step 3: Adjusting Calories Based on Your Goal
              </h4>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              Your fitness goal determines how your calorie target changes:
            </p>
            <ul className="text-xs text-muted-foreground space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>For weight loss:</strong> The calculator applies a calorie deficit to help create an energy balance that supports fat reduction.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>For muscle gain:</strong> The calculator applies a calorie surplus to provide additional energy for muscle growth and recovery.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>For maintenance:</strong> The calculator keeps your calorie intake close to your estimated daily energy needs.</span>
              </li>
            </ul>
          </div>

          {/* Step 4: Dividing Calories Into Macros */}
          <div className="bg-muted/20 border border-border/60 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Award className="w-4 h-4 text-purple-500" />
              <h4 className="font-bold text-foreground text-sm calculator-font">
                Step 4: Dividing Calories Into Macros
              </h4>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              After determining your calorie target, the calculator divides your calories into three main macronutrients:
            </p>
            <ul className="text-xs text-muted-foreground space-y-2">
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                <span><strong>Protein</strong> is calculated to support muscle repair and maintain lean body mass.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                <span><strong>Carbohydrates</strong> are adjusted to provide energy for daily activities and physical performance.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                <span><strong>Fats</strong> are included to support hormone production, nutrient absorption, and overall health.</span>
              </li>
            </ul>
            <p className="text-[11px] text-muted-foreground mt-3">
              This process creates a personalized daily macro target that shows how many grams of protein, carbohydrates, and fats you should consume.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
