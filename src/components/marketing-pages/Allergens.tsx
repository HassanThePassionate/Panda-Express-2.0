"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { menuItems, allergens, categories, type Allergen, type Category } from "@/data/menuData";
import {
  AlertTriangle,
  Check,
  X,
  ShieldCheck,
  Info,
  HelpCircle,
  Lightbulb,
  Search,
  Filter,
} from "lucide-react";
import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PageFaqSection } from "@/components/guides/GuideHomeStyleFaq";
import { ALLERGEN_FAQS } from "@/lib/seo/page-faqs";
import { AuthorByline } from "@/components/layout/AuthorByline";
import { AuthorCard } from "@/components/layout/AuthorCard";
import { PopularLinks } from "@/components/PopularLinks";
import { LINK_SETS } from "@/lib/seo/internalLinks";

const allergenInfo: Record<Allergen, { description: string; icon: string }> = {
  Wheat: {
    description: "Contains wheat or wheat-derived ingredients",
    icon: "🌾",
  },
  Soy: { description: "Contains soy or soy-derived ingredients", icon: "🫘" },
  Milk: { description: "Contains milk or dairy products", icon: "🥛" },
  Egg: { description: "Contains eggs or egg products", icon: "🥚" },
  Peanuts: { description: "Contains peanuts or peanut products", icon: "🥜" },
  "Tree Nuts": {
    description: "Contains tree nuts (almonds, walnuts, etc.)",
    icon: "🌰",
  },
  Sesame: { description: "Contains sesame seeds or sesame oil", icon: "🫘" },
  Fish: {
    description: "Contains fish or fish-derived ingredients",
    icon: "🐟",
  },
  Shellfish: {
    description: "Contains shellfish (shrimp, crab, etc.)",
    icon: "🦐",
  },
};

const CATEGORY_OPTIONS = categories.filter((c) => c !== "All") as Category[];

/** Radix Select does not allow empty string as item value — maps to "" in state */
const ALLERGEN_MATRIX_NONE = "__allergen_matrix_none__";

const Allergens = () => {
  const [selectedAllergen, setSelectedAllergen] = useState<Allergen | null>(
    null
  );
  const [matrixSearch, setMatrixSearch] = useState("");
  const [matrixCategory, setMatrixCategory] = useState<Category | "All">("All");
  const [matrixContains, setMatrixContains] = useState<Allergen | "">("");
  const [matrixFreeOf, setMatrixFreeOf] = useState<Allergen | "">("");

  const filteredMatrixItems = useMemo(() => {
    let list = [...menuItems];
    const q = matrixSearch.trim().toLowerCase();
    if (q) list = list.filter((m) => m.name.toLowerCase().includes(q));
    if (matrixCategory !== "All") {
      list = list.filter((m) => m.category === matrixCategory);
    }
    if (matrixContains) {
      list = list.filter((m) => m.allergens.includes(matrixContains));
    }
    if (matrixFreeOf) {
      list = list.filter((m) => !m.allergens.includes(matrixFreeOf));
    }
    return list.sort((a, b) => a.name.localeCompare(b.name));
  }, [matrixSearch, matrixCategory, matrixContains, matrixFreeOf]);

  const getItemsWithAllergen = (allergen: Allergen) => {
    return menuItems.filter((item) => item.allergens.includes(allergen));
  };

  const getItemsWithoutAllergen = (allergen: Allergen) => {
    return menuItems.filter((item) => !item.allergens.includes(allergen));
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-rose-500/10 via-background to-amber-500/5 py-16">
          <div className="container">
            <div className="mb-6 max-w-3xl mx-auto">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Allergen Menu" },
                ]}
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 text-rose-600 text-sm font-medium mb-4">
                <AlertTriangle className="h-4 w-4" />
                Allergen Information
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-6 calculator-font">
                Panda Express Allergen Menu Complete 2026 Guide
              </h1>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="mb-6"
              >
                <img
                  src="/panda-express-menu.webp"
                  alt="Panda Express allergen menu guide showing complete menu items with allergen information for wheat, soy, milk, eggs, peanuts, tree nuts, sesame, fish, and shellfish - Know what you eat at Panda Express"
                  className="w-full max-w-4xl mx-auto rounded-2xl shadow-lg border border-border/40 object-cover"
                  loading="lazy"
                  width={1200}
                  height={800}
                />
              </motion.div>
              <p className="text-lg text-muted-foreground calculator-font">
                Panda Express has a wide variety of food, but some dishes
                include allergens. This page lets you see which menu items have
                common allergens like wheat, soy, milk, eggs, peanuts, and
                sesame (see our{" "}
                <Link
                  href="/blog/panda-express-gluten-free-guide-2026-what-you-can-and-cannot-eat"
                  className="text-primary font-semibold hover:underline"
                >
                  gluten-free guide
                </Link>
                ). Use it to find safer options before you order.
              </p>
            </motion.div>
          </div>
        </section>

        <div className="border-b border-border bg-muted/40">
          <div className="container px-4 py-4 flex justify-center">
            <AuthorByline date="2026-10-04" />
          </div>
        </div>

        {/* What Allergens Do We Track */}
        <section className="py-12 container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 mb-12">
              <div className="flex items-center gap-3 mb-6">
                <Info className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  What Allergens Do We Track?
                </h2>
              </div>
              <p className="text-muted-foreground mb-6 calculator-font leading-relaxed">
                We keep track of 9 main food allergens in Panda Express menu
                items:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
                {allergens.map((allergen) => (
                  <div
                    key={allergen}
                    className="flex items-center gap-2 p-3 bg-muted/30 rounded-lg border border-border/40"
                  >
                    <span className="text-2xl">
                      {allergenInfo[allergen].icon}
                    </span>
                    <span className="font-medium text-foreground calculator-font text-sm">
                      {allergen}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-muted-foreground calculator-font">
                Use the full matrix below for every menu item × all nine allergens, or tap an allergen in the quick grid further down for shorter lists.
              </p>
              <p className="text-muted-foreground calculator-font mt-4">
                Many people also ask: does Panda Express use peanut oil? This allergen guide helps you make safer choices.
              </p>
            </div>
          </motion.div>

          {/* Full allergen matrix */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Filter className="h-6 w-6 text-primary shrink-0" />
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                    Filterable allergen table
                  </h2>
                </div>
                <p className="text-sm text-muted-foreground calculator-font sm:max-w-md sm:text-right">
                  {filteredMatrixItems.length} of {menuItems.length} menu rows match your filters.
                </p>
              </div>
              <p className="text-muted-foreground calculator-font mb-6 leading-relaxed">
                Each cell is based on ingredient tags in our nutrition dataset (not a lab test). A check means the item lists that allergen; a dash means it is not tagged for that allergen in this export.
              </p>

              <div className="flex flex-col gap-4 mb-6">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search menu item name…"
                    value={matrixSearch}
                    onChange={(e) => setMatrixSearch(e.target.value)}
                    className="pl-9 calculator-font"
                    aria-label="Filter menu items by name"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label htmlFor="allergen-category" className="sr-only">
                      Category
                    </label>
                    <Select
                      value={matrixCategory}
                      onValueChange={(v) =>
                        setMatrixCategory(v === "All" ? "All" : (v as Category))
                      }
                    >
                      <SelectTrigger
                        id="allergen-category"
                        className={cn(
                          "h-10 w-full text-sm calculator-font",
                          "ring-offset-background focus:ring-offset-2"
                        )}
                      >
                        <SelectValue placeholder="Category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All" className="calculator-font">
                          All categories
                        </SelectItem>
                        {CATEGORY_OPTIONS.map((c) => (
                          <SelectItem key={c} value={c} className="calculator-font">
                            {c}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label htmlFor="allergen-contains" className="sr-only">
                      Contains allergen
                    </label>
                    <Select
                      value={matrixContains === "" ? ALLERGEN_MATRIX_NONE : matrixContains}
                      onValueChange={(v) =>
                        setMatrixContains(
                          v === ALLERGEN_MATRIX_NONE ? "" : (v as Allergen)
                        )
                      }
                    >
                      <SelectTrigger
                        id="allergen-contains"
                        className={cn(
                          "h-10 w-full text-sm calculator-font",
                          "ring-offset-background focus:ring-offset-2"
                        )}
                      >
                        <SelectValue placeholder="Contains allergen" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={ALLERGEN_MATRIX_NONE} className="calculator-font">
                          Show all (no “contains” filter)
                        </SelectItem>
                        {allergens.map((a) => (
                          <SelectItem key={`c-${a}`} value={a} className="calculator-font">
                            Only items that contain {a}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="sm:col-span-2 lg:col-span-1">
                    <label htmlFor="allergen-free" className="sr-only">
                      Free of allergen
                    </label>
                    <Select
                      value={matrixFreeOf === "" ? ALLERGEN_MATRIX_NONE : matrixFreeOf}
                      onValueChange={(v) =>
                        setMatrixFreeOf(
                          v === ALLERGEN_MATRIX_NONE ? "" : (v as Allergen)
                        )
                      }
                    >
                      <SelectTrigger
                        id="allergen-free"
                        className={cn(
                          "h-10 w-full text-sm calculator-font",
                          "ring-offset-background focus:ring-offset-2"
                        )}
                      >
                        <SelectValue placeholder="Free of allergen" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={ALLERGEN_MATRIX_NONE} className="calculator-font">
                          Show all (no “free of” filter)
                        </SelectItem>
                        {allergens.map((a) => (
                          <SelectItem key={`f-${a}`} value={a} className="calculator-font">
                            Only items with no tagged {a}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="max-h-[min(70vh,720px)] overflow-auto rounded-xl border border-border/60">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="sticky left-0 z-20 min-w-[200px] bg-muted/95 backdrop-blur supports-[backdrop-filter]:bg-muted/80 shadow-[4px_0_8px_-4px_rgba(0,0,0,0.08)]">
                        Menu item
                      </TableHead>
                      {allergens.map((a) => (
                        <TableHead
                          key={a}
                          className="min-w-[76px] whitespace-nowrap text-center text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                          title={allergenInfo[a].description}
                        >
                          <span className="mr-1" aria-hidden>
                            {allergenInfo[a].icon}
                          </span>
                          <span className="hidden sm:inline">{a}</span>
                          <span className="sm:hidden">{a.slice(0, 3)}</span>
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredMatrixItems.length === 0 && (
                      <TableRow>
                        <TableCell
                          colSpan={1 + allergens.length}
                          className="py-10 text-center text-muted-foreground calculator-font"
                        >
                          No menu rows match these filters. Clear search or reset the dropdowns.
                        </TableCell>
                      </TableRow>
                    )}
                    {filteredMatrixItems.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell className="sticky left-0 z-10 bg-background font-medium shadow-[4px_0_8px_-4px_rgba(0,0,0,0.06)]">
                          <Link
                            href={`/item/${item.id}`}
                            className="text-primary hover:underline calculator-font"
                          >
                            {item.name}
                          </Link>
                          <span className="ml-2 text-xs font-normal text-muted-foreground">
                            ({item.category})
                          </span>
                        </TableCell>
                        {allergens.map((a) => {
                          const has = item.allergens.includes(a);
                          return (
                            <TableCell key={a} className="p-2 text-center align-middle">
                              <span className="sr-only">
                                {item.name} {has ? "contains" : "does not list"} {a}
                              </span>
                              {has ? (
                                <span
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-destructive/15 text-destructive"
                                  aria-hidden
                                >
                                  <X className="h-4 w-4" strokeWidth={2.5} />
                                </span>
                              ) : (
                                <span
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground"
                                  aria-hidden
                                >
                                  —
                                </span>
                              )}
                            </TableCell>
                          );
                        })}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </motion.div>

          {/* How to Use the Allergen Tool */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <HelpCircle className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  How to Use the Allergen Tool
                </h2>
              </div>
              <p className="text-muted-foreground mb-6 calculator-font leading-relaxed">
                It's easy to use this allergen checker:
              </p>
              <ol className="space-y-4 list-decimal list-inside">
                <li className="text-foreground calculator-font">
                  <strong>Choose an allergen</strong> from the list.
                </li>
                <li className="text-foreground calculator-font">
                  <strong>See menu items</strong> that contain it.
                </li>
                <li className="text-foreground calculator-font">
                  <strong>Look for safer alternatives</strong>
                </li>
                <li className="text-foreground calculator-font">
                  <strong>Order with more confidence</strong>
                </li>
              </ol>
              <div className="mt-6 p-4 bg-primary/5 rounded-xl border border-primary/20">
                <p className="text-sm text-foreground calculator-font">
                  No sign up needed. No confusion. Just clear answers.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Why This Allergen Menu Is Helpful */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <Lightbulb className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Why This Allergen Menu Is Helpful
                </h2>
              </div>
              <ul className="space-y-3 list-disc list-inside">
                <li className="text-muted-foreground calculator-font">
                  <strong className="text-foreground">
                    Supports people with food allergies
                  </strong>
                </li>
                <li className="text-muted-foreground calculator-font">
                  <strong className="text-foreground">Saves you time</strong>{" "}
                  before you order
                </li>
                <li className="text-muted-foreground calculator-font">
                  <strong className="text-foreground">
                    Easy to understand
                  </strong>
                </li>
                <li className="text-muted-foreground calculator-font">
                  <strong className="text-foreground">Mobile friendly</strong>
                </li>
                <li className="text-muted-foreground calculator-font">
                  <strong className="text-foreground">Updated regularly</strong>{" "}
                  based on the latest panda express menu nutritional information
                </li>
                <li className="text-muted-foreground calculator-font">
                  <strong className="text-foreground">
                    Useful for kids, adults, and families
                  </strong>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Allergen Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-12">
            {allergens.map((allergen, index) => {
              const count = getItemsWithAllergen(allergen).length;
              const isSelected = selectedAllergen === allergen;

              return (
                <motion.button
                  key={allergen}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() =>
                    setSelectedAllergen(isSelected ? null : allergen)
                  }
                  className={cn(
                    "p-4 rounded-2xl border text-left transition-all",
                    isSelected
                      ? "bg-primary text-primary-foreground border-primary shadow-lg scale-105"
                      : "bg-card border-border/60 hover:border-primary/30 hover:shadow-md"
                  )}
                >
                  <span className="text-3xl mb-2 block">
                    {allergenInfo[allergen].icon}
                  </span>
                  <h3 className="font-semibold mb-1">{allergen}</h3>
                  <p
                    className={cn(
                      "text-sm",
                      isSelected
                        ? "text-primary-foreground/70"
                        : "text-muted-foreground"
                    )}
                  >
                    {count} items contain
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Selected Allergen Details */}
          {selectedAllergen && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="bg-card rounded-2xl border border-border/60 p-6">
                <div className="flex items-start gap-4 mb-6">
                  <span className="text-5xl">
                    {allergenInfo[selectedAllergen].icon}
                  </span>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">
                      {selectedAllergen}
                    </h2>
                    <p className="text-muted-foreground">
                      {allergenInfo[selectedAllergen].description}
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Contains */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center">
                        <X className="h-4 w-4 text-destructive" />
                      </div>
                      <h3 className="font-semibold text-foreground">
                        Contains {selectedAllergen} (
                        {getItemsWithAllergen(selectedAllergen).length})
                      </h3>
                    </div>
                    <div className="space-y-2 max-h-80 overflow-y-auto pr-2">
                      {getItemsWithAllergen(selectedAllergen).map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between p-3 bg-destructive/5 rounded-xl border border-destructive/10"
                        >
                          <span className="font-medium text-foreground">
                            {item.name}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {item.calories} cal
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Safe */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center">
                        <Check className="h-4 w-4 text-success" />
                      </div>
                      <h3 className="font-semibold text-foreground">
                        {selectedAllergen}-Free (
                        {getItemsWithoutAllergen(selectedAllergen).length})
                      </h3>
                    </div>
                    <div className="space-y-2 max-h-80 overflow-y-auto pr-2">
                      {getItemsWithoutAllergen(selectedAllergen).map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between p-3 bg-success/5 rounded-xl border border-success/10"
                        >
                          <span className="font-medium text-foreground">
                            {item.name}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {item.calories} cal
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Default State */}
          {!selectedAllergen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Select an Allergen
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Scroll up to the matrix to search and filter every item, or tap an allergen above for a shorter “contains
                vs. free” list.
              </p>
            </motion.div>
          )}
        </section>

        {/* Shared equipment & cross-contact disclaimer */}
        <section className="container pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-6 md:p-8">
              <div className="flex gap-4">
                <AlertTriangle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5" aria-hidden />
                <div>
                  <h3 className="font-semibold text-foreground mb-3 calculator-font text-lg">
                    Disclaimer: shared cooking equipment & cross contact
                  </h3>
                  <div className="space-y-3 text-sm text-muted-foreground calculator-font leading-relaxed">
                    <p>
                      Panda Express kitchens use <strong className="text-foreground">shared cooking equipment</strong>{" "}
                      (woks, grills, fryers, cutting surfaces, oil, and utensils). Even when a recipe does not list an
                      allergen, <strong className="text-foreground">cross contact</strong> can still occur during busy
                      service. This website reflects ingredient based tags from published nutrition data it is{" "}
                      <strong className="text-foreground">not a guarantee</strong> that a tray is free of trace allergens.
                    </p>
                    <p>
                      If you have a severe food allergy or celiac disease, treat this page as a planning aid only:{" "}
                      <strong className="text-foreground">speak with restaurant staff</strong>, review official Panda
                      Express allergen materials at the location, and ask how your order is prepared before you pay.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="container max-w-4xl mx-auto pb-12">
          <AuthorCard variant="featured" />
        </section>

        <PageFaqSection items={ALLERGEN_FAQS} />

        <section className="container max-w-4xl mx-auto pb-12">
          <PopularLinks links={LINK_SETS.allergenPage} />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Allergens;
