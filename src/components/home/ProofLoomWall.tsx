"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Heart, Star } from "lucide-react";

const WIDGET_ID = "widget_1796986440885_u3jre";
const WIDGET_SRC =
  "https://studio.proofloom.app/widgets/widget_1796986440885_u3jre?t=wall_of_love_classic&l=wall_of_love&th=light&ws=ws_1796986351019_0dy5t";
const WIDGET_ORIGIN = "https://studio.proofloom.app";
const WIDGET_ORIGINS = [
  "https://studio.proofloom.app",
  "https://proofloom.app",
  "https://widgets.proofloom.app",
];
const MIN_HEIGHT = 400;
// Generous ceiling: on a phone the wall is a single column, and after
// "Load more" a long wall easily passes the old 6000px cap, which cut
// the bottom cards off.
const MAX_HEIGHT = 20000;
const INITIAL_HEIGHT = 700;
// Extra pixels so the bottom cards and button are never clipped.
const HEIGHT_BUFFER_PX = 32;

type ResizeMessage = {
  type?: unknown;
  widgetId?: unknown;
  widget_id?: unknown;
  height?: unknown;
  contentHeight?: unknown;
  scrollHeight?: unknown;
  iframeHeight?: unknown;
  payload?: unknown;
  data?: unknown;
};

function parseHeight(value: unknown): number | null {
  const numeric =
    typeof value === "number"
      ? value
      : typeof value === "string" && value.trim() !== ""
        ? Number(value.replace(/px$/i, ""))
        : NaN;
  return Number.isFinite(numeric) && numeric > 0 ? numeric : null;
}

function asMessage(data: unknown): ResizeMessage | null {
  if (typeof data === "string") {
    try {
      const parsed: unknown = JSON.parse(data);
      return parsed && typeof parsed === "object"
        ? (parsed as ResizeMessage)
        : null;
    } catch {
      return null;
    }
  }
  return data && typeof data === "object" ? (data as ResizeMessage) : null;
}

function reportedHeight(message: ResizeMessage): number | null {
  const direct =
    parseHeight(message.height) ??
    parseHeight(message.contentHeight) ??
    parseHeight(message.scrollHeight) ??
    parseHeight(message.iframeHeight);
  if (direct !== null) return direct;
  const nested = asMessage(message.payload) ?? asMessage(message.data);
  return nested ? reportedHeight(nested) : null;
}

/**
 * ProofLoom Wall of Love for the Panda Express Nutrition Calculator.
 * Shows real visitor reviews collected through Product Hunt and the
 * widget's "Leave a testimonial" button (Panda Express Feedback form).
 *
 * The wall sits directly on the page (no big card around it) and the
 * iframe height follows the widget's resize messages, so the full wall
 * shows and keeps growing after "Load more" instead of cutting the
 * bottom cards off at a fixed height.
 */
export function ProofLoomWall() {
  const [height, setHeight] = useState(INITIAL_HEIGHT);
  const [failed, setFailed] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const lastReportedHeightRef = useRef<number | null>(null);
  const allowShrinkRef = useRef(false);

  const requestResize = useCallback(() => {
    iframeRef.current?.contentWindow?.postMessage(
      { type: "proofloom:request-resize", widgetId: WIDGET_ID },
      WIDGET_ORIGIN,
    );
  }, []);

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (!WIDGET_ORIGINS.includes(event.origin)) return;
      const fromOwnIframe =
        iframeRef.current !== null &&
        event.source === iframeRef.current.contentWindow;
      const message = asMessage(event.data);
      if (!message || typeof message.type !== "string") return;
      if (message.type === "proofloom:ready") {
        if (fromOwnIframe || message.widgetId === WIDGET_ID) requestResize();
        return;
      }
      const knownType =
        message.type.startsWith("proofloom:") ||
        (message.type === "resize" && fromOwnIframe);
      if (!knownType) return;
      // The iframe window identity is the strongest signal; the widget
      // id in the payload is only a fallback, because requiring the
      // payload id alone left the wall stuck at the placeholder height
      // when the widget reported a different id shape.
      const payloadId = message.widgetId ?? message.widget_id;
      if (!fromOwnIframe && payloadId !== WIDGET_ID) return;
      const reported = reportedHeight(message);
      if (reported === null) return;
      // A repeated report of the same height is ignored, which stops
      // any feedback loop if the widget measures its own viewport.
      if (
        lastReportedHeightRef.current !== null &&
        Math.abs(reported - lastReportedHeightRef.current) <= 1
      ) {
        return;
      }
      lastReportedHeightRef.current = reported;
      const allowShrink = allowShrinkRef.current;
      allowShrinkRef.current = false;
      const next = Math.min(
        MAX_HEIGHT,
        Math.max(MIN_HEIGHT, Math.ceil(reported) + HEIGHT_BUFFER_PX),
      );
      setHeight((current) => {
        // Growth is always applied (that is what "Load more" needs).
        // The wall never shrinks on its own, so a transient smaller
        // report while more cards load cannot cut it; shrinking is
        // only allowed after the parent window itself resizes.
        if (next < current && !allowShrink) return current;
        if (next < current && current - next <= 8) return current;
        return next;
      });
    }

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [requestResize]);

  // A resize message can be missed (posted before this listener was
  // registered, or the widget only measures when asked), so while the
  // wall is on screen we periodically ask the widget to report its
  // height again. That is what makes the wall grow after "Load more"
  // even if the widget does not announce the change itself.
  useEffect(() => {
    const timers = [300, 1000, 2500].map((delay) =>
      window.setTimeout(requestResize, delay),
    );

    let poll: number | null = null;
    const startPolling = () => {
      if (poll === null) {
        requestResize();
        poll = window.setInterval(requestResize, 2000);
      }
    };
    const stopPolling = () => {
      if (poll !== null) {
        window.clearInterval(poll);
        poll = null;
      }
    };

    let observer: IntersectionObserver | null = null;
    if (sectionRef.current && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            startPolling();
          } else {
            stopPolling();
          }
        },
        { rootMargin: "200px" },
      );
      observer.observe(sectionRef.current);
    } else {
      startPolling();
    }

    let resizeTimer: number | null = null;
    const onWindowResize = () => {
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        allowShrinkRef.current = true;
        lastReportedHeightRef.current = null;
        requestResize();
      }, 250);
    };
    window.addEventListener("resize", onWindowResize);

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      stopPolling();
      observer?.disconnect();
      window.removeEventListener("resize", onWindowResize);
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
    };
  }, [requestResize]);

  if (failed) return null;

  return (
    <section
      className="py-14 md:py-20 bg-gradient-to-b from-background via-primary/5 to-background"
      aria-labelledby="visitor-testimonials-heading"
      ref={sectionRef}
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
          <iframe
            ref={iframeRef}
            src={WIDGET_SRC}
            title="Visitor testimonials for the Panda Express Nutrition Calculator"
            loading="lazy"
            scrolling="no"
            onLoad={requestResize}
            onError={() => setFailed(true)}
            style={{
              width: "100%",
              height: `${height}px`,
              border: "none",
              overflow: "hidden",
              display: "block",
            }}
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
