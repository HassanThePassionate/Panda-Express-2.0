import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FoodProteinCalculatorClient } from "@/components/food-protein-calculator/FoodProteinCalculatorClient";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { BASE_URL } from "@/lib/seo/canonical";
import {
  getBreadcrumbSchema,
  getFaqPageSchema,
  getWebPageSchema,
  getHowToSchema,
} from "@/lib/seo/schemas";
import { PAGE_LAST_UPDATED } from "@/lib/site-config";
import { ArrowRight, Calculator, Sparkles, UtensilsCrossed, Flame } from "lucide-react";

const canonicalPath = "/protein-calculator";
const pageTitle =
  "Protein Calculator: Calculate Protein, Calories, Carbs & Fat From Any Food";
const pageDescription =
  "A protein calculator helps you find how much protein, calories, carbs, and fat are in the foods and meals you eat. Search for any food, choose the serving size, and instantly see its nutrition breakdown.";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: pageTitle,
    description: pageDescription,
    keywords: [
      "protein calculator",
      "calculate protein calories carbs fat",
      "food protein calculator",
      "meal protein calculator",
      "protein calculator food",
      "protein intake calculator",
      "daily protein calculator",
      "protein calculator for muscle gain",
      "protein calculator for weight loss",
      "protein in everyday foods",
    ],
    canonicalPath,
  });
}

type FaqItem = {
  question: string;
  answer: string;
  richAnswer?: React.ReactNode;
};

const PROTEIN_CALCULATOR_FAQS: FaqItem[] = [
  {
    question: "How much protein do I need per day?",
    answer:
      "Your daily protein needs depend on factors such as your body weight, activity level, fitness goals, and overall nutrition plan. A daily protein calculator can help estimate a suitable starting point based on your personal information.\n\nA protein requirement calculator is useful for understanding your target intake, but your needs may change as your goals, training routine, or lifestyle changes.\n\nYou can also estimate your complete calorie needs with our calorie calculator.",
    richAnswer: (
      <>
        <p>
          Your daily protein needs depend on factors such as your body weight, activity level, fitness goals, and overall nutrition plan. A daily protein calculator can help estimate a suitable starting point based on your personal information.
        </p>
        <p>
          A protein requirement calculator is useful for understanding your target intake, but your needs may change as your goals, training routine, or lifestyle changes.
        </p>
        <p>
          You can also estimate your complete calorie needs with our{" "}
          <Link href="/calorie-calculator" className="text-primary font-medium hover:underline">
            calorie calculator
          </Link>.
        </p>
      </>
    ),
  },
  {
    question: "How much protein should I eat to build muscle?",
    answer:
      "A protein calculator for muscle gain helps estimate how much protein you may need to support muscle growth and workout recovery. People who regularly perform resistance training may have different protein needs compared to those with lower activity levels.\n\nUse your calculated target as a guide, then track your meals to see how much protein you are getting from real foods.",
  },
  {
    question: "How do I calculate protein intake from food?",
    answer:
      "You can calculate protein intake from food by selecting the food, choosing the serving size, and checking the protein amount provided for that portion. A food protein calculator makes this process easier by showing protein along with calories, carbs, and fat.\n\nFor complete meals, add multiple foods together to see the total nutrition breakdown.\n\nFor detailed food nutrition tracking, use our nutrition calculator.",
    richAnswer: (
      <>
        <p>
          You can calculate protein intake from food by selecting the food, choosing the serving size, and checking the protein amount provided for that portion. A food protein calculator makes this process easier by showing protein along with calories, carbs, and fat.
        </p>
        <p>
          For complete meals, add multiple foods together to see the total nutrition breakdown.
        </p>
        <p>
          For detailed food nutrition tracking, use our{" "}
          <Link href="/nutrition-calculator" className="text-primary font-medium hover:underline">
            nutrition calculator
          </Link>.
        </p>
      </>
    ),
  },
  {
    question: "How much protein is in chicken breast?",
    answer:
      "Chicken breast protein depends on the portion size and whether you are measuring cooked or raw weight. Use a protein calculator to select the correct serving amount and view the protein, calories, and other macros for your portion.",
  },
  {
    question: "Can I calculate protein for an entire meal?",
    answer:
      "Yes. A meal protein calculator allows you to add multiple foods together and calculate the total protein, calories, carbohydrates, and fat for a complete meal.\n\nThis is useful for meals with several ingredients because it gives a more accurate view of your overall intake than tracking only one food item.",
  },
  {
    question: "Are protein calculators accurate?",
    answer:
      "Protein calculators provide estimates based on the information entered, such as food type, serving size, body weight, and activity level. The accuracy depends on using the correct food entry and portion size.\n\nA protein amount calculator becomes more useful when you consistently track foods using accurate serving measurements.",
  },
  {
    question: "How much protein do I need for weight loss?",
    answer:
      "A protein calculator for weight loss can help estimate your daily protein target based on your body weight, activity level, and goals. Protein needs can vary depending on your approach and whether you want to maintain muscle while losing weight.\n\nTracking your meals can help you compare your actual protein intake with your target.",
  },
  {
    question: "Should I calculate protein based on body weight?",
    answer:
      "Body weight is one factor commonly used when estimating protein needs. A protein calculator by weight can help provide a starting estimate based on your size, activity level, and fitness goals.\n\nFor a more practical approach, combine your target with food tracking to understand how much protein you are actually getting from your daily meals.",
  },
];

export default function ProteinCalculatorPage() {
  const currentUrl = `${BASE_URL}${canonicalPath}`;

  const webPageLd = getWebPageSchema(pageTitle, pageDescription, currentUrl, PAGE_LAST_UPDATED.proteinCalculator);
  const breadcrumbLd = getBreadcrumbSchema([
    { name: "Home", url: `${BASE_URL}/` },
    { name: "Protein Calculator", url: currentUrl },
  ]);
  const faqLd = getFaqPageSchema(PROTEIN_CALCULATOR_FAQS);

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: pageTitle,
    url: currentUrl,
    applicationCategory: "HealthApplication",
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description: pageDescription,
    featureList: [
      "Search any food or everyday meal to instantly calculate protein, calories, carbs, and fat",
      "Dynamic serving size and quantity adjustments for accurate portion tracking",
      "Multi-food meal protein calculator combining individual ingredients into total macros",
      "Side-by-side food comparison mode and top protein-dense food rankings",
      "Daily protein goal tracking and real-time intake monitoring",
    ],
  };

  const howToSchema = getHowToSchema(
    "How to Use This Protein Calculator",
    "This protein calculator online is designed to make tracking your daily protein and macros easier in a few simple steps. Whether you are checking one food item or building a complete meal, the process takes only a few selections.",
    [
      {
        name: "Search for the food you want to track",
        text: "First, search for the food you want to track. You can find common foods, everyday meals, or items from the nutrition database and select the option that matches what you are eating.",
      },
      {
        name: "Choose the serving size or adjust quantity",
        text: "Next, choose the serving size or adjust the quantity based on your portion. The calculator updates the nutrition information according to the amount selected.",
      },
      {
        name: "Add foods to create a complete meal",
        text: "You can then add more foods to create a complete meal. The protein tracker calculator combines all selected items and shows the total protein, calories, carbohydrates, and fat for the entire meal.",
      },
    ]
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Structured Data Schemas for SEO & Rich Results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      <Navbar />

      <main className="flex-1">
        {/* Header Section: H1 + Intro */}
        <header className="py-10 md:py-14 bg-gradient-to-br from-background via-muted/30 to-background border-b border-border/40">
          <div className="container px-4 sm:px-6 lg:px-8 max-w-5xl">
            <div className="mb-4">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Protein Calculator" },
                ]}
              />
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground calculator-font tracking-tight mb-5 leading-[1.15]">
              Protein Calculator: Calculate Protein, Calories, Carbs &amp; Fat From Any Food
            </h1>

            <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed calculator-font max-w-4xl">
              <p>
                A protein calculator helps you find how much protein, calories, carbs, and fat are in the foods and meals you eat. Search for any food, choose the serving size, and instantly see its nutrition breakdown.
              </p>
              <p>
                Use this protein food calculator to check individual foods or build a complete meal by adding multiple items together. Whether you are tracking a daily protein goal, planning a high protein meal, or checking a restaurant order, this food protein calculator makes it easier to understand your total macros.
              </p>
            </div>
          </div>
        </header>

        {/* Content Container */}
        <div className="container px-4 sm:px-6 lg:px-8 max-w-5xl py-10 md:py-14 space-y-12">
          {/* Section: Calculate Protein and Macros From Any Food or Meal */}
          <section
            id="calculate-protein-and-macros"
            className="bg-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-sm"
          >
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-5">
              Calculate Protein and Macros From Any Food or Meal
            </h2>

            <div className="space-y-4 text-base text-muted-foreground leading-relaxed mb-8">
              <p>
                Use this protein calculator food tool to check the nutrition details of the foods you eat every day. Search for a food, choose the quantity or serving size, and get the total protein, calories, carbohydrates, and fat instantly.
              </p>
              <p>
                The food protein calculator helps you understand the difference between small and large portions by adjusting serving amounts before calculating the results. For example, you can check how the protein changes between a 100g serving and a larger portion of the same food.
              </p>
              <p>
                You can also use this protein calculator for food to combine multiple items into one meal. Add chicken breast, rice, vegetables, or any other foods together to see the total protein and macros for your complete meal using a meal protein calculator approach.
              </p>
            </div>

            {/* Embedded Calculator */}
            <div className="pt-6 border-t border-border/60">
              <Suspense
                fallback={
                  <div className="h-96 rounded-2xl bg-muted/40 animate-pulse flex items-center justify-center text-sm font-semibold text-muted-foreground">
                    Loading Protein Calculator &amp; Database...
                  </div>
                }
              >
                <FoodProteinCalculatorClient />
              </Suspense>
            </div>
          </section>

          {/* Section: How to Use This Protein Calculator */}
          <section className="bg-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-sm">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight mb-4">
              How to Use This Protein Calculator
            </h3>
            <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>
                This protein calculator online is designed to make tracking your daily protein and macros easier in a few simple steps. Whether you are checking one food item or building a complete meal, the process takes only a few selections.
              </p>
              <p>
                First, search for the food you want to track. You can find common foods, everyday meals, or items from the nutrition database and select the option that matches what you are eating.
              </p>
              <p>
                Next, choose the serving size or adjust the quantity based on your portion. The calculator updates the nutrition information according to the amount selected.
              </p>
              <p>
                You can then add more foods to create a complete meal. The protein tracker calculator combines all selected items and shows the total protein, calories, carbohydrates, and fat for the entire meal.
              </p>
            </div>
          </section>

          {/* Section: Track Protein in Complete Meals Instead of Single Foods */}
          <section className="bg-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-sm">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight mb-4">
              Track Protein in Complete Meals Instead of Single Foods
            </h3>
            <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>
                A meal protein calculator helps you understand the total protein and macros of an entire meal instead of checking each food separately. Add multiple foods together, adjust each serving size, and see the combined amount of protein, calories, carbohydrates, and fat.
              </p>
              <p>
                For example, you can add chicken breast, rice, vegetables, and a sauce to calculate the complete nutrition profile of your meal. This gives a more realistic view of your daily protein intake because most meals contain multiple ingredients.
              </p>
              <p>
                Unlike basic protein requirement calculators that only estimate how much protein you may need each day, this tool helps you calculate protein in a meal based on the foods you actually eat. It makes tracking everyday meals easier when planning fitness goals, high protein diets, or balanced nutrition.
              </p>
            </div>
          </section>

          {/* Section: Experience: Built From a Real Food Nutrition Database */}
          <section className="bg-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-5">
              Experience: Built From a Real Food Nutrition Database
            </h2>
            <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>
                This protein tracker is built around a nutrition database that focuses on real foods and practical meal tracking. Instead of only estimating a daily protein target, it helps you check the actual protein and macros in the foods you eat.
              </p>
              <p>
                The database includes food serving sizes and common everyday foods, making it easier to look up items like chicken breast, meals, and other frequently tracked foods. You can also check protein and macros for popular restaurant meals using our{" "}
                <Link href="/" className="text-primary font-medium hover:underline">
                  Panda Express nutrition calculator
                </Link>
                . It also supports restaurant food tracking, helping users understand the nutrition details of meals they regularly order.
              </p>
              <p>
                By combining food data with serving adjustments, this protein calculator makes protein lookup faster and more useful for real meals. Search a food, select the amount you ate, and get a clearer view of your protein, calories, carbs, and fat intake.
              </p>
            </div>
          </section>

          {/* Section: Calculate Your Daily Protein Intake Based on Your Goals */}
          <section className="bg-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-5">
              Calculate Your Daily Protein Intake Based on Your Goals
            </h2>
            <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>
                A protein intake calculator helps you estimate how much protein your body may need each day based on your goals, activity level, and nutrition needs. Use this daily protein calculator to understand your target intake and create a protein goal that fits your lifestyle.
              </p>
              <p>
                Your protein goal is only one part of your nutrition plan. Use our{" "}
                <Link href="/calorie-calculator" className="text-primary font-medium hover:underline">
                  calorie calculator
                </Link>{" "}
                to understand your overall daily energy needs alongside protein intake.
              </p>
              <p>
                Your protein requirement calculator results can vary depending on what you are trying to achieve. Someone focused on building muscle may need a different protein target compared to someone trying to maintain weight, improve overall nutrition, or support a weight loss plan.
              </p>
              <p>
                This protein needed calculator works as a starting point for planning your daily intake. After finding your target, you can use the food tracking features to compare it with the protein you actually get from meals and everyday foods.
              </p>
            </div>
          </section>

          {/* Section: Protein Calculator Based on Body Weight and Activity Level */}
          <section className="bg-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-sm">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight mb-4">
              Protein Calculator Based on Body Weight and Activity Level
            </h3>
            <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>
                A protein calculator by weight helps estimate protein needs by considering your body weight and daily activity level. Your body weight plays an important role because protein requirements can change depending on your size, fitness routine, and overall goals.
              </p>
              <p>
                A body weight protein calculator can be useful for different fitness levels, from beginners starting a workout routine to athletes with higher training demands. Someone with regular strength training may have different protein needs compared to someone with a less active lifestyle.
              </p>
              <p>
                The weight to protein calculator gives you a starting point for understanding your daily protein target. After finding your recommended range, you can compare it with your actual meals using the protein tracker to see how much protein you are getting from the foods you eat.
              </p>
            </div>
          </section>

          {/* Section: How Many Grams of Protein Do You Need Per Day? */}
          <section className="bg-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-sm">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight mb-4">
              How Many Grams of Protein Do You Need Per Day?
            </h3>
            <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>
                A grams of protein calculator helps you estimate your daily protein target based on your body needs, activity level, and personal goals. Your ideal protein intake is not the same for everyone because factors like exercise routine, fitness level, and nutrition goals can change how much protein you may need.
              </p>
              <p>
                A protein grams calculator gives you a clearer starting point for planning your meals. Someone who exercises regularly may have different daily protein needs compared to someone with a lower activity level or someone focused only on maintaining general health.
              </p>
              <p>
                Use a protein per day calculator to understand your target amount, then compare it with your actual meals using food tracking. This helps you see whether the foods you choose are helping you reach your daily protein goal.
              </p>
            </div>
          </section>

          {/* Section: Protein Calculator for Muscle Gain */}
          <section className="bg-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-5">
              Protein Calculator for Muscle Gain
            </h2>
            <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>
                A protein calculator for muscle gain helps you estimate how much protein you may need to support muscle growth, workout recovery, and your fitness goals. When you combine regular strength training with enough protein, your body has the nutrients it needs to repair and maintain muscle tissue.
              </p>
              <p>
                People focused on muscle gain often track more than protein. A{" "}
                <Link href="/macro-calculator" className="text-primary font-medium hover:underline">
                  macro calculator
                </Link>{" "}
                can help estimate the balance of protein, carbs, and fats needed for their goals.
              </p>
              <p>
                A protein intake calculator for muscle gain can help gym-goers understand their daily protein target based on their body weight, activity level, and training routine. People who lift weights regularly may have different protein needs compared to those with less active lifestyle.
              </p>
              <p>
                Use a protein build muscle calculator as a starting point for planning your meals, then track your actual intake with the food and meal features. This allows you to compare your protein goal with the protein you are getting from real foods throughout the day.
              </p>
            </div>
          </section>

          {/* Section: How Protein Supports Muscle Growth and Recovery */}
          <section className="bg-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-sm">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight mb-4">
              How Protein Supports Muscle Growth and Recovery
            </h3>
            <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>
                Muscle protein plays an important role in repairing and maintaining muscle tissue after exercise. During resistance training, muscles experience stress, and getting enough protein helps provide the building blocks your body uses during the recovery process.
              </p>
              <p>
                A protein build muscle calculator can help you plan your daily protein intake around your training goals. By understanding your target and comparing it with the foods you eat, you can create meals that better support your workout routine.
              </p>
              <p>
                Protein needs can vary depending on factors such as training frequency, fitness level, and overall goals. Tracking your protein intake alongside regular resistance exercise can help you understand whether your meals are providing enough protein to support muscle growth and recovery.
              </p>
            </div>
          </section>

          {/* Section: How Much Protein Should You Eat When Building Muscle? */}
          <section className="bg-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-sm">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight mb-4">
              How Much Protein Should You Eat When Building Muscle?
            </h3>
            <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>
                A protein to gain muscle calculator helps you estimate the amount of protein you may need to support your muscle-building goals. Your target can depend on factors such as body weight, training routine, activity level, and whether you are trying to build muscle, maintain strength, or improve overall fitness.
              </p>
              <p>
                A protein calculator build muscle tool gives you a practical starting point for planning your daily meals. After finding your target, you can compare it with your actual food intake by tracking meals and checking how much protein you are getting from everyday foods.
              </p>
              <p>
                For the best results, protein intake should work together with consistent resistance training, enough calories, and a balanced diet. Tracking your protein regularly helps you understand whether your meals are supporting your fitness goals.
              </p>
            </div>
          </section>

          {/* Section: Protein Calculator for Weight Loss */}
          <section className="bg-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-5">
              Protein Calculator for Weight Loss
            </h2>
            <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>
                A protein calculator for weight loss helps you estimate how much protein you may need while working toward a calorie deficit and healthier eating habits. Protein plays an important role in many weight loss plans because it helps you build balanced meals and maintain adequate nutrition while reducing calories.
              </p>
              <p>
                Creating a calorie deficit is a common approach for weight loss. Our{" "}
                <Link href="/calorie-deficit-calculator" className="text-primary font-medium hover:underline">
                  calorie deficit calculator
                </Link>{" "}
                can help estimate the calorie target that matches your goal.
              </p>
              <p>
                A protein intake for weight loss calculator can help you create a daily protein target based on factors such as your body weight, activity level, and fitness goals. Your protein needs may differ depending on whether you are trying to lose weight while maintaining muscle, improving fitness, or making gradual nutrition changes.
              </p>
              <p>
                Use a protein weight loss calculator to understand your target intake, then track the foods you eat to compare your daily protein with your goal. Combining protein calculations with real meal tracking can make it easier to plan foods that fit your weight loss approach.
              </p>
            </div>
          </section>

          {/* Section: Why Protein Matters During Fat Loss */}
          <section className="bg-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-sm">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight mb-4">
              Why Protein Matters During Fat Loss
            </h3>
            <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>
                Protein for weight loss can help you build balanced meals while working toward a calorie deficit. When calories are reduced, getting enough protein can help support your nutrition goals and provide the nutrients your body needs during a weight loss plan.
              </p>
              <p>
                A high protein diet calculator can help you estimate a daily protein target that fits your body weight, activity level, and goals. Including enough protein in your meals may also help you feel satisfied for longer, making it easier to stay consistent with your eating plan.
              </p>
              <p>
                Maintaining a balanced approach is important during fat loss. Along with protein, your meals should include a variety of foods that provide carbohydrates, healthy fats, vitamins, and minerals. Tracking your protein intake with a calculator can help you understand whether your meals are supporting your overall goals.
              </p>
            </div>
          </section>

          {/* Section: How to Calculate Protein in Everyday Foods */}
          <section className="bg-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-5">
              How to Calculate Protein in Everyday Foods
            </h2>
            <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>
                A protein calculator food tool helps you find the protein content of the foods you actually eat instead of relying only on general daily recommendations. Search for a food, select the serving size, and view the amount of protein, calories, carbohydrates, and fat for that specific portion.
              </p>
              <p>
                If you want to check complete nutrition information for different foods, our{" "}
                <Link href="/nutrition-calculator" className="text-primary font-medium hover:underline">
                  nutrition calculator
                </Link>{" "}
                can help you compare calories and macros.
              </p>
              <p>
                A protein in food calculator is useful because protein amounts can change depending on the quantity you eat. A small serving and a larger serving of the same food can provide very different nutrition results, which is why accurate serving sizes are important for tracking.
              </p>
              <p>
                Use a protein in foods calculator to check everyday items such as chicken breast, eggs, meat, seafood, dairy products, and other common foods. By understanding the protein content of individual foods, you can build meals that better match your daily nutrition goals.
              </p>
            </div>
          </section>

          {/* Section: Protein Examples From Common Foods */}
          <section className="bg-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-sm">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight mb-4">
              Protein Examples From Common Foods
            </h3>
            <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>
                High protein foods come from many different sources, and the amount of protein you get depends on the food type and serving size. Using a protein in foods calculator helps you check the exact protein amount in the portions you actually eat instead of relying on general estimates.
              </p>
              <p>
                Common protein-rich foods include chicken breast, eggs, fish, meat, dairy products, and plant-based options. For example, you can check{" "}
                <Link href="/foods/chicken-breast" className="text-primary font-medium hover:underline">
                  chicken breast nutrition
                </Link>{" "}
                or review essential{" "}
                <Link href="/foods/egg" className="text-primary font-medium hover:underline">
                  egg nutrition facts
                </Link>
                , compare different serving sizes, or see how much protein is added when combining several ingredients into one meal.
              </p>
              <p>
                A food protein calculator is useful when planning meals around specific nutrition goals. Whether you are increasing protein for fitness, managing your daily intake, or simply understanding the foods you eat, tracking different protein sources can help you make more informed meal choices.
              </p>
            </div>
          </section>

          {/* Section: Why Serving Size Changes Your Protein Results */}
          <section className="bg-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-sm">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight mb-4">
              Why Serving Size Changes Your Protein Results
            </h3>
            <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>
                The food serving size you choose directly affects the protein amount shown in your results. A protein amount calculator uses the quantity you enter to estimate the protein, calories, carbohydrates, and fat for that specific portion, so selecting an accurate serving size helps you track your intake more precisely.
              </p>
              <p>
                Portion differences can significantly change the nutrition values of the same food. For example, a smaller serving of chicken breast will provide less protein than a larger serving, even though the food itself stays the same.
              </p>
              <p>
                It is also important to understand the difference between raw and cooked weights when tracking foods. Some foods change in weight after cooking because of water loss or absorption, which can affect how you measure portions. Using consistent serving sizes helps your protein tracking results stay more accurate and easier to compare over time.
              </p>
            </div>
          </section>

          {/* Section: Understanding Protein, Calories, Carbs and Fat */}
          <section className="bg-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-5">
              Understanding Protein, Calories, Carbs and Fat
            </h2>
            <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>
                A protein macros calculator shows more than just protein. It helps you understand the complete nutrition breakdown of your food or meal by showing protein, calories, carbohydrates, and fat together. These values are the main parts of your macronutrient intake and help you see how each food fits into your overall nutrition goals.
              </p>
              <p>
                A macro protein calculator is useful because two foods with similar protein amounts can have very different calorie, carbohydrate, and fat values. For example, a lean protein source and a higher-fat protein source may provide the same amount of protein but affect your total meal differently.
              </p>
              <p>
                Using a calorie and protein calculator allows you to track meals with more detail instead of focusing on only one number. By checking the full macro breakdown, you can make better decisions when planning meals for muscle gain, weight loss, fitness, or everyday nutrition.
              </p>
            </div>

            {/* Table: Macronutrient Breakdown Example */}
            <div className="mt-6 overflow-hidden rounded-xl border border-border/80 shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <caption className="sr-only">Macronutrient Breakdown Example</caption>
                  <thead className="bg-muted/60 text-xs uppercase tracking-wider text-muted-foreground font-bold border-b border-border/80">
                    <tr>
                      <th scope="col" className="py-3.5 px-5">Nutrient</th>
                      <th scope="col" className="py-3.5 px-5">What It Shows</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60 bg-card">
                    <tr className="hover:bg-muted/30 transition-colors">
                      <td className="py-3.5 px-5 font-semibold text-foreground">Protein</td>
                      <td className="py-3.5 px-5 text-muted-foreground">The amount of protein provided by the food or meal</td>
                    </tr>
                    <tr className="hover:bg-muted/30 transition-colors">
                      <td className="py-3.5 px-5 font-semibold text-foreground">Calories</td>
                      <td className="py-3.5 px-5 text-muted-foreground">The total energy content of the selected foods</td>
                    </tr>
                    <tr className="hover:bg-muted/30 transition-colors">
                      <td className="py-3.5 px-5 font-semibold text-foreground">Carbohydrates</td>
                      <td className="py-3.5 px-5 text-muted-foreground">The amount of carbs included in the meal</td>
                    </tr>
                    <tr className="hover:bg-muted/30 transition-colors">
                      <td className="py-3.5 px-5 font-semibold text-foreground">Fat</td>
                      <td className="py-3.5 px-5 text-muted-foreground">The total fat content from the selected foods</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Section: How Protein Contributes to Daily Calories */}
          <section className="bg-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-sm">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight mb-4">
              How Protein Contributes to Daily Calories
            </h3>
            <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>
                Protein contributes to your daily calorie intake by providing energy along with carbohydrates and fats. A protein calories calculator helps you understand how much of your total calorie intake comes from protein based on the foods and portions you select.
              </p>
              <p>
                When you use a calories protein calculator, the result shows how your protein choices fit into your overall meal and daily nutrition plan. Two meals can have similar protein amounts but different calorie totals depending on their carbohydrate and fat content.
              </p>
              <p>
                Understanding protein calories can help you make more informed food choices. By tracking protein alongside total calories and other macros, you can better plan meals that match goals such as muscle gain, weight management, or balanced nutrition.
              </p>
            </div>
          </section>

          {/* Section: Why Tracking More Than Protein Can Help */}
          <section className="bg-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-sm">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight mb-4">
              Why Tracking More Than Protein Can Help
            </h3>
            <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>
                Tracking only protein gives you one part of the picture. A macros calculator helps you understand the full nutrition breakdown of your meals by showing protein along with calories, carbohydrates, and fat.
              </p>
              <p>
                A calorie and protein calculator can help you see how different foods affect your overall meal balance. For example, two meals may contain a similar amount of protein but have different calorie totals because of differences in carbs, fats, sauces, or portion sizes.
              </p>
              <p>
                Looking at your complete macros can make meal planning more practical for different goals. Whether you are building muscle, managing weight, or simply trying to eat a balanced diet, tracking protein alongside other nutrients helps you make better food choices based on the meals you actually eat.
              </p>
            </div>
          </section>

          {/* Section: Frequently Asked Questions About Protein Calculators */}
          <section
            id="faq"
            className="bg-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-sm scroll-mt-20"
            aria-labelledby="faq-heading"
          >
            <h2
              id="faq-heading"
              className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-6"
            >
              Frequently Asked Questions About Protein Calculators
            </h2>

            <div className="divide-y divide-border/60">
              {PROTEIN_CALCULATOR_FAQS.map((faq, idx) => (
                <details
                  key={idx}
                  className="group py-4 sm:py-5 first:pt-0 last:pb-0 [&_summary::-webkit-details-marker]:none"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-bold text-base sm:text-lg text-foreground hover:text-primary transition-colors">
                    <span>{faq.question}</span>
                    <span className="shrink-0 transition-transform duration-200 group-open:rotate-180 text-muted-foreground">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </span>
                  </summary>
                  <div className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed pl-1 space-y-3">
                    {faq.richAnswer ? (
                      faq.richAnswer
                    ) : (
                      faq.answer.split("\n\n").map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))
                    )}
                  </div>
                </details>
              ))}
            </div>
          </section>

          {/* Related Tools & Pillar Hub Navigation */}
          <section
            id="related-tools"
            className="bg-gradient-to-br from-card via-muted/20 to-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                Pillar Hub &amp; Related Nutrition Tools
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight mb-3">
              Explore More Nutrition Calculators &amp; Guides
            </h3>
            <p className="text-sm md:text-base text-muted-foreground mb-6 leading-relaxed">
              Pair your protein calculations with our full suite of nutrition tools and meal guides for comprehensive diet planning.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link
                href="/calorie-calculator"
                className="group p-4 rounded-xl border border-border/70 bg-card hover:bg-muted/40 hover:border-primary/40 transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                    Calorie Calculator
                  </span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-transform" />
                </div>
                <p className="text-xs text-muted-foreground">
                  Estimate your total daily calorie and energy requirements.
                </p>
              </Link>

              <Link
                href="/macro-calculator"
                className="group p-4 rounded-xl border border-border/70 bg-card hover:bg-muted/40 hover:border-primary/40 transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                    Macro Calculator
                  </span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-transform" />
                </div>
                <p className="text-xs text-muted-foreground">
                  Calculate target protein, carbohydrate, and fat splits.
                </p>
              </Link>

              <Link
                href="/calorie-deficit-calculator"
                className="group p-4 rounded-xl border border-border/70 bg-card hover:bg-muted/40 hover:border-primary/40 transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                    Calorie Deficit Calculator
                  </span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-transform" />
                </div>
                <p className="text-xs text-muted-foreground">
                  Determine optimal calorie deficits for healthy fat loss.
                </p>
              </Link>

              <Link
                href="/meal-builder"
                className="group p-4 rounded-xl border border-border/70 bg-card hover:bg-muted/40 hover:border-primary/40 transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                    Meal Builder &amp; Macro Tracker
                  </span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-transform" />
                </div>
                <p className="text-xs text-muted-foreground">
                  Build custom plates &amp; bowls with running real-time totals.
                </p>
              </Link>

              <Link
                href="/guides/panda-express-high-protein-meals"
                className="group p-4 rounded-xl border border-border/70 bg-card hover:bg-muted/40 hover:border-primary/40 transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                    High Protein Meals Guide
                  </span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-transform" />
                </div>
                <p className="text-xs text-muted-foreground">
                  Explore ranked high-protein entrees and optimal combinations.
                </p>
              </Link>

              <Link
                href="/"
                className="group p-4 rounded-xl border border-border/70 bg-card hover:bg-muted/40 hover:border-primary/40 transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                    Panda Express Calculator
                  </span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-transform" />
                </div>
                <p className="text-xs text-muted-foreground">
                  Complete official menu nutrition facts, calories &amp; allergens.
                </p>
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
