import Link from "next/link";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Soup,
  Utensils,
  Layers,
  Users,
  Beef,
  Salad,
  Scale,
  Wheat,
  Drumstick,
  CupSoda,
  Shield,
  Database,
  ArrowRight,
} from "lucide-react";

const MEAL_SIZES = [
  {
    href: "/meal-builder?format=bowl#builder",
    icon: Soup,
    title: "Bowl",
    subtitle: "1 side + 1 entrée",
    description:
      "A Bowl is a simple option when you want one side paired with your favorite entrée. Build your combination and check the total nutrition for the complete meal.",
  },
  {
    href: "/meal-builder?format=plate#builder",
    icon: Utensils,
    title: "Plate",
    subtitle: "1 side + 2 entrées",
    description:
      "The Plate gives you one side and two entrées, making it a flexible choice when you want to combine different flavors. Add your selections to compare the total calories and nutritional values.",
  },
  {
    href: "/meal-builder?format=bigger-plate#builder",
    icon: Layers,
    title: "Bigger Plate",
    subtitle: "1 side + 3 entrées",
    description:
      "The Bigger Plate includes one side and three entrées, giving you more variety in a single meal. Use the calculator to see how your selections affect the overall nutrition.",
  },
  {
    href: "/meal-builder?format=family-tray#builder",
    icon: Users,
    title: "Family Tray",
    subtitle: "Multiple sides + entrées",
    description:
      "Build a larger combination with multiple sides and entrées for sharing or a bigger meal. Add your selections to see the combined nutrition information for the entire tray.",
  },
] as const;

const POPULAR_COMBOS = [
  {
    href: "/guides/panda-express-high-protein-meals",
    buildHref: "/meal-builder?format=plate#builder",
    title: "High Protein Meal",
    subtitle: "Protein-focused entrée + lighter side",
    description:
      "Combine a protein-rich entrée with a lighter side to create a meal with more protein. Adjust the selections in the meal builder to find a combination that fits your preferences.",
  },
  {
    href: "/guides/lowest-calorie-panda-express-items",
    buildHref: "/meal-builder?format=bowl#builder",
    title: "Lower Calorie Meal",
    subtitle: "Lower-calorie entrée + Super Greens",
    description:
      "Pair a lower-calorie entrée with Super Greens for a lighter meal combination. Use the calculator to compare different options and see the total calories and nutrition.",
  },
  {
    href: "/guides/panda-express-healthy-options",
    buildHref: "/meal-builder?format=plate#builder",
    title: "Balanced Meal",
    subtitle: "Protein + side + vegetables",
    description:
      "Create a balanced combination by pairing a protein-focused entrée with your preferred side and vegetables. Review the complete nutrition breakdown before choosing your meal.",
  },
  {
    href: "/guides/panda-express-bowl-calories",
    buildHref: "/meal-builder?format=family-tray#builder",
    title: "Family Meal",
    subtitle: "Multiple entrées + sides for sharing",
    description:
      "Build a larger meal by combining multiple entrées and sides for sharing. Add your selections to see the combined nutrition information for the entire meal.",
  },
] as const;

export const HOW_TO_STEPS = [
  {
    title: "Choose Your Meal Format",
    text: "Select Bowl, Plate, Bigger Plate, Family Tray, or Custom Tray. Your selection determines how many sides and entrées you can add to your meal.",
    image: {
      src: "/how-to-choose-panda-express-meal-format.png",
      alt: "Panda Express Meal Builder showing Bowl, Plate, Bigger Plate, Family Tray, and Custom Tray format options with Plate selected",
      width: 1024,
      height: 439,
    },
  },
  {
    title: "Search or Filter Dishes",
    text: "Use the search bar to quickly find a dish by name. You can also use Filter by Allergens to hide items containing peanuts, sesame, soy, wheat, or other listed allergens.",
    image: {
      src: "/how-to-search-filter-panda-express-meal-builder.png",
      alt: "Panda Express Meal Builder search bar and allergen filter below the meal format picker, with the nutrition sidebar on the right",
      width: 1024,
      height: 358,
    },
  },
  {
    title: "Add Your Sides",
    text: "Open the Sides section and select Add next to options such as Fried Rice, White Steamed Rice, or Super Greens. The selection counter shows how many sides your chosen meal format allows.",
    image: {
      src: "/how-to-add-panda-express-side-to-meal-builder.png",
      alt: "Panda Express Meal Builder Sides list showing Fried Rice, White Steamed Rice, and Add buttons with a 0 of 1 side counter",
      width: 1024,
      height: 406,
    },
  },
  {
    title: "Add Your Entrées",
    text: "Browse the Entrées section and add dishes such as Super Greens Entree, Eggplant Tofu, Orange Chicken, or other available options. Your selected items are added directly to your tray.",
    image: {
      src: "/how-to-add-panda-express-entree-to-meal-builder.png",
      alt: "Panda Express Meal Builder Entrées list with Add buttons for Super Greens Entree, Eggplant Tofu, Beyond Orange Chicken, and Black Pepper Chicken",
      width: 1024,
      height: 451,
    },
  },
  {
    title: "Review Your Nutrition Totals",
    text: "The Complete Meal Nutrition section updates as you build your order. Review total calories, protein, carbohydrates, fat, and sugar, then swap items to create a different combination if needed.",
    image: {
      src: "/how-to-review-panda-express-meal-nutrition.png",
      alt: "Panda Express Meal Builder nutrition sidebar showing Fried Rice plus Super Greens Entree totaling 710 calories with protein, carbs, fat, and sugar",
      width: 1024,
      height: 497,
    },
  },
] as const;

const GOAL_CARDS = [
  {
    icon: Beef,
    title: "Higher Protein",
    text: "Choose a protein-rich entrée and pair it with your preferred side. The meal builder calculates the total protein for your complete combination so you can easily compare different options.",
  },
  {
    icon: Salad,
    title: "Lower Calorie",
    text: "Choose lighter sides such as Super Greens and compare entrée options to create a meal with a lower overall calorie total.",
  },
  {
    icon: Wheat,
    title: "Lower Carb",
    text: "Review the carbohydrate content of your meal as you build it. Try different sides and entrées to create a combination with fewer carbohydrates based on your preferences.",
  },
  {
    icon: Scale,
    title: "Balanced Meal",
    text: "Combine a protein-rich entrée with a side and vegetable-based option, then review the overall calories, protein, carbohydrates, and fat for your complete meal.",
  },
] as const;

const MENU_CATEGORIES = [
  {
    title: "Entrées",
    text: "Explore popular entrées such as Orange Chicken, Grilled Teriyaki Chicken, Kung Pao Chicken, and other available dishes. Review their nutrition information before adding them to your meal.",
    href: "/panda-express-menu",
    label: "View All Entrées",
    items: [
      { href: "/item/orange-chicken", label: "Orange Chicken" },
      { href: "/item/grilled-teriyaki-chicken", label: "Grilled Teriyaki Chicken" },
      { href: "/item/kung-pao-chicken", label: "Kung Pao Chicken" },
    ],
  },
  {
    title: "Sides",
    text: "Compare popular sides such as Chow Mein, Fried Rice, White Steamed Rice, and Super Greens. Check their nutrition information to see how each option affects your complete meal.",
    href: "/panda-express-menu",
    label: "View All Sides",
    items: [
      { href: "/item/chow-mein", label: "Chow Mein" },
      { href: "/item/fried-rice", label: "Fried Rice" },
      { href: "/item/super-greens", label: "Super Greens" },
    ],
  },
  {
    title: "Appetizers",
    text: "Browse appetizers such as Vegetable Spring Roll, Chicken Egg Roll, and Cream Cheese Rangoon. Check their nutritional information before adding an appetizer to your order.",
    href: "/panda-express-menu",
    label: "View All Appetizers",
    items: [
      { href: "/item/vegetable-spring-roll", label: "Vegetable Spring Roll" },
      { href: "/item/chicken-egg-roll", label: "Chicken Egg Roll" },
      { href: "/item/cream-cheese-rangoon", label: "Cream Cheese Rangoon" },
    ],
  },
  {
    title: "Beverages",
    text: "Check nutrition information for beverages including teas, lemonades, and other drinks. Remember that beverages can also contribute calories and sugar to your overall meal.",
    href: "/panda-express-menu",
    label: "View All Beverages",
    items: [
      { href: "/item/black-tea-medium", label: "Black Tea" },
      { href: "/item/minute-maid-lemonade-medium", label: "Lemonade" },
      { href: "/item/sweet-tea-medium", label: "Sweet Tea" },
    ],
  },
] as const;

export const MEAL_BUILDER_FAQS = [
  {
    question: "Can I build a Panda Express Bowl with the calculator?",
    answer:
      "Yes. Choose Bowl as your meal format, then add 1 side and 1 entrée. The totals update as you add items so you can see the full nutrition for that combination.",
  },
  {
    question: "How many entrées can I add to a Plate?",
    answer:
      "A Plate includes 1 side and 2 entrées. If you want 3 entrées, switch to Bigger Plate. Family Tray and Custom Tray allow more items.",
  },
  {
    question: "Can I build a Family Tray?",
    answer:
      "Yes. Select Family Tray to add up to 3 sides and 4 entrées, then review the combined nutrition for the whole tray.",
  },
  {
    question: "Can I create a custom Panda Express meal?",
    answer:
      "Yes. Choose Custom Tray if you want to add any mix of sides and entrées without the usual bowl or plate limits.",
  },
  {
    question: "Does the calculator show total protein and carbs?",
    answer:
      "Yes. After you add items, the meal summary shows total calories, protein, carbohydrates, fat, and sugar, plus a per-item breakdown.",
  },
  {
    question: "Can I filter meals by allergens?",
    answer:
      "Yes. Use the allergen filters above the sides and entrées lists to hide items that contain available allergen information such as peanuts, sesame, soy, or wheat. Always verify allergen details with the restaurant if you have a serious allergy.",
  },
  {
    question: "Can I change my meal after adding items?",
    answer:
      "Yes. You can add or remove sides and entrées at any time, switch meal formats, or clear the tray and start over. Changing formats may trim extra items if they go over the new limit.",
  },
  {
    question: "Is the Panda Express Meal Builder free?",
    answer:
      "Yes. You can build meals, compare combinations, and review nutrition totals without creating an account or paying a fee.",
  },
] as const;

export function MealBuilderBelow() {
  return (
    <>
      <section className="py-12 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-center calculator-font">
              Compare Panda Express Meal Sizes
            </h2>
            <p className="text-muted-foreground text-center calculator-font text-base md:text-lg leading-relaxed mb-8">
              Choose the meal format that best matches your appetite and
              preferences, then add your favorite sides and entrées to see the
              complete nutrition totals. Comparing meal sizes makes it easier to
              understand how different combinations affect calories, protein,
              carbohydrates, fat, and sodium before you order.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {MEAL_SIZES.map((size) => {
                const Icon = size.icon;
                return (
                  <Link
                    key={size.title}
                    href={size.href}
                    className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 hover:border-primary/40 transition-colors"
                  >
                    <Icon className="h-6 w-6 text-primary mb-3" />
                    <h3 className="text-xl font-semibold text-foreground mb-1 calculator-font">
                      {size.title}
                    </h3>
                    <p className="text-sm font-medium text-foreground/80 calculator-font mb-2">
                      {size.subtitle}
                    </p>
                    <p className="text-muted-foreground calculator-font text-sm md:text-base leading-relaxed">
                      {size.description}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-center calculator-font">
              Popular Panda Express Meal Combinations
            </h2>
            <p className="text-muted-foreground text-center calculator-font text-base md:text-lg leading-relaxed mb-8">
              Explore popular meal combinations designed around different
              preferences, from higher-protein meals to lighter and more
              balanced options. Choose a combination below to learn more, or use
              Build This Meal to customize the selections and view the complete
              nutrition totals.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {POPULAR_COMBOS.map((combo) => (
                <div
                  key={combo.title}
                  className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 flex flex-col"
                >
                  <h3 className="text-xl font-semibold text-foreground mb-1 calculator-font">
                    <Link href={combo.href} className="hover:text-primary">
                      {combo.title}
                    </Link>
                  </h3>
                  <p className="text-sm font-medium text-foreground/80 calculator-font mb-2">
                    {combo.subtitle}
                  </p>
                  <p className="text-muted-foreground calculator-font text-sm md:text-base leading-relaxed mb-4 flex-1">
                    {combo.description}
                  </p>
                  <Link
                    href={combo.buildHref}
                    className={cn(
                      buttonVariants({ size: "sm" }),
                      "calculator-font w-fit gap-2",
                    )}
                  >
                    Build This Meal
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
              How to Use the Panda Express Meal Builder
            </h2>
            <p className="text-muted-foreground text-center calculator-font text-base md:text-lg leading-relaxed mb-8">
              Follow these simple steps to build your meal and see the complete
              nutrition information for your selected sides and entrées.
            </p>
            <div className="space-y-6">
              {HOW_TO_STEPS.map((step, index) => (
                <div
                  key={step.title}
                  className="bg-card rounded-xl border border-border/60 p-6"
                >
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    {index + 1}. {step.title}
                  </h3>
                  <p className="text-muted-foreground calculator-font mb-4">
                    {step.text}
                  </p>
                  <figure className="overflow-hidden rounded-xl border border-border/40 bg-muted/20">
                    <Image
                      src={step.image.src}
                      alt={step.image.alt}
                      width={step.image.width}
                      height={step.image.height}
                      sizes="(max-width: 768px) 100vw, 896px"
                      className="w-full h-auto"
                      priority={index === 0}
                    />
                    <figcaption className="px-3 py-2 text-xs text-muted-foreground calculator-font">
                      {step.title}
                    </figcaption>
                  </figure>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-center calculator-font">
              Build a Meal That Fits Your Goals
            </h2>
            <p className="text-muted-foreground text-center calculator-font text-base md:text-lg leading-relaxed mb-8">
              Use the meal builder to create different combinations based on the
              nutrition information that matters most to you. Adjust your sides
              and entrées to build a higher-protein, lower-calorie, lower-carb,
              or more balanced meal, then review the complete nutrition totals
              before ordering.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {GOAL_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="bg-card rounded-2xl border border-border/60 shadow-soft p-6"
                  >
                    <Icon className="h-6 w-6 text-primary mb-3" />
                    <h3 className="text-xl font-semibold text-foreground mb-2 calculator-font">
                      {card.title}
                    </h3>
                    <p className="text-muted-foreground calculator-font">{card.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-center calculator-font">
              Explore Panda Express Nutrition by Category
            </h2>
            <p className="text-muted-foreground text-center calculator-font text-base md:text-lg leading-relaxed mb-8">
              Browse nutrition information by menu category to quickly find
              individual dishes and compare their nutritional values. Explore
              entrées, sides, appetizers, and beverages before adding items to
              your meal.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {MENU_CATEGORIES.map((category) => (
                <div
                  key={category.title}
                  className="bg-card rounded-2xl border border-border/60 shadow-soft p-6"
                >
                  <div className="flex items-center gap-2 mb-3">
                    {category.title === "Beverages" ? (
                      <CupSoda className="h-5 w-5 text-primary" />
                    ) : (
                      <Drumstick className="h-5 w-5 text-primary" />
                    )}
                    <h3 className="text-xl font-semibold text-foreground calculator-font">
                      {category.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground calculator-font mb-3">
                    {category.text}
                  </p>
                  <ul className="space-y-1 mb-4">
                    {category.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="text-sm text-primary hover:underline calculator-font"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={category.href}
                    className="text-sm font-semibold text-foreground hover:text-primary calculator-font inline-flex items-center gap-1"
                  >
                    {category.label} →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Check Allergens Before Building Your Meal
                </h2>
              </div>
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed mb-4">
                Use the built-in allergen filters to identify menu items with
                available allergen information. This makes it easier to narrow
                down your choices while building a meal. If you have a serious
                food allergy, always verify the latest ingredient and allergen
                information directly with Panda Express before ordering.
              </p>
              <Link
                href="/panda-express-allergen-menu"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "calculator-font gap-2",
                )}
              >
                View Allergen Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <div className="flex items-center gap-2 mb-4">
                <Database className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Where Does Our Nutrition Data Come From?
                </h2>
              </div>
              <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
                Our calculator uses nutrition information from Panda Express
                disclosures to help you explore individual menu items and
                calculate complete meal totals. Nutrition information, serving
                sizes, ingredients, and menu availability can change over time,
                so always check the latest information before ordering.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="py-12 md:py-16 bg-gradient-to-br from-background via-muted/30 to-background scroll-mt-20">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center calculator-font">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {MEAL_BUILDER_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-card rounded-2xl border border-border/60 shadow-soft p-6"
                >
                  <h3 className="text-xl font-semibold text-foreground mb-3 calculator-font">
                    {faq.question}
                  </h3>
                  <p className="text-muted-foreground calculator-font text-base leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
