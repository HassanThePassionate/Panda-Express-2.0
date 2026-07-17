"use client";

import {
  ArrowRight,
  Check,
  Flame,
  Leaf,
  Shield,
  Calculator,
  TrendingUp,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { scrollToCalculator } from "@/utils/scrollToCalculator";

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground">
      {/* Enhanced Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-foreground rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/50 rounded-full blur-3xl" />
      </div>

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="container relative py-20 md:py-28 lg:py-36">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-foreground/15 backdrop-blur-md border border-primary-foreground/20 text-sm font-semibold mb-6 calculator-font shadow-lg">
              <div>
                <Sparkles className="h-4 w-4 text-accent" />
              </div>
              <span>Smart Nutrition Tracking</span>
            </div>

            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 calculator-font"
              style={{ lineHeight: "1.3" }}
            >
              Panda Express{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Nutrition</span>
              </span>{" "}
              <span>
                Calculator <span className="text-accent">2026</span>
              </span>
            </h1>

            <p className="text-[17px] text-pretty text-primary-foreground/90 mb-6 max-w-xl mx-auto lg:mx-0 calculator-font leading-relaxed">
              The Panda Express Nutrition Calculator helps you quickly check the
              calories, protein, fat, and sodium in your meal, including Panda
              Plate calories. Choose your menu items to see your nutrition
              totals right away. This easy tool can guide you to healthier
              choices before you order.
            </p>

            <div
              className="flex flex-wrap items-center justify-center lg:justify-start gap-x-2.5 sm:gap-x-3 gap-y-2 text-sm sm:text-[15px] font-semibold text-primary-foreground/95 calculator-font mb-8 max-w-xl mx-auto lg:mx-0"
              aria-label="Free to use, no sign-up required, official nutrition data"
            >
              <span className="inline-flex items-center gap-1.5 shrink-0">
                <Check
                  className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-accent shrink-0"
                  strokeWidth={2.5}
                  aria-hidden
                />
                Free
              </span>
              <span
                className="text-primary-foreground/35 select-none px-0.5"
                aria-hidden
              >
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 shrink-0">
                <Check
                  className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-accent shrink-0"
                  strokeWidth={2.5}
                  aria-hidden
                />
                No Sign-Up
              </span>
              <span
                className="text-primary-foreground/35 select-none px-0.5"
                aria-hidden
              >
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 shrink-0">
                <Check
                  className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-accent shrink-0"
                  strokeWidth={2.5}
                  aria-hidden
                />
                Official Data
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                onClick={scrollToCalculator}
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 rounded-xl h-16 px-10 text-lg font-bold shadow-2xl hover:shadow-primary-foreground/50 transition-all calculator-font group"
              >
                <Calculator className="h-5 w-5" />
                <span>Start Calculating</span>
                <div>
                  <ArrowRight className="h-5 w-5" />
                </div>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-2 border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/20 rounded-xl h-16 px-10 text-lg font-semibold backdrop-blur-sm calculator-font text-black"
              >
                <Link
                  href="/panda-express-allergen-menu"
                  className="flex items-center gap-2"
                >
                  <Shield className="h-5 w-5" />
                  View Allergen Info
                </Link>
              </Button>
            </div>

            {/* Enhanced Stats */}
            <div className="grid grid-cols-3 gap-6 mt-16 pt-8 border-t border-primary-foreground/20">
              <div className="text-center lg:text-left">
                <p className="text-4xl md:text-5xl font-extrabold calculator-font bg-gradient-to-br from-primary-foreground to-primary-foreground/70 bg-clip-text text-transparent">
                  100+
                </p>
                <p className="text-sm md:text-base text-primary-foreground/70 calculator-font font-medium mt-1">
                  Menu Items
                </p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-4xl md:text-5xl font-extrabold calculator-font bg-gradient-to-br from-primary-foreground to-primary-foreground/70 bg-clip-text text-transparent">
                  9
                </p>
                <p className="text-sm md:text-base text-primary-foreground/70 calculator-font font-medium mt-1">
                  Allergen Types
                </p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-4xl md:text-5xl font-extrabold calculator-font bg-gradient-to-br from-accent to-accent/70 bg-clip-text text-transparent">
                  100%
                </p>
                <p className="text-sm md:text-base text-primary-foreground/70 calculator-font font-medium mt-1">
                  Accurate Data
                </p>
              </div>
            </div>
          </div>

          {/* Enhanced Visual */}
          <div className="hidden lg:block">
            <motion.div
              className="relative"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              {/* Enhanced Floating Cards */}
              <motion.div
                className="absolute -top-6 -left-6 bg-card text-card-foreground rounded-2xl p-5 shadow-2xl border border-border/50 backdrop-blur-sm z-10 cursor-pointer"
                initial={{ opacity: 0, x: -50, y: -50, scale: 0.8 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  y: [0, -10, 0],
                  scale: 1,
                }}
                transition={{
                  opacity: { duration: 0.6, delay: 0.2 },
                  x: { duration: 0.6, delay: 0.2 },
                  scale: { duration: 0.6, delay: 0.2 },
                  y: {
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.8,
                  },
                }}
                whileHover={{
                  scale: 1.05,
                  y: -5,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                }}
              >
                <div className="flex items-center gap-3">
                  <motion.div
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center border border-primary/20"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Flame className="h-7 w-7 text-primary" />
                  </motion.div>
                  <div>
                    <motion.p
                      className="text-3xl font-extrabold text-primary calculator-font"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        delay: 0.5,
                        type: "spring",
                        stiffness: 200,
                      }}
                    >
                      510
                    </motion.p>
                    <p className="text-xs text-muted-foreground calculator-font font-medium">
                      Calories
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute top-1/4 -right-6 bg-card text-card-foreground rounded-2xl p-5 shadow-2xl border border-border/50 backdrop-blur-sm z-10 cursor-pointer"
                initial={{ opacity: 0, x: 50, y: -30, scale: 0.8 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  y: [0, -8, 0],
                  scale: 1,
                }}
                transition={{
                  opacity: { duration: 0.6, delay: 0.4 },
                  x: { duration: 0.6, delay: 0.4 },
                  scale: { duration: 0.6, delay: 0.4 },
                  y: {
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.1,
                  },
                }}
                whileHover={{
                  scale: 1.05,
                  y: -5,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                }}
              >
                <div className="flex items-center gap-3">
                  <motion.div
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/10 flex items-center justify-center border border-emerald-500/20"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Leaf className="h-7 w-7 text-emerald-600" />
                  </motion.div>
                  <div>
                    <motion.p
                      className="text-3xl font-extrabold text-emerald-600 calculator-font"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        delay: 0.7,
                        type: "spring",
                        stiffness: 200,
                      }}
                    >
                      26g
                    </motion.p>
                    <p className="text-xs text-muted-foreground calculator-font font-medium">
                      Protein
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute bottom-12 left-12 bg-card text-card-foreground rounded-2xl p-5 shadow-2xl border border-border/50 backdrop-blur-sm z-10 cursor-pointer"
                initial={{ opacity: 0, x: -30, y: 50, scale: 0.8 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  y: [0, -12, 0],
                  scale: 1,
                }}
                transition={{
                  opacity: { duration: 0.6, delay: 0.6 },
                  x: { duration: 0.6, delay: 0.6 },
                  scale: { duration: 0.6, delay: 0.6 },
                  y: {
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.6,
                  },
                }}
                whileHover={{
                  scale: 1.05,
                  y: -5,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                }}
              >
                <div className="flex items-center gap-3">
                  <motion.div
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-500/10 flex items-center justify-center border border-amber-500/20"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Shield className="h-7 w-7 text-amber-600" />
                  </motion.div>
                  <div>
                    <p className="text-sm font-bold calculator-font">
                      Allergen Free
                    </p>
                    <p className="text-xs text-muted-foreground calculator-font">
                      Peanuts, Sesame
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Enhanced Main Card */}
              <motion.div
                className="bg-gradient-to-br from-card via-card/95 to-card/80 rounded-3xl p-8 shadow-2xl ml-12 border border-border/50 backdrop-blur-sm relative overflow-hidden cursor-pointer"
                initial={{ opacity: 0, scale: 0.9, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.3,
                  type: "spring",
                  stiffness: 100,
                }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 25px 50px rgba(0,0,0,0.25)",
                }}
              >
                {/* Card background decoration */}
                <motion.div
                  className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                <div className="relative z-10 space-y-4">
                  <motion.div
                    className="flex items-center justify-between mb-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8, duration: 0.5 }}
                  >
                    <h3 className="text-sm font-semibold text-muted-foreground calculator-font uppercase tracking-wide">
                      Sample Meal
                    </h3>
                    <motion.div
                      whileHover={{ rotate: 180, scale: 1.2 }}
                      transition={{ duration: 0.3 }}
                    >
                      <TrendingUp className="h-4 w-4 text-primary" />
                    </motion.div>
                  </motion.div>

                  <motion.div
                    className="flex items-center gap-3 p-4 bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl border border-primary/20"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    whileHover={{
                      scale: 1.02,
                      backgroundColor: "rgba(var(--primary), 0.15)",
                    }}
                  >
                    <motion.div
                      className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center text-3xl border border-primary/20"
                      whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      🍊
                    </motion.div>
                    <div className="flex-1">
                      <p className="font-bold text-card-foreground calculator-font">
                        Orange Chicken
                      </p>
                      <p className="text-sm text-muted-foreground calculator-font">
                        510 cal • 26g protein
                      </p>
                    </div>
                  </motion.div>

                  <motion.div
                    className="flex items-center gap-3 p-4 bg-muted/50 rounded-xl border border-border/40"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.2, duration: 0.5 }}
                    whileHover={{
                      scale: 1.02,
                      backgroundColor: "rgba(var(--muted), 0.7)",
                    }}
                  >
                    <motion.div
                      className="w-16 h-16 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-500/10 flex items-center justify-center text-3xl border border-amber-500/20"
                      whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      🍜
                    </motion.div>
                    <div className="flex-1">
                      <p className="font-bold text-card-foreground calculator-font">
                        Chow Mein
                      </p>
                      <p className="text-sm text-muted-foreground calculator-font">
                        600 cal • 15g protein
                      </p>
                    </div>
                  </motion.div>

                  <motion.div
                    className="flex items-center gap-3 p-4 bg-muted/50 rounded-xl border border-border/40"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.4, duration: 0.5 }}
                    whileHover={{
                      scale: 1.02,
                      backgroundColor: "rgba(var(--muted), 0.7)",
                    }}
                  >
                    <motion.div
                      className="w-16 h-16 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/10 flex items-center justify-center text-3xl border border-emerald-500/20"
                      whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      🥦
                    </motion.div>
                    <div className="flex-1">
                      <p className="font-bold text-card-foreground calculator-font">
                        Super Greens
                      </p>
                      <p className="text-sm text-muted-foreground calculator-font">
                        130 cal • 9g protein
                      </p>
                    </div>
                  </motion.div>

                  <motion.div
                    className="pt-4 border-t border-border/60"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.6, duration: 0.5 }}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground calculator-font font-medium">
                        Total
                      </span>
                      <motion.span
                        className="text-3xl font-extrabold text-primary calculator-font"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                          delay: 1.8,
                          type: "spring",
                          stiffness: 200,
                        }}
                        whileHover={{ scale: 1.1 }}
                      >
                        1,240 cal
                      </motion.span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <path
            d="M0 50L48 45.7C96 41.3 192 32.7 288 30.8C384 29 480 34 576 41.2C672 48.3 768 57.7 864 59.5C960 61.3 1056 55.7 1152 50C1248 44.3 1344 38.7 1392 35.8L1440 33V100H0V50Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};
