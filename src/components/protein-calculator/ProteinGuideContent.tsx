import React from "react";
import Link from "next/link";
import {
  Scale,
  Dumbbell,
  Flame,
  Activity,
  Utensils,
  CheckCircle2,
  Clock,
  AlertTriangle,
  BookOpen,
  Info,
} from "lucide-react";

export const ProteinGuideContent: React.FC = () => {
  return (
    <div className="space-y-10">
      {/* 1. H2: How Much Protein Do You Need Per Day? */}
      <section
        id="how-much-protein-per-day"
        className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20"
        aria-labelledby="heading-daily-needs"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Scale className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary calculator-font">
            Daily Requirements
          </span>
        </div>

        <h2
          id="heading-daily-needs"
          className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
        >
          How Much Protein Do You Need Per Day?
        </h2>

        <div className="space-y-4 text-muted-foreground leading-relaxed text-sm md:text-base">
          <p>
            The amount of protein you need per day depends on your body weight, activity level, age, and fitness goals. There is no single protein target that works for everyone. A person who is physically active or trying to build muscle will typically need more protein than someone with a sedentary lifestyle.
          </p>
          <p>
            For most healthy adults, protein recommendations are usually calculated based on body weight. The standard approach is to multiply your weight in kilograms by a recommended protein range measured in grams per kilogram (g/kg).
          </p>
        </div>

        {/* Goal Table */}
        <div className="my-6 overflow-hidden rounded-xl border border-border/70 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-muted/60 border-b border-border text-foreground font-semibold">
                  <th className="py-3.5 px-4 sm:px-6">Goal</th>
                  <th className="py-3.5 px-4 sm:px-6">Recommended Daily Protein Intake</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="py-3.5 px-4 sm:px-6 font-medium text-foreground">General health</td>
                  <td className="py-3.5 px-4 sm:px-6 text-muted-foreground">0.8–1.0 grams per kg of body weight</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="py-3.5 px-4 sm:px-6 font-medium text-foreground">Active lifestyle</td>
                  <td className="py-3.5 px-4 sm:px-6 text-muted-foreground">1.2–1.6 grams per kg of body weight</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="py-3.5 px-4 sm:px-6 font-medium text-foreground">Muscle building</td>
                  <td className="py-3.5 px-4 sm:px-6 text-muted-foreground">1.6–2.2 grams per kg of body weight</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="py-3.5 px-4 sm:px-6 font-medium text-foreground">Fat loss while maintaining muscle</td>
                  <td className="py-3.5 px-4 sm:px-6 text-muted-foreground">1.8–2.4 grams per kg of body weight</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4 text-muted-foreground leading-relaxed text-sm md:text-base">
          <p>
            For example, a person weighing 70 kg may need around 56 grams of protein per day for general health, while someone with a muscle-building goal may require significantly more based on their training and overall nutrition plan.
          </p>
          <p>
            Your ideal daily protein intake can also change over time as your goals, activity level, and body composition change. Using a protein intake calculator can help estimate a suitable range instead of relying on a fixed number.
          </p>
        </div>
      </section>

      {/* 2. H2: How Does the Protein Intake Calculator Work? */}
      <section
        id="how-the-calculator-works"
        className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20"
        aria-labelledby="heading-how-it-works"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <BookOpen className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary calculator-font">
            How It Works
          </span>
        </div>

        <h2
          id="heading-how-it-works"
          className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
        >
          How Does the Protein Intake Calculator Work?
        </h2>

        <p className="text-muted-foreground leading-relaxed text-sm md:text-base mb-6">
          A protein intake calculator estimates your daily protein needs by analyzing key factors that influence how much protein your body requires. Instead of providing a general recommendation, it uses your personal information to calculate a more relevant protein target.
        </p>

        <p className="text-foreground font-semibold text-sm md:text-base mb-4">
          The calculator works through the following steps:
        </p>

        <div className="space-y-6">
          {/* Step 1 */}
          <div className="bg-muted/20 border border-border/70 rounded-xl p-5 md:p-6">
            <div className="flex items-center gap-3 mb-2">
              <span className="w-7 h-7 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center shrink-0">
                1
              </span>
              <h3 className="font-bold text-foreground text-base md:text-lg calculator-font">
                Convert Body Weight Into Kilograms
              </h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed pl-10 mb-3">
              Protein recommendations are usually based on grams of protein per kilogram of body weight (g/kg). If you enter your weight in pounds, the calculator converts it into kilograms before calculating your daily protein requirement.
            </p>
            <div className="ml-10 bg-background/80 border border-border/60 rounded-lg p-3 text-xs sm:text-sm font-mono text-foreground inline-block">
              <span className="text-muted-foreground font-sans font-semibold mr-2">Formula:</span>
              Body Weight (kg) = Body Weight (lbs) × 0.4536
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-muted/20 border border-border/70 rounded-xl p-5 md:p-6">
            <div className="flex items-center gap-3 mb-2">
              <span className="w-7 h-7 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center shrink-0">
                2
              </span>
              <h3 className="font-bold text-foreground text-base md:text-lg calculator-font">
                Select Your Activity Level and Goal
              </h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed pl-10 mb-3">
              Your protein needs change depending on your lifestyle and goals. The calculator adjusts your recommended protein range based on whether you want to:
            </p>
            <ul className="pl-14 list-disc space-y-1 text-sm text-muted-foreground mb-3">
              <li>Maintain general health</li>
              <li>Support an active lifestyle</li>
              <li>Build muscle</li>
              <li>Lose fat while preserving lean muscle</li>
            </ul>
            <p className="text-sm text-muted-foreground leading-relaxed pl-10">
              For example, someone focused on muscle growth may need a higher protein intake compared with someone who is less active.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-muted/20 border border-border/70 rounded-xl p-5 md:p-6">
            <div className="flex items-center gap-3 mb-2">
              <span className="w-7 h-7 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center shrink-0">
                3
              </span>
              <h3 className="font-bold text-foreground text-base md:text-lg calculator-font">
                Calculate Your Daily Protein Target
              </h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed pl-10 mb-3">
              The calculator multiplies your body weight by a recommended protein range to estimate your daily requirement.
            </p>
            <div className="ml-10 bg-background/80 border border-border/60 rounded-lg p-3 text-xs sm:text-sm font-mono text-foreground mb-3 inline-block">
              <span className="text-muted-foreground font-sans font-semibold mr-2">Formula:</span>
              Daily Protein Requirement = Body Weight (kg) × Protein Target (g/kg)
            </div>
            <div className="ml-10 text-sm text-muted-foreground bg-primary/5 border border-primary/20 rounded-lg p-3">
              <strong className="text-foreground">Example:</strong> A 75 kg person aiming for muscle growth:
              <span className="block font-mono text-xs sm:text-sm mt-1 text-foreground font-semibold">
                75 kg × 1.6–2.2 g/kg = 120–165 grams of protein per day
              </span>
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-muted/20 border border-border/70 rounded-xl p-5 md:p-6">
            <div className="flex items-center gap-3 mb-2">
              <span className="w-7 h-7 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center shrink-0">
                4
              </span>
              <h3 className="font-bold text-foreground text-base md:text-lg calculator-font">
                Divide Protein Across Meals
              </h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed pl-10 mb-2">
              Getting enough protein throughout the day can make meal planning easier. Instead of consuming your entire protein target in one meal, many people divide their intake across 3–4 meals.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed pl-10">
              This calculator also provides a per-meal protein estimate, helping you understand how much protein to include in each meal to reach your daily goal.
            </p>
          </div>
        </div>
      </section>

      {/* 3. H2: How Much Protein Do You Need to Build Muscle? */}
      <section
        id="protein-for-muscle-growth"
        className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20"
        aria-labelledby="heading-build-muscle"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <Dumbbell className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 calculator-font">
            Muscle Hypertrophy
          </span>
        </div>

        <h2
          id="heading-build-muscle"
          className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
        >
          How Much Protein Do You Need to Build Muscle?
        </h2>

        <div className="space-y-4 text-muted-foreground leading-relaxed text-sm md:text-base">
          <p>
            If your goal is to build muscle, your body needs enough protein to support muscle repair, recovery, and growth. Resistance training creates small amounts of muscle damage, and dietary protein provides the amino acids your body uses to rebuild and strengthen muscle tissue.
          </p>
          <p>
            For people who regularly perform strength training, research suggests a higher protein intake than the basic recommendation for general health. A common range for muscle growth is:
          </p>

          <div className="my-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 font-semibold text-center text-base sm:text-lg">
            1.6–2.2 grams of protein per kilogram of body weight per day
          </div>

          <p className="font-medium text-foreground">For example:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>A person weighing 70 kg may need approximately 112–154 grams of protein per day to support muscle-building goals.</li>
            <li>A person weighing 90 kg may need approximately 144–198 grams of protein per day.</li>
          </ul>

          <p>
            Higher protein intake works best when combined with consistent resistance training, adequate calories, and proper recovery. Simply increasing protein alone will not build muscle without the right training stimulus.
          </p>
          <p>
            Spreading protein intake across multiple meals may also help optimize muscle protein synthesis. Many active individuals aim to include a quality protein source in each meal, such as chicken, fish, eggs, dairy products, lean meat, beans, tofu, or other high-protein foods.
          </p>
          <p>
            Use our protein intake calculator to estimate a daily protein target based on your body weight, activity level, and muscle-building goals.
          </p>
        </div>
      </section>

      {/* 4. H2: How Much Protein Do You Need for Weight Loss? */}
      <section
        id="protein-for-weight-loss"
        className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20"
        aria-labelledby="heading-weight-loss"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <Flame className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 calculator-font">
            Fat Loss & Lean Muscle Preservation
          </span>
        </div>

        <h2
          id="heading-weight-loss"
          className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
        >
          How Much Protein Do You Need for Weight Loss?
        </h2>

        <div className="space-y-4 text-muted-foreground leading-relaxed text-sm md:text-base">
          <p>
            Protein plays an important role during weight loss because it helps preserve lean muscle mass while your body is in a calorie deficit. When calories are reduced, getting enough protein can support muscle maintenance, improve fullness after meals, and make it easier to follow a structured nutrition plan.
          </p>
          <p>
            For people trying to lose fat while maintaining muscle, a higher protein intake is often recommended compared with the minimum requirement for general health.
          </p>

          <div className="my-3 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 font-semibold text-center text-base sm:text-lg">
            1.8–2.4 grams of protein per kilogram of body weight per day
          </div>

          <p className="font-medium text-foreground">For example:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>A person weighing 70 kg may need approximately 126–168 grams of protein per day during a fat-loss phase.</li>
            <li>A person weighing 85 kg may need approximately 153–204 grams of protein per day depending on activity level and individual goals.</li>
          </ul>

          <p className="font-medium text-foreground">
            The ideal protein intake for weight loss depends on factors such as:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Current body weight</li>
            <li>Amount of physical activity</li>
            <li>Training routine</li>
            <li>Calorie deficit size</li>
            <li>Body composition goals</li>
          </ul>

          <p>
            Choosing high-protein foods can also make it easier to reach your target while managing calories. Options such as chicken breast, fish, eggs, Greek yogurt, lean meats, tofu, beans, and high-protein menu choices can help you meet your daily goal.
          </p>
          <p>
            Our protein intake calculator can help estimate how much protein you need for weight loss based on your body weight and fitness goals.
          </p>
        </div>
      </section>

      {/* 5. H2: Protein Requirements Based on Activity Level */}
      <section
        id="protein-by-activity-level"
        className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20"
        aria-labelledby="heading-activity-level"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
            <Activity className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 calculator-font">
            Activity Guidelines
          </span>
        </div>

        <h2
          id="heading-activity-level"
          className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
        >
          Protein Requirements Based on Activity Level
        </h2>

        <div className="space-y-4 text-muted-foreground leading-relaxed text-sm md:text-base mb-6">
          <p>
            Your daily protein needs are influenced by how active you are. People who exercise regularly, participate in sports, or perform physically demanding activities generally require more protein than those with a less active lifestyle.
          </p>
          <p>
            Protein helps support muscle repair, recovery, and adaptation after physical activity. The right amount depends on your training frequency, exercise type, and overall health goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Sedentary */}
          <div className="bg-muted/20 border border-border/70 rounded-xl p-5">
            <h3 className="font-bold text-foreground text-base calculator-font mb-1.5">
              Sedentary Adults & General Health
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-2">
              For adults with minimal physical activity, a daily protein intake of:
            </p>
            <div className="font-semibold text-primary text-sm mb-2">
              0.8–1.0 grams per kilogram of body weight
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              is typically enough to support basic body functions, maintain tissues, and prevent protein deficiency.
            </p>
            <div className="text-xs text-foreground bg-background/80 p-2.5 rounded-lg border border-border/60">
              <strong>Example:</strong> A person weighing 70 kg may need approximately 56–70 grams of protein per day.
            </div>
          </div>

          {/* Active Individuals */}
          <div className="bg-muted/20 border border-border/70 rounded-xl p-5">
            <h3 className="font-bold text-foreground text-base calculator-font mb-1.5">
              Active Individuals
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-2">
              People who regularly exercise, participate in fitness classes, or train several times per week may benefit from:
            </p>
            <div className="font-semibold text-primary text-sm mb-2">
              1.2–1.6 grams per kilogram of body weight
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              This range can help support recovery, maintain muscle mass, and meet the increased demands of regular activity.
            </p>
            <div className="text-xs text-foreground bg-background/80 p-2.5 rounded-lg border border-border/60">
              <strong>Example:</strong> A person weighing 70 kg may need approximately 84–112 grams of protein per day.
            </div>
          </div>

          {/* Endurance Athletes */}
          <div className="bg-muted/20 border border-border/70 rounded-xl p-5">
            <h3 className="font-bold text-foreground text-base calculator-font mb-1.5">
              Endurance Athletes
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-2">
              Runners, cyclists, swimmers, and other endurance athletes may require a wider protein range because long-duration training increases muscle recovery demands.
            </p>
            <div className="font-semibold text-primary text-sm mb-2">
              1.2–2.4 grams of protein per kilogram of body weight
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              depending on training volume, intensity, and recovery needs.
            </p>
          </div>

          {/* Older Adults */}
          <div className="bg-muted/20 border border-border/70 rounded-xl p-5">
            <h3 className="font-bold text-foreground text-base calculator-font mb-1.5">
              Older Adults
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-2">
              Protein needs may increase with age because the body can become less responsive to dietary protein. Older adults often benefit from:
            </p>
            <div className="font-semibold text-primary text-sm mb-2">
              1.0–1.2 grams of protein per kilogram of body weight
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              along with regular physical activity to support muscle maintenance and overall function.
            </p>
          </div>
        </div>

        <p className="mt-6 text-sm text-muted-foreground leading-relaxed">
          Your activity level is one of the key factors used by our protein intake calculator to estimate a suitable daily protein target.
        </p>
      </section>

      {/* 6. H2: Best High-Protein Foods to Reach Your Daily Protein Goal */}
      <section
        id="best-high-protein-foods"
        className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20"
        aria-labelledby="heading-high-protein-foods"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Utensils className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary calculator-font">
            Nutritional Sources
          </span>
        </div>

        <h2
          id="heading-high-protein-foods"
          className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
        >
          Best High-Protein Foods to Reach Your Daily Protein Goal
        </h2>

        <p className="text-muted-foreground leading-relaxed text-sm md:text-base mb-6">
          Reaching your daily protein target becomes easier when you include a variety of high-protein foods throughout the day. The best protein sources depend on your dietary preferences, calorie needs, and personal goals, but choosing nutrient-dense options can help you build balanced meals.
        </p>

        {/* Animal-Based Sources */}
        <div className="mb-8">
          <h3 className="font-bold text-foreground text-lg calculator-font mb-2">
            Animal-Based Protein Sources
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            Animal-based foods are considered complete protein sources because they contain all essential amino acids your body needs.
          </p>

          <div className="overflow-hidden rounded-xl border border-border/70 shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-muted/60 border-b border-border text-foreground font-semibold">
                    <th className="py-3 px-4 sm:px-6">Food</th>
                    <th className="py-3 px-4 sm:px-6">Approximate Protein Content</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  <tr className="hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4 sm:px-6 font-medium text-foreground">Chicken breast (6 oz cooked)</td>
                    <td className="py-3 px-4 sm:px-6 text-muted-foreground">~45g protein</td>
                  </tr>
                  <tr className="hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4 sm:px-6 font-medium text-foreground">Salmon fillet (6 oz)</td>
                    <td className="py-3 px-4 sm:px-6 text-muted-foreground">~42g protein</td>
                  </tr>
                  <tr className="hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4 sm:px-6 font-medium text-foreground">Large whole eggs (1 egg)</td>
                    <td className="py-3 px-4 sm:px-6 text-muted-foreground">~6g protein</td>
                  </tr>
                  <tr className="hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4 sm:px-6 font-medium text-foreground">Greek yogurt (1 serving)</td>
                    <td className="py-3 px-4 sm:px-6 text-muted-foreground">~18g protein</td>
                  </tr>
                  <tr className="hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4 sm:px-6 font-medium text-foreground">Lean meat</td>
                    <td className="py-3 px-4 sm:px-6 text-muted-foreground">Varies by cut and serving size</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Plant-Based Sources & Convenience Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-muted/20 border border-border/70 rounded-xl p-5">
            <h3 className="font-bold text-foreground text-base calculator-font mb-2">
              Plant-Based Protein Sources
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              Plant-based foods can also contribute significantly to your daily protein intake. Combining different sources throughout the day can help provide a variety of nutrients.
            </p>
            <p className="text-xs font-semibold text-foreground mb-2">Common plant-based protein options include:</p>
            <ul className="list-disc pl-5 space-y-1 text-xs text-muted-foreground">
              <li>Lentils</li>
              <li>Beans</li>
              <li>Tofu</li>
              <li>Tempeh</li>
              <li>Chickpeas</li>
              <li>Soy products</li>
              <li>Nuts and seeds</li>
            </ul>
          </div>

          <div className="bg-muted/20 border border-border/70 rounded-xl p-5">
            <h3 className="font-bold text-foreground text-base calculator-font mb-2">
              High-Protein Convenience Options
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">
              For people with busy schedules, convenient protein sources can make it easier to reach daily targets:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs text-muted-foreground mt-4">
              <li>Whey protein powder</li>
              <li>Plant-based protein powder</li>
              <li>Protein-rich snacks</li>
              <li>Ready-to-eat high-protein meals</li>
            </ul>
          </div>
        </div>

        {/* Panda Express Options */}
        <div className="bg-primary/5 border border-primary/20 rounded-xl p-5 md:p-6">
          <h3 className="font-bold text-foreground text-base md:text-lg calculator-font mb-2">
            High-Protein Panda Express Options
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            If you are tracking your protein intake while eating at Panda Express, choosing higher-protein menu items can help you stay closer to your daily goal.
          </p>
          <p className="text-sm font-semibold text-foreground mb-3">Some higher-protein options include:</p>

          <div className="overflow-hidden rounded-xl border border-border/70 shadow-sm bg-card mb-4">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-muted/60 border-b border-border text-foreground font-semibold">
                    <th className="py-3 px-4 sm:px-6">Panda Express Menu Item</th>
                    <th className="py-3 px-4 sm:px-6">Protein Per Serving</th>
                  </tr>
                </thead>
                <tbody className="divide-y border-border/60">
                  <tr className="hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4 sm:px-6 font-medium text-foreground">Orange Chicken</td>
                    <td className="py-3 px-4 sm:px-6 text-muted-foreground">~25g protein</td>
                  </tr>
                  <tr className="hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4 sm:px-6 font-medium text-foreground">Honey Sesame Chicken Breast</td>
                    <td className="py-3 px-4 sm:px-6 text-muted-foreground">~16g protein</td>
                  </tr>
                  <tr className="hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4 sm:px-6 font-medium text-foreground">String Bean Chicken Breast</td>
                    <td className="py-3 px-4 sm:px-6 text-muted-foreground">~12g protein</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">
            You can use our{" "}
            <Link href="/" className="text-primary font-semibold hover:underline">
              Panda Express Nutrition Calculator
            </Link>{" "}
            to compare protein, calories, carbohydrates, fats, and other nutrition details for different menu items.
          </p>
        </div>
      </section>

      {/* 7. H2: How to Track Your Daily Protein Intake */}
      <section
        id="how-to-track-protein"
        className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20"
        aria-labelledby="heading-track-protein"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary calculator-font">
            Practical Tracking
          </span>
        </div>

        <h2
          id="heading-track-protein"
          className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
        >
          How to Track Your Daily Protein Intake
        </h2>

        <p className="text-muted-foreground leading-relaxed text-sm md:text-base mb-6">
          Tracking your daily protein intake can help you understand whether you are consistently meeting your nutrition goals. Whether you are trying to build muscle, lose weight, or maintain a balanced diet, monitoring your protein intake makes it easier to adjust your meals based on your target.
        </p>

        <p className="text-foreground font-semibold text-sm md:text-base mb-4">
          A simple way to track protein is to:
        </p>

        <div className="space-y-5">
          {/* Step 1 */}
          <div className="bg-muted/20 border border-border/70 rounded-xl p-5">
            <h3 className="font-bold text-foreground text-base calculator-font mb-2">
              1. Calculate Your Daily Protein Goal
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Start by estimating how much protein you need based on your body weight, activity level, and goal. A protein intake calculator can provide a personalized daily range instead of relying on a general recommendation.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-muted/20 border border-border/70 rounded-xl p-5">
            <h3 className="font-bold text-foreground text-base calculator-font mb-2">
              2. Check Nutrition Labels and Food Portions
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              Many foods provide protein information on their nutrition labels. Pay attention to:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground mb-3">
              <li>Serving size</li>
              <li>Protein grams per serving</li>
              <li>Number of servings consumed</li>
            </ul>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Small differences in portion size can significantly change your total daily protein intake.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-muted/20 border border-border/70 rounded-xl p-5">
            <h3 className="font-bold text-foreground text-base calculator-font mb-2">
              3. Add Protein Sources Throughout the Day
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              Instead of trying to consume all your protein in one meal, divide your intake across breakfast, lunch, dinner, and snacks.
            </p>
            <p className="text-sm font-semibold text-foreground mb-2">Examples:</p>
            <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
              <li><strong>Breakfast:</strong> Eggs, Greek yogurt, or a protein smoothie</li>
              <li><strong>Lunch:</strong> Chicken, fish, tofu, or lean meat</li>
              <li><strong>Dinner:</strong> High-protein meals with a balanced combination of protein, carbohydrates, and healthy fats</li>
            </ul>
          </div>

          {/* Step 4 */}
          <div className="bg-muted/20 border border-border/70 rounded-xl p-5">
            <h3 className="font-bold text-foreground text-base calculator-font mb-2">
              4. Use a Protein Tracker
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              A protein tracker can help you record meals and compare your actual intake with your daily target. Consistent tracking can highlight whether you need to add more protein-rich foods or adjust your meal portions.
            </p>
          </div>
        </div>

        <p className="mt-6 text-sm text-muted-foreground leading-relaxed">
          Our calculator provides your recommended protein range and helps you track progress toward your daily protein goal.
        </p>
      </section>

      {/* 8. H2: How Much Protein Do You Need Per Meal? */}
      <section
        id="protein-per-meal"
        className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20"
        aria-labelledby="heading-per-meal"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Clock className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary calculator-font">
            Meal Distribution
          </span>
        </div>

        <h2
          id="heading-per-meal"
          className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
        >
          How Much Protein Do You Need Per Meal?
        </h2>

        <div className="space-y-4 text-muted-foreground leading-relaxed text-sm md:text-base">
          <p>
            Your total daily protein intake is the most important factor, but dividing protein evenly across meals can make it easier to consistently reach your goal. Instead of consuming most of your protein in a single meal, spreading your intake throughout the day can support muscle repair and recovery.
          </p>
          <p>
            For many active adults, a common approach is to divide daily protein into 3–4 meals, with each meal providing a meaningful amount of protein.
          </p>

          <div className="my-3 p-4 rounded-xl bg-primary/10 border border-primary/20 text-primary font-semibold text-center text-base sm:text-lg">
            A general guideline is: Approximately 25–45 grams of protein per meal
          </div>

          <p>
            However, the ideal amount depends on your total daily protein target, body size, activity level, and personal goals.
          </p>

          <p className="font-semibold text-foreground">
            Example: If your daily protein goal is 140 grams, you could divide it like this:
          </p>

          <div className="overflow-hidden rounded-xl border border-border/70 shadow-sm max-w-md">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-muted/60 border-b border-border text-foreground font-semibold">
                  <th className="py-2.5 px-4">Meal</th>
                  <th className="py-2.5 px-4">Protein Target</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                <tr className="hover:bg-muted/30">
                  <td className="py-2.5 px-4 font-medium text-foreground">Breakfast</td>
                  <td className="py-2.5 px-4 text-muted-foreground">35g</td>
                </tr>
                <tr className="hover:bg-muted/30">
                  <td className="py-2.5 px-4 font-medium text-foreground">Lunch</td>
                  <td className="py-2.5 px-4 text-muted-foreground">40g</td>
                </tr>
                <tr className="hover:bg-muted/30">
                  <td className="py-2.5 px-4 font-medium text-foreground">Snack</td>
                  <td className="py-2.5 px-4 text-muted-foreground">25g</td>
                </tr>
                <tr className="hover:bg-muted/30">
                  <td className="py-2.5 px-4 font-medium text-foreground">Dinner</td>
                  <td className="py-2.5 px-4 text-muted-foreground">40g</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            This approach can make it easier to reach your daily protein requirement while maintaining balanced meals.
          </p>

          <p className="font-semibold text-foreground">High-protein meal ideas include:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Eggs with Greek yogurt for breakfast</li>
            <li>Chicken, fish, or tofu-based meals for lunch</li>
            <li>Protein shakes or high-protein snacks between meals</li>
            <li>Lean protein sources with vegetables and whole grains for dinner</li>
          </ul>

          <p>
            Our protein intake calculator estimates both your daily protein requirement and a suggested per-meal target, helping you plan your intake more effectively.
          </p>
        </div>
      </section>

      {/* 9. H2: Can You Eat Too Much Protein? */}
      <section
        id="can-you-eat-too-much-protein"
        className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20"
        aria-labelledby="heading-too-much-protein"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 calculator-font">
            Safety & Balance
          </span>
        </div>

        <h2
          id="heading-too-much-protein"
          className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
        >
          Can You Eat Too Much Protein?
        </h2>

        <div className="space-y-4 text-muted-foreground leading-relaxed text-sm md:text-base">
          <p>
            Protein is an essential nutrient, but more protein is not always better. The amount of protein your body needs depends on factors such as your body weight, activity level, training goals, and overall diet.
          </p>
          <p>
            For most healthy adults, consuming protein within recommended ranges is generally considered safe. However, extremely high protein intake may not provide additional benefits if it exceeds what your body can effectively use for your goals.
          </p>
          <p className="font-semibold text-foreground">
            When increasing protein intake, it is also important to maintain a balanced diet that includes:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Carbohydrates for energy</li>
            <li>Healthy fats for essential functions</li>
            <li>Fiber-rich foods for digestion</li>
            <li>A variety of vitamins and minerals</li>
          </ul>
          <p>
            People with certain medical conditions, such as existing kidney disease or other health concerns, should speak with a healthcare professional before making significant changes to their protein intake.
          </p>
          <p>
            The goal is not simply to eat the highest amount of protein possible, but to find the right amount that supports your personal health, fitness goals, and lifestyle.
          </p>
          <p>
            Using a protein intake calculator can help you estimate an appropriate daily protein range based on your individual needs rather than following a generic high-protein approach.
          </p>
        </div>
      </section>

      {/* 10. H2: Protein Intake Calculator Methodology & Scientific Basis */}
      <section
        id="methodology-and-science"
        className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20"
        aria-labelledby="heading-methodology"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <BookOpen className="w-4 h-4" />
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-primary calculator-font">
            Evidence Base
          </span>
        </div>

        <h2
          id="heading-methodology"
          className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
        >
          Protein Intake Calculator Methodology & Scientific Basis
        </h2>

        <div className="space-y-4 text-muted-foreground leading-relaxed text-sm md:text-base mb-6">
          <p>
            Our protein intake calculator uses established sports nutrition guidelines to estimate daily protein requirements based on body weight, activity level, and fitness goals. Instead of providing a single fixed number, the calculator provides a recommended range because protein needs can vary significantly between individuals.
          </p>
          <p>
            Protein recommendations are commonly calculated using grams of protein per kilogram of body weight per day (g/kg/day). This approach is widely used in nutrition research because it adjusts protein intake according to a person&apos;s body size and physical demands.
          </p>
        </div>

        <h3 className="font-bold text-foreground text-lg calculator-font mb-4">
          How the Calculation Works
        </h3>
        <p className="text-sm text-muted-foreground mb-4">The calculator follows these steps:</p>

        <div className="space-y-5 mb-8">
          {/* Step 1 */}
          <div className="bg-muted/20 border border-border/70 rounded-xl p-5">
            <h4 className="font-bold text-foreground text-base calculator-font mb-2">
              1. Body Weight Conversion
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              Protein requirements are calculated using kilograms as the standard measurement.
            </p>
            <div className="bg-background/80 border border-border/60 rounded-lg p-2.5 text-xs sm:text-sm font-mono text-foreground mb-3 inline-block">
              <span className="text-muted-foreground font-sans font-semibold mr-2">Formula:</span>
              Weight (kg) = Weight (lbs) × 0.4536
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              If body fat percentage is provided, the calculator can also estimate lean body mass to provide a more targeted calculation for individuals who need greater precision.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-muted/20 border border-border/70 rounded-xl p-5">
            <h4 className="font-bold text-foreground text-base calculator-font mb-2">
              2. Goal-Based Protein Range Selection
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              Different goals require different protein targets:
            </p>

            <div className="overflow-hidden rounded-xl border border-border/70 shadow-sm max-w-lg mb-2">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-muted/60 border-b border-border text-foreground font-semibold">
                    <th className="py-2.5 px-4">Goal</th>
                    <th className="py-2.5 px-4">Protein Range</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  <tr className="hover:bg-muted/30">
                    <td className="py-2.5 px-4 font-medium text-foreground">General health</td>
                    <td className="py-2.5 px-4 text-muted-foreground">0.8–1.0 g/kg/day</td>
                  </tr>
                  <tr className="hover:bg-muted/30">
                    <td className="py-2.5 px-4 font-medium text-foreground">Active lifestyle</td>
                    <td className="py-2.5 px-4 text-muted-foreground">1.2–1.6 g/kg/day</td>
                  </tr>
                  <tr className="hover:bg-muted/30">
                    <td className="py-2.5 px-4 font-medium text-foreground">Muscle building</td>
                    <td className="py-2.5 px-4 text-muted-foreground">1.6–2.2 g/kg/day</td>
                  </tr>
                  <tr className="hover:bg-muted/30">
                    <td className="py-2.5 px-4 font-medium text-foreground">Fat loss while preserving muscle</td>
                    <td className="py-2.5 px-4 text-muted-foreground">1.8–2.4 g/kg/day</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-muted/20 border border-border/70 rounded-xl p-5">
            <h4 className="font-bold text-foreground text-base calculator-font mb-2">
              3. Daily Protein Calculation
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              After selecting the appropriate range, the calculator multiplies body weight by the recommended protein target.
            </p>
            <div className="bg-background/80 border border-border/60 rounded-lg p-2.5 text-xs sm:text-sm font-mono text-foreground mb-3 inline-block">
              <span className="text-muted-foreground font-sans font-semibold mr-2">Formula:</span>
              Daily Protein Intake = Body Weight (kg) × Protein Target (g/kg)
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              This provides a realistic daily protein range rather than an overly precise number that may not reflect individual differences.
            </p>
          </div>
        </div>

        {/* Scientific References */}
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 md:p-6">
          <h3 className="font-bold text-foreground text-base calculator-font mb-2">
            Scientific References Behind These Recommendations
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-3">
            The calculator follows recommendations from established nutrition research, including:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-muted-foreground mb-3">
            <li>
              <strong>International Society of Sports Nutrition (ISSN)</strong> position stands on protein and exercise
            </li>
            <li>
              <strong>Institute of Medicine (IOM)</strong> dietary reference guidelines
            </li>
            <li>
              <strong>PROT-AGE Study Group</strong> recommendations for older adults
            </li>
          </ul>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            These sources support the use of different protein ranges depending on age, activity level, exercise habits, and health goals.
          </p>
        </div>
      </section>
    </div>
  );
};

export const DisclaimerSection: React.FC = () => {
  return (
    <section
      id="disclaimer"
      className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20"
      aria-labelledby="heading-disclaimer"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-muted text-muted-foreground flex items-center justify-center">
          <Info className="w-4 h-4" />
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground calculator-font">
          Important Information
        </span>
      </div>

      <h2
        id="heading-disclaimer"
        className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
      >
        Disclaimer & Important Information
      </h2>

      <div className="space-y-4 text-muted-foreground leading-relaxed text-sm md:text-base">
        <p>
          The results provided by this protein intake calculator are general estimates based on established nutrition research and commonly used protein recommendations. Your actual protein needs may vary depending on factors such as your health status, training routine, body composition, dietary preferences, and individual goals.
        </p>
        <p>
          This calculator is designed to help you understand your approximate daily protein requirements and make more informed nutrition decisions. It is not intended to replace professional medical advice, diagnosis, or treatment.
        </p>
        <p>
          Individuals with existing medical conditions, including kidney disease, metabolic disorders, or other health concerns, should consult a qualified healthcare professional or registered dietitian before making significant changes to their protein intake.
        </p>
        <p>
          For the most accurate results, regularly review your nutrition goals as your body weight, activity level, and fitness objectives change over time.
        </p>
      </div>
    </section>
  );
};
