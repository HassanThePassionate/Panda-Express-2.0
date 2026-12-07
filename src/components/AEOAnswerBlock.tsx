// Short direct-answer block placed near the top of key pages so search
// engines and AI answers can lift a concise, sourced answer.
export function AEOAnswerBlock({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  return (
    <div
      className="container max-w-5xl mx-auto px-4 pt-6"
      itemScope
      itemType="https://schema.org/Answer"
    >
      <div className="rounded-2xl border border-border/60 bg-card p-5 md:p-6 shadow-soft">
        <h2 className="text-lg md:text-xl font-bold text-foreground calculator-font mb-2">
          {question}
        </h2>
        <p
          className="text-base text-muted-foreground leading-relaxed calculator-font"
          itemProp="text"
        >
          {answer}
        </p>
      </div>
    </div>
  );
}
