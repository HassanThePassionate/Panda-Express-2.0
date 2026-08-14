"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SLIDES = [
  {
    src: "/panda-express-nuturition.png",
    alt: "Panda Express Nutrition Calculator showing detailed nutrition facts, calories, protein, carbs, and fat information for menu items — complete nutrition tracking tool",
  },
  {
    src: "/panda-express-calculator.png",
    alt: "Panda Express Nutrition Calculator interface showing meal builder with selected items, real-time calorie calculation, and nutrition summary — interactive nutrition calculator tool",
  },
  {
    src: "/panda-expres-cal.png",
    alt: "Panda Express calorie calculator displaying menu items with calorie counts, nutrition breakdown, and meal planning features — calorie tracking calculator",
  },
  {
    src: "/panda-express.png",
    alt: "Panda Express restaurant and nutrition calculator overview showing menu items, healthy meal options, and nutrition information — Panda Express menu and calculator guide",
  },
] as const;

/**
 * One screenshot at a time; advances only when the user clicks the side arrows (no autoplay).
 */
const SLIDE_TRANSITION = {
  duration: 0.38,
  ease: [0.4, 0, 0.2, 1] as const,
};

export function HomeScreensCarousel() {
  const [index, setIndex] = useState(0);
  const directionRef = useRef(0);
  const reduceMotion = useReducedMotion();
  const total = SLIDES.length;

  const goPrev = useCallback(() => {
    directionRef.current = -1;
    setIndex((i) => (i - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    directionRef.current = 1;
    setIndex((i) => (i + 1) % total);
  }, [total]);

  const slide = SLIDES[index];
  const dir = directionRef.current;
  const transition = reduceMotion ? { duration: 0 } : SLIDE_TRANSITION;

  return (
    <div
      className="relative mx-auto mt-8 w-full max-w-[min(100%,22rem)] sm:max-w-sm md:max-w-md px-11 sm:px-12 md:px-14"
      aria-roledescription="carousel"
      aria-label="Panda Express Nutrition Calculator app screenshots"
    >
      <Button
        type="button"
        variant="secondary"
        size="icon"
        className={cn(
          "absolute left-0 top-1/2 z-10 h-11 w-11 -translate-y-1/2 rounded-full border border-border/60 shadow-md",
          "bg-background/95 hover:bg-background",
        )}
        onClick={goPrev}
        aria-label="Previous screenshot"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden />
      </Button>

      {/* Full screenshot: smooth slide + fade on arrow; stable frame for overlap */}
      <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-muted/30 shadow-lg">
        <div className="relative h-[min(72vh,640px)] w-full max-h-[min(85vh,920px)] sm:h-[min(74vh,680px)] md:h-[min(76vh,720px)]">
          <AnimatePresence initial={false} custom={dir} mode="sync">
            <motion.div
              key={slide.src}
              custom={dir}
              className="absolute inset-0"
              variants={{
                enter: (d: number) => ({
                  x: d > 0 ? "85%" : d < 0 ? "-85%" : 0,
                  opacity: 0,
                }),
                center: { x: 0, opacity: 1 },
                exit: (d: number) => ({
                  x: d > 0 ? "-40%" : d < 0 ? "40%" : 0,
                  opacity: 0,
                }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={transition}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                width={800}
                height={450}
                sizes="(max-width: 768px) 100vw, 400px"
                priority={index === 0}
                className="mx-auto h-full w-full object-contain object-center"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <Button
        type="button"
        variant="secondary"
        size="icon"
        className={cn(
          "absolute right-0 top-1/2 z-10 h-11 w-11 -translate-y-1/2 rounded-full border border-border/60 shadow-md",
          "bg-background/95 hover:bg-background",
        )}
        onClick={goNext}
        aria-label="Next screenshot"
      >
        <ChevronRight className="h-5 w-5" aria-hidden />
      </Button>

      <p className="mt-3 text-center text-xs text-muted-foreground calculator-font" aria-live="polite">
        {index + 1} / {total}
      </p>
    </div>
  );
}
