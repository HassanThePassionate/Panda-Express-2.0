import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { useSEO } from "@/hooks/useSEO";
import { getWebPageSchema, getBreadcrumbSchema } from "@/lib/seo/schemas";
import { useMemo } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  BookOpen,
  Utensils,
  Leaf,
  Scale,
  Target,
  Lightbulb,
  AlertCircle,
  CheckCircle2,
  Zap,
  Droplets,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const LowCaloriesOptions = () => {
  const baseUrl = "https://pandaexpressnutritioncalcu.com";
  const currentUrl = `${baseUrl}/guides/low-calories-options`;
  const title = "Low Calorie Options at Panda Express | Healthy Meal Guide";
  const description = "Discover the best low calorie entrees and sides at Panda Express. Learn smart tips to build healthy meals under 300 calories and stay on track.";

  const breadcrumbSchema = useMemo(
    () =>
      getBreadcrumbSchema([
        { name: "Home", url: `${baseUrl}/` },
        { name: "Nutrition Guides", url: `${baseUrl}/guides` },
        { name: "Low Calories Options", url: currentUrl },
      ]),
    [currentUrl]
  );

  const webPageSchema = useMemo(
    () => getWebPageSchema(title, description, currentUrl),
    [title, description, currentUrl]
  );

  const seoElement = useSEO({
    title: title,
    description: description,
    keywords: "low calorie panda express, panda express low calorie options, healthy low calorie meals, panda express diet, weight loss panda express",
    canonical: currentUrl,
    schema: [webPageSchema, breadcrumbSchema],
  });

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {seoElement}
      <Navbar />

      <main className="flex-1">

        {/* Hero */}
        <section className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground py-20">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/15 backdrop-blur-sm text-sm font-medium mb-6 calculator-font">
                <Scale className="h-4 w-4" />
                Low Calorie Guide
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 calculator-font">
                Low Calorie Options at Panda Express: Complete Guide
              </h1>
              <p className="text-lg text-primary-foreground/90 calculator-font">
                Discover the best low calorie entrees and sides to stay on track with your health goals
              </p>
            </motion.div>
          </div>
        </section>

        {/* Hero Image */}
        <section className="container py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <img
                src="/low-calorie-options-at-panda-express-complete-guide.jpeg"
                alt="Low Calorie Options at Panda Express Complete Guide"
                className="w-full h-auto object-cover"
              />
            </div>
          </motion.div>
        </section>

        {/* Content Section */}
        <section className="container py-12 md:py-16">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Best Low-Calorie Entrees */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-emerald-500/10">
                  <Utensils className="h-6 w-6 text-emerald-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Best Low-Calorie Entrees
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                If you're looking to enjoy delicious meals at Panda Express without overloading on calories, choosing the right entrees is key. <a href="/#calculator" className="text-primary hover:underline font-semibold">Panda Express</a> offers several flavorful options that are low in calories but big on taste. These entrees allow you to maintain a balanced diet while still savoring your favorite Chinese-inspired dishes. Below are some of the best low-calorie entrees you can enjoy guilt-free.
              </p>

              <div className="space-y-6">
                <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-emerald-50/50 dark:from-emerald-950/20 dark:to-emerald-950/10 border border-emerald-200 dark:border-emerald-900">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                      150 cal
                    </Badge>
                    <h3 className="text-xl font-bold text-foreground calculator-font">
                      Broccoli Beef
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    Broccoli Beef is a classic Panda Express entree that combines tender slices of beef with fresh broccoli florets in a savory ginger soy sauce. At just 150 calories per serving, it's one of the lowest-calorie meat options on the menu. This dish is packed with protein and fiber, making it an excellent choice for anyone aiming to manage their calorie intake while still feeling full and satisfied.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-gradient-to-r from-blue-50 to-blue-50/50 dark:from-blue-950/20 dark:to-blue-950/10 border border-blue-200 dark:border-blue-900">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge variant="secondary" className="bg-blue-500/10 text-blue-700 dark:text-blue-400">
                      220 cal
                    </Badge>
                    <h3 className="text-xl font-bold text-foreground calculator-font">
                      Mushroom Chicken
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    Mushroom Chicken offers a tasty mix of tender chicken pieces and mushrooms sautéed in a flavorful light ginger soy sauce. With only 220 calories per serving, this entree is both satisfying and low in calories. It's ideal for those who want a mild yet delicious dish that supports their weight management goals without compromising on flavor.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-gradient-to-r from-amber-50 to-amber-50/50 dark:from-amber-950/20 dark:to-amber-950/10 border border-amber-200 dark:border-amber-900">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge variant="secondary" className="bg-amber-500/10 text-amber-700 dark:text-amber-400">
                      280 cal
                    </Badge>
                    <h3 className="text-xl font-bold text-foreground calculator-font">
                      Black Pepper Chicken
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    Black Pepper Chicken features crispy chicken bites coated in a bold black pepper sauce with onions and bell peppers. While slightly higher in calories than the other options at 280 calories per serving, it remains a smart choice for a flavorful, low-calorie meal. The spicy kick makes it a favorite for those looking to add some excitement while staying on track with their diet.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Best Low-Calorie Sides */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-green-500/10">
                  <Leaf className="h-6 w-6 text-green-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Best Low-Calorie Sides
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Pairing your entree with the right sides can help you keep your meal low in calories without sacrificing flavor or satisfaction. Panda Express offers some excellent low-calorie side options that complement their entrees perfectly. These sides are packed with nutrients and fiber, helping you feel full while sticking to your calorie goals.
              </p>

              <div className="space-y-6">
                <div className="p-4 rounded-xl bg-gradient-to-r from-green-50 to-green-50/50 dark:from-green-950/20 dark:to-green-950/10 border border-green-200 dark:border-green-900">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge variant="secondary" className="bg-green-500/10 text-green-700 dark:text-green-400">
                      130 cal
                    </Badge>
                    <h3 className="text-xl font-bold text-foreground calculator-font">
                      Super Greens
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    Super Greens is a nutritious and delicious side made from a blend of fresh broccoli, kale, and cabbage lightly steamed to preserve their natural flavors and nutrients. At only 130 calories per serving, it's a great way to add vitamins, minerals, and fiber to your meal. This side is perfect for anyone looking to boost their vegetable intake without adding extra calories.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-gradient-to-r from-green-50 to-green-50/50 dark:from-green-950/20 dark:to-green-950/10 border border-green-200 dark:border-green-900">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge variant="secondary" className="bg-green-500/10 text-green-700 dark:text-green-400">
                      90 cal
                    </Badge>
                    <h3 className="text-xl font-bold text-foreground calculator-font">
                      Super Greens Entree
                    </h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    For those seeking an even lighter option, the Super Greens Entree offers the same healthy vegetable blend but in a smaller portion size, totaling just 90 calories. It's an ideal choice if you want to keep your meal light or if you're pairing it with another low-calorie entree. Both Super Greens options provide a fresh, healthy addition to your Panda Express meal.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Vegetarian Low-Calorie Options */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-teal-500/10">
                  <Leaf className="h-6 w-6 text-teal-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Vegetarian Low-Calorie Options
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                Panda Express offers several tasty vegetarian options that are perfect for anyone looking to enjoy a low-calorie meal without compromising on flavor. Whether you follow a vegetarian diet or simply want to add more plant-based dishes to your routine, these options provide healthy, satisfying choices.
              </p>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                One popular vegetarian low-calorie option is the Super Greens, a blend of broccoli, kale, and cabbage packed with fiber and essential nutrients, making it both filling and nutritious. Additionally, the Mixed Veggies side, which typically includes a colorful mix of fresh vegetables lightly steamed, is another great choice for those watching their calorie intake.
              </p>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                For a more substantial meal, you can combine these vegetable sides with other plant-based entrees or customize your bowl with tofu (if available) or extra vegetables to boost protein and fiber without adding many calories.
              </p>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                Choosing vegetarian low-calorie options at Panda Express helps support a balanced diet, reduces calorie consumption, and introduces a variety of vitamins and minerals essential for overall health. These choices are ideal for anyone aiming to maintain or lose weight while enjoying flavorful, satisfying meals.
              </p>
            </motion.div>

            {/* Building a Low-Calorie Meal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-purple-500/10">
                  <Target className="h-6 w-6 text-purple-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Building a Low-Calorie Meal
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Creating a balanced, low-calorie meal at Panda Express is easier than you might think. The key is to combine the right entrees and sides that fit your calorie goals without sacrificing taste or satisfaction. Start by choosing one of the best low-calorie entrees, such as Broccoli Beef or Mushroom Chicken, and pair it with a nutritious side like Super Greens. This approach ensures you get a good mix of protein, fiber, and essential nutrients while keeping your meal light.
              </p>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                Portion control also plays a crucial role—opting for smaller servings or combining half portions can help you stay within your calorie limit. Additionally, selecting items with lighter sauces or steamed vegetables can further reduce calorie intake. By thoughtfully building your meal, you can enjoy a delicious Panda Express experience that supports your health and weight management goals.
              </p>
            </motion.div>

            {/* Sample Combinations Under 300 Calories */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4">
                Sample Combinations Under 300 Calories
              </h2>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                Here are some tasty sample meal combinations you can order at Panda Express, all under 300 calories:
              </p>
              <div className="overflow-x-auto mb-4">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Meal Combination</TableHead>
                      <TableHead>Total Calories</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Broccoli Beef (150 cal) + Super Greens (130 cal)</TableCell>
                      <TableCell className="font-medium">280 calories</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Mushroom Chicken (220 cal) + Super Greens Entree (90 cal)</TableCell>
                      <TableCell className="font-medium">310 calories (slightly above 300, but still low)</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Black Pepper Chicken (280 cal) + Small Side of Mixed Veggies (~50 cal)</TableCell>
                      <TableCell className="font-medium">~330 calories (moderate, still a smart choice)</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                For stricter calorie limits, you can mix and match smaller portions or choose vegetable-based sides to keep meals well below 300 calories. These combinations provide flavorful options that fit a low-calorie lifestyle without feeling like a sacrifice.
              </p>
            </motion.div>

            {/* Smart Ordering Tips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-orange-500/10">
                  <Lightbulb className="h-6 w-6 text-orange-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Smart Ordering Tips
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Making smart choices when <a href="https://pandaexpressnutritioncalcu.com/blog/how-to-order-at-panda-express" className="text-primary hover:underline font-semibold">ordering at Panda Express</a> can help you enjoy your meal while staying on track with your low-calorie goals. By focusing on the base of your meal, selecting the right proteins, and controlling portions, you can build satisfying dishes that support your health and nutrition needs.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    Choose Your Base Wisely
                  </h3>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    The base of your meal, whether it's rice, noodles, or vegetables, significantly impacts your calorie intake. Opting for steamed vegetables or a smaller portion of brown or white rice can drastically reduce calories compared to fried rice or chow mein. Vegetables add fiber and nutrients without many calories, making them a great choice to keep your meal light and balanced.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    Protein Selection
                  </h3>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    Protein is essential for satiety and muscle maintenance, but not all protein options have the same calorie content. Choose lean proteins like Broccoli Beef, Mushroom Chicken, or Black Pepper Chicken, which are lower in calories but still flavorful and filling. Avoid fried or heavily sauced protein options to keep your calorie count down without sacrificing taste.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                    Portion Control
                  </h3>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    Even healthy foods can add up if eaten in large quantities. Be mindful of portion sizes by ordering smaller servings or sharing larger portions. Many Panda Express locations offer "lighter" or half-size options, which can help you enjoy a variety of dishes without overeating. Pairing smaller portions with vegetable sides is a smart way to stay satisfied and keep calories in check.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* High-Calorie Items to Avoid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-red-500/10">
                  <AlertCircle className="h-6 w-6 text-red-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  High-Calorie Items to Avoid
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                When aiming for a low-calorie meal at Panda Express, it's important to be aware of menu items that tend to be high in calories, fats, and sugars. Avoiding these options can help you stay within your calorie goals and maintain a healthier diet.
              </p>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                Some of the highest-calorie entrees include dishes like Orange Chicken, Honey Walnut Shrimp, and Kung Pao Chicken, which are often deep-fried and coated in sweet, calorie-dense sauces. These meals can easily contain 400 to 500 calories or more per serving, making them less suitable for those watching their calorie intake.
              </p>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                Similarly, sides such as Fried Rice and Chow Mein are higher in calories due to their oil content and preparation methods. Opting for steamed rice or vegetable-based sides instead can help you cut unnecessary calories.
              </p>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                Sauces and extras can also add hidden calories. Be cautious with extra sauce portions or dipping sauces, as these often contain added sugars and fats. By steering clear of these high-calorie items, you can enjoy Panda Express meals that support your health goals while still tasting great.
              </p>
            </motion.div>

            {/* Tips for Success */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-cyan-500/10">
                  <CheckCircle2 className="h-6 w-6 text-cyan-600" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Tips for Success
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-6">
                Sticking to your low-calorie goals at Panda Express—and in general—takes a bit of planning and mindfulness. Here are some effective tips to help you stay on track without feeling deprived:
              </p>
              <ul className="space-y-3 text-muted-foreground calculator-font text-base md:text-lg">
                <li>
                  <strong className="text-foreground">Plan Ahead:</strong> Before you visit, check Panda Express's nutrition information online. Knowing which menu items fit your calorie targets makes ordering easier and reduces impulsive decisions.
                </li>
                <li>
                  <strong className="text-foreground">Stay Hydrated:</strong> Drinking water before and during your meal can help you feel fuller and prevent overeating. Avoid sugary drinks or soda, which add unnecessary calories.
                </li>
                <li>
                  <strong className="text-foreground">Eat Mindfully:</strong> Take your time to savor each bite, and listen to your body's hunger signals. Eating slowly helps you recognize when you're full and prevents overeating.
                </li>
                <li>
                  <strong className="text-foreground">Customize Your Order:</strong> Don't hesitate to ask for lighter sauce portions, steamed vegetables instead of fried sides, or smaller servings. Many locations accommodate special requests that help reduce calories.
                </li>
                <li>
                  <strong className="text-foreground">Balance Your Meal:</strong> Pair protein-rich entrees with vegetable-based sides to increase fiber and nutrients while keeping calories low. This balance helps maintain energy levels and satisfaction.
                </li>
                <li>
                  <strong className="text-foreground">Track Your Intake:</strong> Using a nutrition app or journal to log your meals can keep you accountable and provide insight into your eating habits.
                </li>
                <li>
                  <strong className="text-foreground">Stay Consistent:</strong> Low-calorie eating is about making sustainable choices. Enjoy your favorite Panda Express dishes in moderation while focusing on overall healthy eating patterns.
                </li>
              </ul>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mt-4">
                Following these tips will make it easier to enjoy tasty meals at Panda Express without compromising your health or weight goals.
              </p>
            </motion.div>

            {/* Conclusion */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary/5 via-accent/5 to-primary/5 rounded-2xl border border-primary/20 shadow-soft p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Conclusion
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                Choosing low-calorie options at Panda Express doesn't mean you have to sacrifice flavor or satisfaction. With smart choices like Broccoli Beef, Mushroom Chicken, and nutrient-packed sides like Super Greens, you can enjoy delicious meals that support your health and weight management goals. By building balanced meals, controlling portions, and avoiding high-calorie items, you can make every visit to Panda Express a step toward better nutrition.
              </p>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                Use the tips shared here to make informed, mindful orders and enjoy your favorite dishes guilt-free. Staying consistent with these strategies will help you maintain a healthier lifestyle without missing out on the foods you love.
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default LowCaloriesOptions;
