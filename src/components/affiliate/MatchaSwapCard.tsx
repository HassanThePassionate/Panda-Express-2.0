import { MATCHA_AWIN_DEEP_LINK } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type MatchaSwapCardProps = {
  /** Full card after beverages table; compact fits inside the tips list. */
  variant?: "default" | "compact";
  className?: string;
};

/**
 * Contextual affiliate CTA for a soda → matcha swap.
 */
export function MatchaSwapCard({
  variant = "default",
  className,
}: MatchaSwapCardProps) {
  if (variant === "compact") {
    if (!MATCHA_AWIN_DEEP_LINK) {
      return (
        <li
          className={cn(
            "flex items-start gap-3 text-muted-foreground text-base md:text-lg",
            className,
          )}
        >
          <span className="text-primary font-semibold mt-1">•</span>
          <span>
            Pick water or low sugar drinks instead of sweet beverages.
          </span>
        </li>
      );
    }

    return (
      <li className={cn("list-none", className)}>
        <a
          href={MATCHA_AWIN_DEEP_LINK}
          target="_blank"
          rel="nofollow sponsored noopener"
          className="flex items-center gap-4 rounded-xl border border-green-200 bg-green-50 p-4 transition-colors hover:border-green-300 hover:bg-green-100/80"
        >
          <img
            src="/matcha.webp"
            alt="Ceremonial grade matcha powder tin"
            className="h-16 w-16 shrink-0 rounded-lg object-cover"
            width={64}
            height={64}
            loading="lazy"
          />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-green-900 calculator-font">
              Pick water or low sugar drinks instead of sweet beverages.
            </p>
            <p className="mt-1 text-xs text-green-700 calculator-font">
              Or try a home matcha latte — clean energy without the sugar crash.
            </p>
          </div>
          <span className="shrink-0 self-center rounded-full bg-green-700 px-4 py-2 text-xs font-semibold text-white">
            Try Matcha
          </span>
        </a>
      </li>
    );
  }

  if (!MATCHA_AWIN_DEEP_LINK) return null;

  return (
    <div
      className={cn(
        "my-4 flex items-center gap-4 rounded-xl border border-green-200 bg-green-50 p-4",
        className,
      )}
    >
      <img
        src="/matcha.webp"
        alt="Ceremonial grade matcha powder tin"
        className="h-16 w-16 shrink-0 rounded-lg object-cover"
        width={64}
        height={64}
        loading="lazy"
      />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-green-900 calculator-font">
          Sugar crash se bachna hai? Ghar pe matcha latte try karo.
        </p>
        <p className="mt-1 text-xs text-green-700 calculator-font">
          Swap the soda — save 100+ grams of sugar. A home matcha latte gives
          clean energy without the crash.
        </p>
      </div>
      <a
        href={MATCHA_AWIN_DEEP_LINK}
        target="_blank"
        rel="nofollow sponsored noopener"
        className="shrink-0 rounded-full bg-green-700 px-4 py-2 text-xs font-semibold text-white hover:bg-green-800"
      >
        Try Matcha
      </a>
    </div>
  );
}
