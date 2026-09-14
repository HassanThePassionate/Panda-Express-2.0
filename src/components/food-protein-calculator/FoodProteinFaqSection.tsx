import React from "react";
import { HelpCircle } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

export const FOOD_PROTEIN_FAQS: FaqItem[] = [
  {
    question: "How do I calculate the protein content of any food?",
    answer:
      "To find the protein content of any food, weigh your portion in grams or ounces and multiply it by the food's protein percentage per 100 grams. For example, cooked boneless chicken breast contains approximately 31g of protein per 100g. If your portion is 170g (about 6 oz), calculate 1.70 × 31 = 52.7 grams of protein. Our interactive calculator handles all conversions automatically across grams, ounces, cups, and pieces.",
  },
  {
    question: "Should I measure meat raw or cooked for calculating protein?",
    answer:
      "Always measure meat according to the specific state selected in your calculator. Raw meat loses roughly 20% to 25% of its weight in moisture during cooking. Therefore, 100g of raw chicken breast yields around 22.5g of protein, whereas 100g of cooked chicken breast contains around 31g of protein because the protein becomes more concentrated as water evaporates.",
  },
  {
    question: "Which foods have the highest protein density per calorie?",
    answer:
      "The highest protein density foods provide the maximum amount of protein for the fewest calories. The top contenders include liquid egg whites (over 21g protein per 100 kcal), canned light tuna in water (approx. 22g protein per 100 kcal), boneless skinless chicken breast (approx. 19g protein per 100 kcal), nonfat plain Greek yogurt, and whey protein isolate.",
  },
  {
    question: "What is the highest protein item on the Panda Express menu?",
    answer:
      "The single highest protein entree at Panda Express is Grilled Teriyaki Chicken, delivering 36 grams of protein and only 275 calories per 6 oz serving without sauce. Other strong high-protein options include Black Pepper Sirloin Steak (19g protein), String Bean Chicken Breast (14g protein), and Mushroom Chicken (13g protein).",
  },
  {
    question: "Can I hit my protein goal with plant-based foods alone?",
    answer:
      "Yes, you can readily hit your daily protein targets on a plant-based diet by combining rich sources such as extra firm tofu (10g protein/100g), tempeh (20g protein/100g), edamame, lentils, chickpeas, and vegan protein powders (pea or rice protein isolate). Combining legumes with whole grains like quinoa or brown rice ensures a complete spectrum of essential amino acids.",
  },
  {
    question: "How much protein can the body absorb in one meal?",
    answer:
      "Your body can absorb virtually all the protein you consume, but the amount that directly stimulates Muscle Protein Synthesis (MPS) typically caps around 25g to 45g of high-quality protein per meal. For optimal recovery and satiety, research recommends distributing your daily protein intake evenly across 3 to 5 meals throughout the day.",
  },
];

export const FoodProteinFaqSection: React.FC = () => {
  return (
    <section
      id="faq"
      className="bg-card rounded-2xl border border-border/80 p-6 sm:p-8 md:p-10 shadow-soft scroll-mt-20"
      aria-labelledby="faq-heading"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
          <HelpCircle className="w-4 h-4" />
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
          Frequently Asked Questions
        </span>
      </div>

      <h2
        id="faq-heading"
        className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mb-6"
      >
        Frequently Asked Questions About Food Protein Content
      </h2>

      <div className="divide-y divide-border/60">
        {FOOD_PROTEIN_FAQS.map((faq, idx) => (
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
            <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed pl-1">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
};
