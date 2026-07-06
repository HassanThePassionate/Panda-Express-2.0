import Link from "next/link";
import { Calculator } from "lucide-react";

export function CalculatorCTA() {
  return (
    <div className="rounded-2xl border border-primary/25 bg-primary/5 p-5 md:p-6 not-prose">
      <div className="flex items-start gap-3">
        <Calculator className="h-6 w-6 text-primary shrink-0 mt-0.5" aria-hidden />
        <div>
          <h2 className="text-lg font-bold text-foreground calculator-font mb-2">
            Try the free nutrition calculator
          </h2>
          <p className="text-sm text-muted-foreground calculator-font leading-relaxed mb-4">
            Stack entrées and sides, watch calories and macros update instantly,
            and compare combinations before you order.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground calculator-font hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Open calculator
          </Link>
        </div>
      </div>
    </div>
  );
}
