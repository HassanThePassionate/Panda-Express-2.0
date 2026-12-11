"use client";

import { useEffect, useState } from "react";

const WIDGET_ID = "widget_1796986440885_u3jre";
const WIDGET_SRC =
  "https://studio.proofloom.app/widgets/widget_1796986440885_u3jre?t=testimonial_masonry&l=wall_of_love&th=light&ws=ws_1796986351019_0dy5t";
const WIDGET_ORIGIN = "https://studio.proofloom.app";
const MIN_HEIGHT = 400;
const MAX_HEIGHT = 6000;
const INITIAL_HEIGHT = 700;

/**
 * ProofLoom Wall of Love for the Panda Express Nutrition Calculator.
 * Testimonials are collected from real visitors through the widget's
 * "Leave a testimonial" button (Panda Express Feedback form).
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
      className="py-12 md:py-16 bg-background"
      aria-labelledby="visitor-testimonials-heading"
    >
      <div className="container px-3 md:px-4 lg:px-6">
        <div className="text-center mb-8 md:mb-10">
          <h2
            id="visitor-testimonials-heading"
            className="text-3xl md:text-4xl font-bold text-foreground calculator-font"
          >
            What visitors are saying
          </h2>
          <p className="text-muted-foreground calculator-font text-base md:text-lg mt-3 max-w-2xl mx-auto">
            Real testimonials from people who use this calculator. Tried it
            yourself? Leave a testimonial and help other Panda Express fans
            plan their meals.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <iframe
            src={WIDGET_SRC}
            title="Visitor testimonials for the Panda Express Nutrition Calculator"
            loading="lazy"
            onError={() => setFailed(true)}
            style={{ width: "100%", height: `${height}px`, border: "none" }}
          />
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
