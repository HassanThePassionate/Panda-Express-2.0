"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Calculator,
  Menu,
  X,
  BookOpen,
  ChevronDown,
  Search,
  UtensilsCrossed,
  CalendarDays,
  Dumbbell,
  Sparkles,
  Clock,
  Utensils,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { scrollToFAQ } from "@/utils/scrollToFAQ";

const calculatorLinks = [
  {
    href: "/protein-calculator",
    label: "Protein Calculator",
    description: "Search any food, calculate portions & track running meal protein",
    icon: Dumbbell,
    badge: "New",
  },
  {
    href: "/macro-calculator",
    label: "Macro Calculator",
    description: "TDEE, Mifflin-St Jeor formulas, and protein, carbs & fat split",
    icon: Sparkles,
  },
  {
    href: "/protein-intake-calculator",
    label: "Protein Intake Calculator",
    description: "ISSN-backed protein ranges, per-meal targets & food equivalents",
    icon: Dumbbell,
  },
  {
    href: "/meal-builder",
    label: "Meal Builder & Macro Tracker",
    description: "Build custom Panda Express bowls & plates with live nutrition",
    icon: UtensilsCrossed,
  },
  {
    href: "/dinner-calendar-planner",
    label: "Weekly Dinner Planner",
    description: "7-day interactive dinner calendar & grocery checklist",
    icon: CalendarDays,
  },
  {
    href: "/panda-express-cub-meal-calculator",
    label: "Cub Meal Calculator",
    description: "Kids meal portions, calories, sides & allergen comparison",
    icon: Sparkles,
  },
];

const navLinks = [
  { href: "/", label: "Home", icon: Calculator },
  { href: "/blog", label: "Blog", icon: BookOpen },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isCalculatorActive = calculatorLinks.some(
    (c) => pathname === c.href || pathname.startsWith(c.href)
  );

  return (
    <header className="sticky top-0 z-50 bg-primary/95 backdrop-blur-md border-b border-primary-foreground/10">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group"
            aria-label="Panda Express Nutrition Calculator home"
          >
            <div className="w-10 h-10 rounded-xl bg-primary-foreground/10 flex items-center justify-center group-hover:bg-primary-foreground/20 transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                width="30px"
                height="30px"
                viewBox="0 0 128 128"
                aria-hidden="true"
                role="img"
                className="iconify iconify--noto"
                preserveAspectRatio="xMidYMid meet"
              >
                <path
                  d="M63.99 16.83c-11.4-.29-20.55 4.65-20.55 4.65S31.82 4.11 15.42 16.41c-16.89 12.67-.99 30.83-.99 30.83S2.91 61.36 3.88 79.34c1.04 19.28 11.26 42.02 61.38 41.18c50.12-.84 58.82-22.74 58.71-41.74c-.11-18.3-8.73-29-8.73-29s15.63-17.03 2.53-30.41s-28.02 4.65-28.02 4.65s-9.29-6.77-25.76-7.19z"
                  fill="#4d4d4d"
                />
                <path
                  d="M63.47 20.51c-9.45 0-21.02 1.95-36.64 17.15S3.74 70.75 8.39 88.21s18.72 29.42 56.73 29s50.64-11.66 54.76-30.97c1.54-7.22.98-19.73-5.35-31.53c-8.3-15.49-26.96-34.2-51.06-34.2z"
                  fill="#ffffff"
                />
                <path
                  d="M53.53 49.87c-7.77-4.74-15.86.28-21.96 8.54c-5.32 7.2-10.72 9.56-11.17 17.08c-.38 6.29 4.32 15.3 14.08 15.3c8.92 0 10.89-8.45 15.02-14.17c4.12-5.73 15.65-19.66 4.03-26.75z"
                  fill="#4d4d4d"
                />
                <path
                  d="M72.49 51.56c-5.06 4.6-4.04 12.2-.28 16.99s6.09 7.46 7.7 10.42c2.11 3.89 9.61 18.31 21.68 8.82c12.29-9.67 3.03-21.47.19-24.4c-1.11-1.14-11.12-11.64-13.05-13.23c-2.49-2.07-9.02-5.17-16.24 1.4z"
                  fill="#4d4d4d"
                />
                <path
                  d="M93.6 67.04c.32 4.99-1.41 9.29-5.82 9.67c-4.29.36-8.16-3.41-8.92-8.35c-.75-4.94 1.6-9.01 6.29-9.2c4.31-.17 8.08 2.06 8.45 7.88z"
                  fill="#040301"
                />
                <path
                  d="M47.05 73.14c-2.36 3.51-7.43 4.3-11.17 1.5c-2.63-1.97-3.22-7.63-.84-11.73c2.51-4.33 7.62-4.94 11.43-2.24c3.02 2.15 3.87 7.59.58 12.47z"
                  fill="#040301"
                />
                <path
                  d="M81.31 63.48c-1.07 2.6-.38 6.01 1.6 5.91c2.53-.12 1.69-2.25 2.53-3.28c.84-1.03 2.35-3.19.75-4.41c-2.01-1.55-4.22.18-4.88 1.78z"
                  fill="#e0e0e0"
                />
                <path
                  d="M37.2 62.91c-1.77 2.8-1.39 5.24-.38 6.1c1.55 1.31 3.43-.52 4.65-2.77c1.22-2.25 2.77-4.18.89-5.58c-1.33-.99-4.04.47-5.16 2.25z"
                  fill="#e0e0e0"
                />
                <path
                  d="M63.67 81.4c-5.63.07-12.29 3.85-12.39 5.73c-.09 1.88 2.82 4.04 4.79 5.54c1.47 1.12 4.69 2.91 4.41 3.85c-.28.94-2.45 1.99-4.79 2.25c-3.1.35-7.17-2.39-8.17-3.1c-1.2-.84-3.94.35-2.67 2.82c1.26 2.45 3.71 4.06 6.34 4.72c2.84.71 4.41.54 4.41.54s2.74 3.9 7.88 4.32c5.82.47 8.63-4.69 8.63-4.69s3.53.55 5.82-.28c3.1-1.13 4.29-3.12 5.07-4.69c.9-1.83-.33-4.42-3.28-2.53c-2.35 1.5-3.47 3.19-8.12 2.98c-2.88-.13-4.08-1.95-4.08-2.7s3.47-2.82 5.54-4.32c2.08-1.52 3.66-3.19 3.75-4.6c.09-1.43-5.73-5.93-13.14-5.84z"
                  fill="#030200"
                />
                <path
                  d="M63.99 99.4s-1.36 1.71-1.92 2.09c-.56.38-2.44 1.43-2.44 1.43s1.44 1.61 3.31 1.83c3.59.42 5.07-1.62 5.07-1.62s-.82-.66-1.76-1.34c-.86-.62-2.26-2.39-2.26-2.39z"
                  fill="#fda4a5"
                />
              </svg>
            </div>
            <div className="hidden sm:block">
              <p className="text-base font-bold text-primary-foreground tracking-tight leading-tight max-w-[11rem] md:max-w-none">
                Panda Express Nutrition Calculator
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1.5">
            <Link
              href="/"
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                pathname === "/"
                  ? "bg-primary-foreground/20 text-primary-foreground"
                  : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10"
              )}
            >
              Home
            </Link>

            <Link
              href="/panda-express-menu"
              className={cn(
                "px-3.5 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5",
                pathname.startsWith("/panda-express-menu")
                  ? "bg-primary-foreground/20 text-primary-foreground font-semibold"
                  : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10"
              )}
            >
              <Utensils className="h-4 w-4" aria-hidden />
              Menu
            </Link>

            <Link
              href="/panda-express-hours"
              className={cn(
                "px-3.5 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5",
                pathname.startsWith("/panda-express-hours")
                  ? "bg-primary-foreground/20 text-primary-foreground font-semibold"
                  : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10"
              )}
            >
              <Clock className="h-4 w-4" aria-hidden />
              Hours
            </Link>

            {/* Calculators & Tools Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label="Open calculators and tools menu"
                  aria-haspopup="menu"
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5",
                    isCalculatorActive
                      ? "bg-primary-foreground/20 text-primary-foreground font-semibold"
                      : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10"
                  )}
                >
                  <Calculator className="h-4 w-4" aria-hidden />
                  Calculators & Tools
                  <ChevronDown className="h-4 w-4" aria-hidden />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-80 p-2">
                <div className="px-2 py-1.5 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                  Interactive Calculators & Planners
                </div>
                {calculatorLinks.map((item) => {
                  const Icon = item.icon;
                  const isCurrent =
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href));
                  return (
                    <DropdownMenuItem key={item.href} asChild>
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-start gap-3 p-2.5 rounded-lg cursor-pointer transition-colors",
                          isCurrent ? "bg-muted font-semibold" : ""
                        )}
                      >
                        <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm font-semibold text-foreground">
                              {item.label}
                            </span>
                            {item.badge && (
                              <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5 leading-snug">
                            {item.description}
                          </p>
                        </div>
                      </Link>
                    </DropdownMenuItem>
                  );
                })}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Nutrition Guides Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label="Open nutrition guides menu"
                  aria-haspopup="menu"
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1",
                    pathname.startsWith("/guides")
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10"
                  )}
                >
                  Nutrition Guides
                  <ChevronDown className="h-4 w-4" aria-hidden />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64 sm:w-72">
                <DropdownMenuItem asChild>
                  <Link href="/guides" className="cursor-pointer font-semibold">
                    View All Guides
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/guides/healthy-ordering-guide" className="cursor-pointer">
                    Healthy Ordering Guide
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/guides/low-calories-options" className="cursor-pointer">
                    Low Calories Options
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/guides/high-proteins-meals" className="cursor-pointer">
                    High Proteins Meals
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/guides/panda-express-healthy-options" className="cursor-pointer">
                    Healthiest Panda Express Options
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/guides/panda-express-bowl-calories" className="cursor-pointer">
                    Panda Express Bowl Calories
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/guides/panda-express-vs-chipotle-nutrition" className="cursor-pointer">
                    Panda Express vs Chipotle Nutrition
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/guides/panda-express-keto-options" className="cursor-pointer">
                    Panda Express Keto Options
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/guides/panda-express-high-protein-meals" className="cursor-pointer">
                    Highest Protein Panda Express Meals
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/guides/lowest-calorie-panda-express-items" className="cursor-pointer">
                    Lowest Calorie Panda Express Items
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Blog Link */}
            <Link
              href="/blog"
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                pathname.startsWith("/blog")
                  ? "bg-primary-foreground/20 text-primary-foreground"
                  : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10"
              )}
            >
              Blog
            </Link>
            <Link
              href="/search"
              className={cn(
                "px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5",
                pathname === "/search"
                  ? "bg-primary-foreground/20 text-primary-foreground"
                  : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10",
              )}
              aria-label="Search articles"
            >
              <Search className="h-4 w-4" aria-hidden />
              <span className="sr-only sm:not-sr-only">Search</span>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="md:hidden text-primary-foreground hover:bg-primary-foreground/10"
          >
            {isOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </Button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-primary border-t border-primary-foreground/10"
          >
            <nav className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 flex flex-col gap-1">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                  pathname === "/"
                    ? "bg-primary-foreground/20 text-primary-foreground font-semibold"
                    : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10"
                )}
              >
                <Calculator className="h-4 w-4" />
                Home
              </Link>

              <Link
                href="/panda-express-menu"
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                  pathname.startsWith("/panda-express-menu")
                    ? "bg-primary-foreground/20 text-primary-foreground font-semibold"
                    : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10"
                )}
              >
                <Utensils className="h-4 w-4" />
                Menu
              </Link>

              <Link
                href="/panda-express-hours"
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                  pathname.startsWith("/panda-express-hours")
                    ? "bg-primary-foreground/20 text-primary-foreground font-semibold"
                    : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10"
                )}
              >
                <Clock className="h-4 w-4" />
                Hours
              </Link>

              {/* Mobile Calculators & Tools Section */}
              <div className="px-4 py-2 bg-primary-foreground/5 rounded-xl my-1 border border-primary-foreground/10">
                <div className="text-xs font-semibold uppercase tracking-wider text-primary-foreground/80 mb-2 flex items-center gap-1.5">
                  <Calculator className="h-3.5 w-3.5" />
                  Calculators & Tools
                </div>
                <div className="space-y-1">
                  {calculatorLinks.map((item) => {
                    const Icon = item.icon;
                    const isCurrent =
                      pathname === item.href ||
                      (item.href !== "/" && pathname.startsWith(item.href));
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all",
                          isCurrent
                            ? "bg-primary-foreground/20 text-primary-foreground font-semibold"
                            : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10"
                        )}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className="h-4 w-4" />
                          <span>{item.label}</span>
                        </div>
                        {item.badge && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200 border border-emerald-400/30">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Mobile Nutrition Guides */}
              <div className="px-4 py-2">
                <div className="text-xs font-semibold text-primary-foreground/90 mb-1">
                  Nutrition Guides
                </div>
                <Link
                  href="/guides"
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-medium transition-all",
                    pathname === "/guides"
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10"
                  )}
                >
                  <BookOpen className="h-4 w-4" />
                  View All Guides
                </Link>
                <Link
                  href="/guides/healthy-ordering-guide"
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-medium transition-all",
                    pathname === "/guides/healthy-ordering-guide"
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10"
                  )}
                >
                  Healthy Ordering Guide
                </Link>
                <Link
                  href="/guides/low-calories-options"
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-medium transition-all",
                    pathname === "/guides/low-calories-options"
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10"
                  )}
                >
                  Low Calories Options
                </Link>
                <Link
                  href="/guides/high-proteins-meals"
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-medium transition-all",
                    pathname === "/guides/high-proteins-meals"
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10"
                  )}
                >
                  High Proteins Meals
                </Link>
                <Link
                  href="/guides/panda-express-healthy-options"
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-medium transition-all",
                    pathname === "/guides/panda-express-healthy-options"
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10"
                  )}
                >
                  Healthiest Panda Express Options
                </Link>
                <Link
                  href="/guides/panda-express-bowl-calories"
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-medium transition-all",
                    pathname === "/guides/panda-express-bowl-calories"
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10"
                  )}
                >
                  Panda Express Bowl Calories
                </Link>
                <Link
                  href="/guides/panda-express-vs-chipotle-nutrition"
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-medium transition-all",
                    pathname === "/guides/panda-express-vs-chipotle-nutrition"
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10"
                  )}
                >
                  Panda Express vs Chipotle Nutrition
                </Link>
                <Link
                  href="/guides/panda-express-keto-options"
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-medium transition-all",
                    pathname === "/guides/panda-express-keto-options"
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10"
                  )}
                >
                  Panda Express Keto Options
                </Link>
                <Link
                  href="/guides/panda-express-high-protein-meals"
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-medium transition-all",
                    pathname === "/guides/panda-express-high-protein-meals"
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10"
                  )}
                >
                  Highest Protein Panda Express Meals
                </Link>
                <Link
                  href="/guides/lowest-calorie-panda-express-items"
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-2 rounded-xl text-sm font-medium transition-all",
                    pathname === "/guides/lowest-calorie-panda-express-items"
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10"
                  )}
                >
                  Lowest Calorie Panda Express Items
                </Link>
              </div>
              <Link
                href="/search"
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                  pathname === "/search"
                    ? "bg-primary-foreground/20 text-primary-foreground"
                    : "text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10",
                )}
              >
                <Search className="h-4 w-4" />
                Search articles
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
