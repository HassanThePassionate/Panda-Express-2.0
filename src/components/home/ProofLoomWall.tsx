"use client";

import { useEffect, useState } from "react";
import { Heart, Star } from "lucide-react";

const WIDGET_ID = "widget_1796986440885_u3jre";
const WIDGET_SRC =
  "https://studio.proofloom.app/widgets/widget_1796986440885_u3jre?t=wall_of_love_classic&l=wall_of_love&th=light&ws=ws_1796986351019_0dy5t";
const WIDGET_ORIGIN = "https://studio.proofloom.app";
const MIN_HEIGHT = 400;
const MAX_HEIGHT = 6000;
const INITIAL_HEIGHT = 700;

/**
 * ProofLoom Wall of Love for the Panda Express Nutrition Calculator.
 * Shows real visitor reviews collected through Product Hunt and the
 * widget's "Leave a testimonial" button (Panda Express Feedback form).
 */
export function ProofLoomWall() {
  const [height, setHeight] = useState(INITIAL_HEIGHT);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== WIDGET_ORIGIN) return;
      const data = event.data as
        | { type?: unknown; widgetId?: unknown; height?: unknown }
        | null;
      if (!data || data.type !== "proofloom:resize") return;
      if (data.widgetId !== WIDGET_ID) return;
      if (typeof data.height !== "number" || !Number.isFinite(data.height)) {
        return;
      }
      setHeight(
        Math.min(MAX_HEIGHT, Math.max(MIN_HEIGHT, Math.ceil(data.height))),
      );
    }

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  if (failed) return null;

  return (
    <section
      className="py-14 md:py-20 bg-gradient-to-b from-background via-primary/5 to-background"
      aria-labelledby="visitor-testimonials-heading"
    >
      <div className="container px-3 md:px-4 lg:px-6">
        <div className="text-center mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 calculator-font">
            <Heart className="h-4 w-4 fill-current" aria-hidden />
            Wall of Love
          </div>
          <h2
            id="visitor-testimonials-heading"
            className="text-3xl md:text-4xl font-bold text-foreground calculator-font"
          >
            What visitors are saying
          </h2>
          <div className="mt-4 flex flex-col items-center gap-1.5">
            <div
              className="flex items-center gap-1"
              role="img"
              aria-label="Rated 5.0 out of 5 stars"
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-5 w-5 fill-amber-400 text-amber-400"
                  aria-hidden
                />
              ))}
            </div>
            <p className="text-sm font-semibold text-foreground calculator-font">
              5.0 from 3 verified reviews
            </p>
          </div>
          <p className="text-muted-foreground calculator-font text-base md:text-lg mt-3 max-w-2xl mx-auto">
            Real reviews from visitors who found this calculator on Product
            Hunt. Tried it yourself? Leave a testimonial and help other Panda
            Express fans plan their meals.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card shadow-soft">
            <div
              className="h-1.5 w-full bg-gradient-to-r from-[#D62300] via-primary to-amber-400"
              aria-hidden
            />
            <div className="p-2 sm:p-4">
              <iframe
                src={WIDGET_SRC}
                title="Visitor testimonials for the Panda Express Nutrition Calculator"
                loading="lazy"
                onError={() => setFailed(true)}
                style={{ width: "100%", height: `${height}px`, border: "none" }}
              />
            </div>
          </div>
          <p className="text-center text-sm text-muted-foreground calculator-font mt-4">
            Powered by{" "}
            <a
              href="https://proofloom.app"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-foreground"
            >
              ProofLoom
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
