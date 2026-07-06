"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4 text-center">
      <AlertTriangle className="h-12 w-12 text-primary mb-4" aria-hidden />
      <h1 className="text-2xl font-bold text-foreground calculator-font mb-2">
        Something went wrong
      </h1>
      <p className="text-muted-foreground calculator-font max-w-md mb-6 leading-relaxed">
        We could not load this page. Please try again or return to the calculator.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Button type="button" onClick={reset} className="calculator-font">
          Try again
        </Button>
        <Button type="button" variant="outline" asChild className="calculator-font">
          <Link href="/">Go home</Link>
        </Button>
      </div>
    </div>
  );
}
