"use client";

import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";
import { DINNER_CALENDAR_FAQS } from "@/data/dinner-calendar-data";

export const FaqSection: React.FC = () => {
  return (
    <section className="py-8 bg-card rounded-xl border border-border p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-6">
        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          <HelpCircle className="h-4 w-4" />
        </div>
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-foreground calculator-font">
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-muted-foreground">
            Everything you need to know about planning meals and using the weekly dinner calendar tool.
          </p>
        </div>
      </div>

      <Accordion type="single" collapsible className="w-full space-y-2">
        {DINNER_CALENDAR_FAQS.map((faq, index) => (
          <AccordionItem
            key={index}
            value={`item-${index}`}
            className="border border-border/80 rounded-lg px-4 bg-background"
          >
            <AccordionTrigger className="text-sm font-semibold text-foreground hover:no-underline py-3 text-left calculator-font">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-xs text-muted-foreground leading-relaxed pb-3">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
};
