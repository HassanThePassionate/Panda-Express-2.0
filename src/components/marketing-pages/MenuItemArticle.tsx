import Link from "next/link";
import { AuthorCard } from "@/components/layout/AuthorCard";
import type { MenuItemArticle as MenuItemArticleType } from "@/lib/menu-item/generateMenuItemArticle";

type Props = {
  article: MenuItemArticleType;
  itemName: string;
};

function renderInlineBold(text: string) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="text-foreground font-semibold">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export function MenuItemArticle({ article }: Props) {
  return (
    <div className="max-w-3xl mx-auto mt-12 space-y-10 article-content">
      {article.sections.map((section) => (
        <article key={section.id} aria-labelledby={section.id}>
          <h2
            id={section.id}
            className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 pb-2 border-b border-border/50 scroll-mt-24"
          >
            {section.title}
          </h2>

          <div className="space-y-4 text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
            {section.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{renderInlineBold(paragraph)}</p>
            ))}

            {section.id === "meal-combos" && article.mealCombos.length > 0 && (
              <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                {article.mealCombos.map((combo) => (
                  <li key={combo.id}>
                    <Link
                      href={`/item/${combo.id}`}
                      className="text-primary font-semibold hover:underline"
                    >
                      {combo.name}
                    </Link>
                    {combo.note ? `: ${combo.note}` : null}
                  </li>
                ))}
              </ul>
            )}

            {section.id === "pairings" && article.pairings.length > 0 && (
              <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                {article.pairings.map((pairing) => (
                  <li key={pairing.id}>
                    <Link
                      href={`/item/${pairing.id}`}
                      className="text-primary font-semibold hover:underline"
                    >
                      {pairing.name}
                    </Link>
                    {pairing.note ? `: ${pairing.note}` : null}
                  </li>
                ))}
              </ul>
            )}

            {section.bullets && section.bullets.length > 0 && section.id !== "pairings" && (
              <ul className="list-disc pl-6 space-y-2 marker:text-primary">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </div>
        </article>
      ))}

      <section aria-labelledby="item-faq-heading" className="not-prose">
        <h2
          id="item-faq-heading"
          className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 pb-2 border-b border-border/50 scroll-mt-24"
        >
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {article.faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-border/60 bg-card/50 px-4 py-1 open:bg-card open:shadow-md"
            >
              <summary className="cursor-pointer list-none py-4 font-semibold text-foreground calculator-font [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded">
                <span className="inline-flex w-full items-center justify-between gap-2">
                  {faq.question}
                  <span
                    className="text-muted-foreground text-sm group-open:rotate-180 transition-transform"
                    aria-hidden
                  >
                    ▾
                  </span>
                </span>
              </summary>
              <div className="border-t border-border/40 pb-4 pt-2 text-muted-foreground calculator-font leading-relaxed text-base">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </section>

      <section aria-labelledby="build-meal-heading">
        <h2
          id="build-meal-heading"
          className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4 pb-2 border-b border-border/50 scroll-mt-24"
        >
          Build this meal
        </h2>
        <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed mb-4">
          {article.mealBuilderCta}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/meal-builder#builder"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground calculator-font hover:bg-primary/90 transition-colors"
          >
            Open Meal Builder
          </Link>
          <Link
            href="/#calculator"
            className="inline-flex items-center justify-center rounded-lg border border-border px-6 py-3 text-sm font-semibold text-foreground calculator-font hover:bg-muted/50 transition-colors"
          >
            Open Nutrition Calculator
          </Link>
        </div>
      </section>

      <AuthorCard variant="compact" className="mt-8" />

      {article.resourceLinks.length > 0 && (
        <nav aria-label="Related pages" className="text-sm calculator-font">
          <p className="text-muted-foreground mb-2">Related pages</p>
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {article.resourceLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-primary font-semibold hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
