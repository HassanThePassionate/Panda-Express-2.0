import Link from "next/link";
import { ChevronDown } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CATEGORIES, type Category } from "@/data/categories";
import { menuItems } from "@/data/menuData";

const TABLE_LABELS: Record<Category, string> = {
  Sides: "Sides Nutrition Info",
  Vegetables: "Vegetables Nutrition Info",
  Specialty: "Specialty Nutrition Info",
  Chicken: "Chicken Nutrition Info",
  "Chicken Breast": "Chicken Breast Nutrition Info",
  Beef: "Beef Nutrition Info",
  Seafood: "Seafood Nutrition Info",
  Appetizers: "Appetizers Nutrition Info",
  "Cub Meals": "Cub Meals Nutrition Info",
  More: "Sauces & More Nutrition Info",
  Soup: "Soup Nutrition Info",
  Beverages: "Beverages Nutrition Info",
};

function formatNum(n: number): string {
  return Number.isInteger(n) ? String(n) : String(Number(n.toFixed(2)));
}

/** Homepage category nutrition tables merged into a single section per Step 12 & 17. */
export function HomeNutritionTables() {
  const grouped = CATEGORIES.map((category) => ({
    category,
    items: menuItems.filter((item) => item.category === category),
  })).filter((group) => group.items.length > 0);

  return (
    <section className="py-12 bg-gradient-to-br from-background via-muted/30 to-background">
      <div className="container">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
            Panda Express Nutrition by Menu Category
          </h2>
          <div className="text-muted-foreground text-center calculator-font text-base md:text-lg mb-8 max-w-3xl mx-auto space-y-3">
            <p>
              Browse Panda Express nutrition information by menu category to
              compare calories, protein, carbohydrates, fat, sugar, sodium, and
              serving information for individual items.
            </p>
            <p>
              Choose a category below to view detailed nutrition facts, or use
              the calculator above to combine multiple items and see the totals
              for a complete meal. You can also explore our full{" "}
              <Link
                href="/panda-express-menu"
                className="text-primary hover:underline font-semibold"
              >
                Panda Express Menu Nutrition
              </Link>{" "}
              page for an all-in-one view.
            </p>
          </div>

          <div className="space-y-4">
            {grouped.map(({ category, items }) => (
              <details
                key={category}
                className="group details-animate bg-card border border-border/60 rounded-xl px-5 data-[state=open]:shadow-md transition-shadow"
              >
                <summary className="list-none cursor-pointer flex w-full items-center justify-between gap-2 text-left font-medium text-foreground hover:no-underline py-4 calculator-font [&::-webkit-details-marker]:hidden">
                  <span>{TABLE_LABELS[category]}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <div className="details-animate-panel">
                  <div className="details-animate-panel-inner">
                    <div className="text-muted-foreground overflow-x-auto pb-4">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Item</TableHead>
                            <TableHead>Serving Size (oz)</TableHead>
                            <TableHead>Calories</TableHead>
                            <TableHead>Total Fat (g)</TableHead>
                            <TableHead>Carbs (g)</TableHead>
                            <TableHead>Sugars (g)</TableHead>
                            <TableHead>Protein (g)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {items.map((item) => (
                            <TableRow key={item.id}>
                              <TableCell className="font-medium">
                                <Link
                                  href={`/item/${item.id}`}
                                  className="hover:text-primary hover:underline"
                                >
                                  {item.name}
                                </Link>
                              </TableCell>
                              <TableCell>{formatNum(item.servingOz)}</TableCell>
                              <TableCell>{item.calories}</TableCell>
                              <TableCell>{formatNum(item.totalFat)}</TableCell>
                              <TableCell>{formatNum(item.carbohydrates)}</TableCell>
                              <TableCell>{formatNum(item.sugars)}</TableCell>
                              <TableCell>{formatNum(item.protein)}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
