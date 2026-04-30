"use client";

import { motion } from "framer-motion";
import { ArrowLeftRight, Flame, Dumbbell, Leaf, Scale, Soup, type LucideIcon } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const VARIANT_ICON: Record<
  "keto" | "high-protein" | "lowest-calorie" | "healthy" | "bowl" | "chipotle",
  LucideIcon
> = {
  keto: Flame,
  "high-protein": Dumbbell,
  "lowest-calorie": Scale,
  healthy: Leaf,
  bowl: Soup,
  chipotle: ArrowLeftRight,
};

type GuideShellVariant = keyof typeof VARIANT_ICON;

type GuidePageShellProps = {
  variant: GuideShellVariant;
  heroBadgeLabel: string;
  title: string;
  subtitle: string;
  heroImageSrc: string;
  heroImageAlt: string;
  children: React.ReactNode;
};

export function GuidePageShell({
  variant,
  heroBadgeLabel,
  title,
  subtitle,
  heroImageSrc,
  heroImageAlt,
  children,
}: GuidePageShellProps) {
  const BadgeIcon = VARIANT_ICON[variant];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground py-20">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/15 backdrop-blur-sm text-sm font-medium mb-6 calculator-font">
                <BadgeIcon className="h-4 w-4" aria-hidden />
                {heroBadgeLabel}
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 calculator-font">{title}</h1>
              <p className="text-lg text-primary-foreground/90 calculator-font">{subtitle}</p>
            </motion.div>
          </div>
        </section>

        <section className="container py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <img src={heroImageSrc} alt={heroImageAlt} className="w-full h-auto object-cover" />
            </div>
          </motion.div>
        </section>

        <section className="container py-6 md:py-10 pb-16">
          <div className="max-w-5xl mx-auto space-y-8 calculator-font">{children}</div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
