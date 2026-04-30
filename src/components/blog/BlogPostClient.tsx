"use client";

import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link2, Check, Facebook } from "lucide-react";

type BlogPostClientProps = {
  shareUrl: string;
  shareTitle: string;
};

export default function BlogPostClient({
  shareUrl,
  shareTitle,
}: BlogPostClientProps) {
  const [copied, setCopied] = useState(false);

  const onCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, [shareUrl]);

  const encoded = encodeURIComponent(shareUrl);
  const titleEnc = encodeURIComponent(shareTitle);
  const twitterHref = `https://twitter.com/intent/tweet?url=${encoded}&text=${titleEnc}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encoded}`;

  return (
    <div className="container max-w-4xl pb-8">
      <div
        className="flex flex-col gap-3 rounded-xl border border-border bg-muted/30 p-4 sm:flex-row sm:items-center sm:justify-between"
        aria-label="Share this post"
      >
        <p className="text-sm font-medium text-foreground calculator-font">
          Share this guide
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="calculator-font"
            onClick={onCopy}
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden />
                Copied
              </>
            ) : (
              <>
                <Link2 className="h-4 w-4" aria-hidden />
                Copy link
              </>
            )}
          </Button>
          <Button variant="outline" size="sm" className="calculator-font" asChild>
            <a href={twitterHref} target="_blank" rel="noopener noreferrer">
              Share on X
            </a>
          </Button>
          <Button variant="outline" size="sm" className="calculator-font" asChild>
            <a href={facebookHref} target="_blank" rel="noopener noreferrer">
              <Facebook className="h-4 w-4" aria-hidden />
              Facebook
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
