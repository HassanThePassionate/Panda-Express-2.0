import { HelpCircle, ChevronDown } from "lucide-react";

export type GuideFaqEntry = {
  question: string;
  answer: string;
};

type GuideHomeStyleFaqProps = {
  items: readonly GuideFaqEntry[];
};

/** Matches HomeBelowCalculator FAQ: Help Center badge, title, details-animate + ChevronDown. */
export function GuideHomeStyleFaq({ items }: GuideHomeStyleFaqProps) {
  return (
    <div className="rounded-2xl border border-border/60 shadow-soft bg-background p-6 md:p-8">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 calculator-font">
          <HelpCircle className="h-4 w-4" aria-hidden />
          Help Center
        </div>
        <h2
          id="faq-heading"
          className="text-3xl md:text-4xl font-bold text-foreground mb-0 calculator-font"
        >
          Frequently Asked Questions (FAQs)
        </h2>
      </div>

      <div className="space-y-4">
        {items.map((item, i) => (
          <div key={i}>
            <details className="group details-animate bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow">
              <summary className="list-none cursor-pointer flex w-full items-center justify-between gap-2 text-left font-medium text-foreground hover:no-underline py-4 calculator-font [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <div className="details-animate-panel">
                <div className="details-animate-panel-inner">
                  <div className="text-muted-foreground pb-4 calculator-font leading-relaxed">{item.answer}</div>
                </div>
              </div>
            </details>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Full-width FAQ block with matching JSON-LD via getFaqPageSchema(items). */
export function PageFaqSection({
  items,
  className,
}: GuideHomeStyleFaqProps & { className?: string }) {
  return (
    <section
      id="faq"
      className={className ?? "py-12 md:py-16"}
      aria-labelledby="faq-heading"
    >
      <div className="container max-w-4xl mx-auto px-4">
        <GuideHomeStyleFaq items={items} />
      </div>
    </section>
  );
}
