import Image from "next/image";
import Link from "next/link";
import { SITE_AUTHOR, SITE_REVIEWER } from "@/lib/author-config";
import { cn } from "@/lib/utils";

type AuthorCardProps = {
  variant?: "compact" | "featured";
  className?: string;
};

export function AuthorCard({ variant = "compact", className }: AuthorCardProps) {
  if (variant === "featured") {
    return (
      <div
        className={cn(
          "rounded-2xl border border-border/60 bg-card p-6 md:p-8 shadow-soft",
          className,
        )}
      >
        <div className="flex flex-col sm:flex-row gap-6 items-start">
          <Image
            src={SITE_AUTHOR.photo}
            alt={SITE_AUTHOR.photoAlt}
            width={120}
            height={120}
            className="h-28 w-28 rounded-full object-cover border-2 border-primary/20 shrink-0"
          />
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-primary calculator-font mb-1">
              Written by
            </p>
            <h3 className="text-xl md:text-2xl font-bold text-foreground calculator-font">
              {SITE_AUTHOR.name}
            </h3>
            <p className="text-sm font-medium text-muted-foreground calculator-font mt-1">
              {SITE_AUTHOR.credentials}
            </p>
            <p className="text-muted-foreground calculator-font text-base leading-relaxed mt-4">
              {SITE_AUTHOR.bio}
            </p>
            <div className="mt-4 pt-3 border-t border-border/50 flex flex-wrap items-center gap-2 text-xs text-muted-foreground calculator-font">
              <span className="font-semibold text-foreground">Editorial review:</span>
              <span>
                Verified by <Link href="/about" className="font-medium text-foreground hover:underline">{SITE_REVIEWER.name}</Link> ({SITE_REVIEWER.credentials}) against official Panda Express nutrition statements.
              </span>
            </div>
            <Link
              href="/about"
              className="inline-block mt-3 text-sm font-semibold text-primary hover:underline calculator-font"
            >
              More about our team &amp; data methodology →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <aside
      className={cn(
        "not-prose flex items-start gap-4 rounded-xl border border-border/60 bg-muted/30 p-4 md:p-5",
        className,
      )}
      aria-label={`About the author, ${SITE_AUTHOR.name}`}
    >
      <Image
        src={SITE_AUTHOR.photo}
        alt={SITE_AUTHOR.photoAlt}
        width={64}
        height={64}
        className="h-16 w-16 rounded-full object-cover border border-primary/15 shrink-0"
      />
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground calculator-font">
          Written by
        </p>
        <p className="font-semibold text-foreground calculator-font">{SITE_AUTHOR.name}</p>
        <p className="text-sm text-muted-foreground calculator-font mt-0.5">
          {SITE_AUTHOR.credentials}
        </p>
        <p className="text-sm text-muted-foreground calculator-font mt-2 leading-relaxed line-clamp-2">
          {SITE_AUTHOR.bio}
        </p>
      </div>
    </aside>
  );
}
