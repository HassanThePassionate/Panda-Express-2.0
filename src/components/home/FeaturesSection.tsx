import {
  Calculator,
  Filter,
  Shield,
  UtensilsCrossed,
} from "lucide-react";

const features = [
  {
    icon: UtensilsCrossed,
    title: "Meal Builder",
    description: [
      "Build a Bowl, Plate, Bigger Plate, Cub Meal, or custom order by combining sides, entrées, drinks, and extras. See the combined calories and nutrition for your complete meal in one place.",
    ],
    color: "bg-orange-500/10 text-orange-600",
  },
  {
    icon: Calculator,
    title: "Instant Nutrition Totals",
    description: [
      "As you add or remove menu items, the calculator automatically updates your total calories, protein, carbohydrates, fat, sugar, and sodium.",
    ],
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Filter,
    title: "Search & Filters",
    description: [
      "Quickly find menu items by name or category and use available nutrition and allergen filters to narrow the options you want to compare.",
    ],
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    icon: Shield,
    title: "Allergen Information",
    description: [
      "View listed allergen information alongside menu items while planning your order. Because Panda Express uses shared preparation and cooking equipment, allergen filters should not be treated as a guarantee that an item is completely allergen-free.",
    ],
    color: "bg-rose-500/10 text-rose-600",
  },
];

export const FeaturesSection = () => {
  return (
    <section
      className="w-full"
      aria-labelledby="features-section-heading"
    >
      <h2
        id="features-section-heading"
        className="text-3xl md:text-4xl font-bold text-foreground mb-6 md:mb-8 text-center calculator-font text-balance max-w-4xl mx-auto"
      >
        Everything You Need to Build and Compare Your Panda Express Meal
      </h2>
      <ul className="grid md:grid-cols-2 gap-6 list-none m-0 p-0 max-w-5xl mx-auto">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <li key={feature.title} className="min-w-0">
              <article className="group h-full p-6 bg-card rounded-2xl border border-border/60 hover:border-primary/30 hover:shadow-lg transition-all duration-300 flex flex-col gap-4">
                <span
                  className={`inline-flex w-14 h-14 rounded-xl ${feature.color} items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}
                  aria-hidden
                >
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="text-xl font-semibold text-foreground">
                  {feature.title}
                </h3>
                {feature.description.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-muted-foreground text-[15px] leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
