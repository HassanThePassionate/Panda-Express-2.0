import {
  Calculator,
  Filter,
  Zap,
  Shield,
  BarChart3,
  Smartphone,
  UtensilsCrossed,
} from "lucide-react";

const features = [
  {
    icon: UtensilsCrossed,
    title: "Meal Builder",
    description: [
      "Choose a bowl, plate, bigger plate, or family tray and add multiple sides and entrées in one place. Mix and match your favorite dishes to create the combination you want, then view the complete nutritional breakdown for your entire order. See total calories, protein, carbohydrates, fat, and sugar in one clear summary, making it easier to understand what you're ordering and compare different meal combinations.",
    
    ],
    color: "bg-orange-500/10 text-orange-600",
  },
  {
    icon: Calculator,
    title: "Instant Calculations",
    description: [
      "Build your bowl or plate item by item and watch calories and macros roll up the moment you tap an option. Totals stay in sync as you add sides or drinks, so you always see the full meal picture before you commit to an order.",
      "",
    ],
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Filter,
    title: "Smart Filtering",
    description: [
      "Slice the menu by category or search keywords to narrow hundreds of dishes down to what fits your diet and macro targets. Turn on allergen exclusions so items with eggs, tree nuts, shellfish, and other flagged ingredients drop out while you compare safer picks.",
      "",
    ],
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    icon: BarChart3,
    title: "Complete Nutrition",
    description: [
      "Every entrée and side lists calories plus a full macro split protein, carbohydrates, and fat alongside fiber, sugar, and sodium for context. Use those numbers together to spot hidden salt or sugar and to balance protein against carbs without juggling separate PDF nutrition tables.",
      "",
    ],
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    icon: Shield,
    title: "Allergen Safety",
    description: [
      "Major allergens wheat, soy, milk, sesame, and more are called out next to each recipe so you can plan what to order or avoid. This view is a planning aid not medical advice but it still saves time when you need to double check what might land on your tray or share equipment.",
      "",
    ],
    color: "bg-rose-500/10 text-rose-600",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: [
      "There is no sign up wall, no download, and no long form before you see calories, protein, and the rest of your meal totals. Open the page, pick your portions, and read macro estimates immediately whether you are meal prepping at home or deciding in the drive thru line",
      ".",
    ],
    color: "bg-sky-500/10 text-sky-600",
  },
  {
    icon: Smartphone,
    title: "Mobile Friendly",
    description: [
      "The layout stacks cleanly on phones so thumbs can reach search, filters, and the running nutrition summary without pinch zooming tiny text. Desktop users keep the same dense data grid, so you can research macros on a laptop and reorder on your phone without relearning the interface.",
      "",
    ],
    color: "bg-purple-500/10 text-purple-600",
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
        className="text-3xl md:text-4xl font-bold text-foreground mb-4 md:mb-6 text-center calculator-font text-balance max-w-4xl mx-auto"
      >
        Calories, protein, macros, and allergens plan your meal with these
        features
      </h2>
      <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 list-none m-0 p-0">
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
