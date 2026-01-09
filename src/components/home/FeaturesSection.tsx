import {
  Calculator,
  Filter,
  Zap,
  Shield,
  BarChart3,
  Smartphone,
} from "lucide-react";

const features = [
  {
    icon: Calculator,
    title: "Instant Calculations",
    description:
      "Add items to your meal and see nutrition totals update in real-time.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Filter,
    title: "Smart Filtering",
    description:
      "Filter by category and exclude allergens to find safe meal options.",
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    icon: BarChart3,
    title: "Complete Nutrition",
    description:
      "View calories, protein, carbs, fat, and sugar for every dish.",
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    icon: Shield,
    title: "Allergen Safety",
    description: "Easily identify and avoid dishes with specific allergens.",
    color: "bg-rose-500/10 text-rose-600",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "No sign-up required. Start calculating your meal instantly.",
    color: "bg-sky-500/10 text-sky-600",
  },
  {
    icon: Smartphone,
    title: "Mobile Friendly",
    description:
      "Use on any device - optimized for phones, tablets, and desktops.",
    color: "bg-purple-500/10 text-purple-600",
  },
];

export const FeaturesSection = () => {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {features.map((feature, index) => {
        const Icon = feature.icon;
        return (
          <div
            key={feature.title}
            className="group p-6 bg-card rounded-2xl border border-border/60 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
          >
            <div
              className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
            >
              <Icon className="h-7 w-7" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              {feature.title}
            </h3>
            <p className="text-muted-foreground">{feature.description}</p>
          </div>
        );
      })}
    </div>
  );
};
