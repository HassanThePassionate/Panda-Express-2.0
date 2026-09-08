import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

export const PROTEIN_CALCULATOR_FAQS: FaqItem[] = [
  {
    question: "How Much Protein Should I Eat Per Day?",
    answer:
      "The amount of protein you should eat per day depends on your body weight, activity level, age, and personal goals. For general health, most adults need around 0.8–1.0 grams of protein per kilogram of body weight per day.\n\nPeople who exercise regularly, build muscle, or want to lose fat while maintaining muscle may need a higher intake, typically ranging from 1.2–2.4 grams per kilogram per day.\n\nUsing a protein intake calculator can help estimate a daily protein target based on your individual needs.",
  },
  {
    question: "How Much Protein Do I Need to Build Muscle?",
    answer:
      "To build muscle, most people who perform resistance training need around 1.6–2.2 grams of protein per kilogram of body weight per day.\n\nFor example, a person weighing 75 kg may need approximately 120–165 grams of protein daily to support muscle growth when combined with consistent strength training and adequate calories.",
  },
  {
    question: "How Much Protein Do I Need for Weight Loss?",
    answer:
      "During weight loss, protein needs are often higher because protein helps support lean muscle while reducing calories. A common recommendation for preserving muscle during fat loss is around 1.8–2.4 grams of protein per kilogram of body weight per day.\n\nThe exact amount depends on factors such as current weight, activity level, calorie deficit, and fitness goals.",
  },
  {
    question: "Can You Eat Too Much Protein?",
    answer:
      "Yes, it is possible to consume more protein than your body needs for your goals. Extremely high protein intake does not automatically lead to better results if your overall nutrition and training are not balanced.\n\nMost healthy adults can safely follow recommended protein ranges, but individuals with existing health conditions should consult a healthcare professional before making major dietary changes.",
  },
  {
    question: "Should Protein Intake Be Based on Body Weight or Lean Body Mass?",
    answer:
      "For most people, protein intake can be estimated using total body weight. This method works well for general health, fitness, and muscle-building goals.\n\nFor individuals with very high body fat levels or those seeking greater precision, calculating protein needs based on lean body mass may provide a more accurate estimate.",
  },
  {
    question: "How Much Protein Do I Need Per Meal?",
    answer:
      "Many people divide their daily protein intake across 3–4 meals to make reaching their target easier. A common range is around 25–45 grams of protein per meal, depending on body size, total daily protein needs, and fitness goals.\n\nThe most important factor is reaching your overall daily protein target consistently.",
  },
  {
    question: "Are Plant-Based Proteins Enough to Meet Protein Needs?",
    answer:
      "Yes, plant-based foods can provide enough protein when consumed as part of a balanced diet. Foods such as lentils, beans, tofu, tempeh, soy products, nuts, and seeds can contribute significantly to daily protein intake.\n\nCombining different plant protein sources throughout the day can help provide a variety of essential amino acids.",
  },
  {
    question: "Does Protein Intake Change With Age?",
    answer:
      "Yes, protein needs can change with age. Older adults may require slightly higher protein intake because the body becomes less responsive to dietary protein over time.\n\nMany older adults benefit from approximately 1.0–1.2 grams of protein per kilogram of body weight per day, along with regular physical activity.",
  },
];

export const FaqSection: React.FC = () => {
  return (
    <section
      id="faq"
      className="bg-card rounded-2xl border border-border/80 p-6 md:p-10 shadow-soft scroll-mt-20"
      aria-labelledby="faq-heading"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
          <HelpCircle className="w-4 h-4" />
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-primary calculator-font">
          Frequently Asked Questions
        </span>
      </div>

      <h2
        id="faq-heading"
        className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 tracking-tight"
      >
        Frequently Asked Questions About Protein Intake
      </h2>

      <Accordion type="single" collapsible className="w-full space-y-3">
        {PROTEIN_CALCULATOR_FAQS.map((faq, index) => (
          <AccordionItem
            key={index}
            value={`item-${index}`}
            className="border border-border/70 rounded-xl px-4 py-1 data-[state=open]:bg-muted/20 transition-colors"
          >
            <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline py-4 text-sm sm:text-base">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-4 pt-1 whitespace-pre-line">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
};
