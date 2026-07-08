import Image from "next/image";
import Link from "next/link";
import { SITE_AUTHOR } from "@/lib/author-config";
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
            <Link
              href="/about"
              className="inline-block mt-4 text-sm font-semibold text-primary hover:underline calculator-font"
            >
              More about our team →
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
