"use client";

import { format, parseISO } from "date-fns";
import { Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

type LastUpdatedProps = {
  date: string;
  className?: string;
};

export function LastUpdated({ date, className }: LastUpdatedProps) {
  const display = format(parseISO(date), "MMMM d, yyyy");

  return (
    <p
      className={cn(
        "inline-flex flex-wrap items-center gap-2 text-sm text-muted-foreground calculator-font",
        className,
      )}
    >
      <Calendar className="h-4 w-4 shrink-0 text-primary" aria-hidden />
      <span>
        Last updated:{" "}
        <time dateTime={date} className="font-medium text-foreground">
          {display}
        </time>
      </span>
    </p>
  );
}
