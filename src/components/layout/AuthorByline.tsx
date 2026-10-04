import Image from "next/image";
import Link from "next/link";
import { format, parseISO } from "date-fns";
import { Calendar, ShieldCheck } from "lucide-react";
import { SITE_AUTHOR, SITE_REVIEWER } from "@/lib/author-config";
import { cn } from "@/lib/utils";

type AuthorBylineProps = {
  date?: string;
  className?: string;
  showReviewer?: boolean;
};

export function AuthorByline({
  date,
  className,
  showReviewer = true,
}: AuthorBylineProps) {
  const displayDate = date ? format(parseISO(date), "MMMM d, yyyy") : null;

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs sm:text-sm text-muted-foreground calculator-font",
        className,
      )}
    >
      <div className="inline-flex items-center gap-2">
        <Image
          src={SITE_AUTHOR.photo}
          alt={SITE_AUTHOR.name}
          width={28}
          height={28}
          className="h-7 w-7 rounded-full object-cover border border-primary/25 shrink-0"
        />
        <span>
          Written by{" "}
          <Link
            href="/about"
            className="font-medium text-foreground hover:text-primary transition-colors underline-offset-2 hover:underline"
          >
            {SITE_AUTHOR.name}
          </Link>
        </span>
      </div>

      {showReviewer && (
        <>
          <span className="hidden sm:inline text-muted-foreground/40">•</span>
          <div className="inline-flex items-center gap-1.5 text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden />
            <span>
              Reviewed by{" "}
              <Link
                href="/about"
                className="font-medium text-foreground hover:text-primary transition-colors underline-offset-2 hover:underline"
              >
                {SITE_REVIEWER.name}
              </Link>
            </span>
          </div>
        </>
      )}

      {displayDate && (
        <>
          <span className="hidden sm:inline text-muted-foreground/40">•</span>
          <div className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden />
            <span>
              Updated:{" "}
              <time dateTime={date} className="font-medium text-foreground">
                {displayDate}
              </time>
            </span>
          </div>
        </>
      )}
    </div>
  );
}
