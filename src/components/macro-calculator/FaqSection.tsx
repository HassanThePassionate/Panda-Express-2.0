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

export const MACRO_CALCULATOR_FAQS: FaqItem[] = [
  {
    question: "What is a macro calculator?",
    answer:
      "A macro calculator is an online tool that estimates your daily protein, carbohydrate, and fat requirements based on your body information, activity level, and fitness goals. It helps create personalized nutrition targets for weight loss, muscle gain, or maintaining your current weight.",
  },
  {
    question: "How accurate is a macro calculator?",
    answer:
      "A macro calculator provides an estimate based on established nutrition formulas and your personal information. Your actual needs may vary depending on factors such as metabolism, training routine, lifestyle, and individual body response.\n\nFor the most accurate results, update your targets as your body changes and adjust your nutrition based on your progress.",
  },
  {
    question: "How many macros should I eat daily?",
    answer:
      "Your daily macro intake depends on your weight, height, age, activity level, and fitness goal. Someone trying to lose weight may need different protein, carbohydrate, and fat amounts compared to someone focused on building muscle.\n\nUsing a personalized macro calculator can help determine a suitable starting point based on your needs.",
  },
  {
    question: "Should I count calories or macros?",
    answer:
      "Counting calories helps you understand your total energy intake, while tracking macros shows how your calories are divided between protein, carbohydrates, and fats.\n\nPeople focused on general weight management may find calorie tracking useful, while those working on muscle growth, body composition, or athletic performance may benefit from tracking macros.",
  },
  {
    question: "What is the best macro ratio for weight loss?",
    answer:
      "The best macro ratio for weight loss depends on your body and lifestyle. Many weight loss plans include higher protein intake to support lean muscle, while carbohydrates and fats are adjusted based on calorie needs and personal preferences.",
  },
  {
    question: "Can a macro calculator help build muscle?",
    answer:
      "Yes, a macro calculator can help create nutrition targets that support muscle growth by estimating your calorie needs and providing protein, carbohydrate, and fat recommendations. When combined with resistance training and proper recovery, a balanced macro plan can support muscle development.",
  },
  {
    question: "Are macros more important than calories?",
    answer:
      "Calories determine whether your body gains, maintains, or loses weight, while macros determine how those calories are distributed. Both are important because a balanced macro intake helps support energy, recovery, and overall nutrition quality.",
  },
  {
    question: "How often should I update my macros?",
    answer:
      "You should review your macro targets when your body weight, activity level, training routine, or fitness goals change. Regular adjustments help keep your nutrition plan aligned with your current needs.",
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
        Frequently Asked Questions About Macros and Macro Calculator
      </h2>

      <Accordion type="single" collapsible className="w-full space-y-3">
        {MACRO_CALCULATOR_FAQS.map((faq, index) => (
          <AccordionItem
            key={index}
            value={`faq-item-${index}`}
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
