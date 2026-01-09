import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { DollarSign, Utensils, Flame, Users, Gift, Award } from "lucide-react";
import { useEffect } from "react";

const MenuPrices = () => {
  useEffect(() => {
    document.title = "Panda Express Menu with Nutrition Facts & Calories";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Explore the full Panda Express menu with calories, nutrition facts, and detailed meal information to help you make smarter food choices."
      );
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute(
        "content",
        "Panda Express Menu with Nutrition Facts & Calories"
      );
    }
    const ogDescription = document.querySelector(
      'meta[property="og:description"]'
    );
    if (ogDescription) {
      ogDescription.setAttribute(
        "content",
        "Explore the full Panda Express menu with calories, nutrition facts, and detailed meal information to help you make smarter food choices."
      );
    }
    // Set robots meta tag
    let metaRobots = document.querySelector('meta[name="robots"]') as HTMLMetaElement;
    if (!metaRobots) {
      metaRobots = document.createElement("meta");
      metaRobots.name = "robots";
      document.head.appendChild(metaRobots);
    }
    metaRobots.content = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Hero Header */}
        <section className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground py-16">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/15 backdrop-blur-sm text-sm font-medium mb-6 calculator-font">
                <Utensils className="h-4 w-4" />
                Complete Menu Guide 2025
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 calculator-font">
                Panda Express Nutrition Menu Breakdown
              </h1>
              <p className="text-lg text-primary-foreground/90 calculator-font leading-relaxed">
                Take a look at the Panda Express menu for prices, calories, and
                nutrition info. From popular dishes to lighter options, you’ll
                have what you need to choose your meal.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="container py-12 md:py-16">
          {/* Nutrition by Menu Category */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-6">
                Panda Express Nutrition by Menu Category
              </h2>

              <div className="prose prose-lg max-w-none mb-8">
                <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                  Panda Express offers different menu categories to match
                  different eating needs. Each category includes items with
                  their own calorie count, protein, fat, and sodium levels. By
                  checking nutrition by menu category, it becomes easier to
                  compare meals and pick options that fit your daily goals,
                  whether you want something light or more filling.
                </p>
                <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                  Looking at nutrition by category also helps you make smarter
                  choices. Some menu categories focus more on protein, while
                  others are higher in carbs or sauces. Understanding these
                  differences lets you enjoy Panda Express while staying aware
                  of what you're eating, without feeling confused or
                  overwhelmed.
                </p>
              </div>

              <div className="space-y-6">
                {/* Beef Nutrition Info */}
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-2">
                    Beef Nutrition Info
                  </h3>
                  <p className="text-muted-foreground calculator-font">
                    Beef items at <a href="/">Panda Express</a> are rich in
                    protein and have a bold flavor. These dishes usually contain
                    more calories and fat because of the sauces and cooking
                    methods. They are a good option if you want a filling and
                    satisfying meal.
                  </p>
                </div>

                {/* Chicken Nutrition Info */}
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-2">
                    Chicken Nutrition Info
                  </h3>
                  <p className="text-muted-foreground calculator-font">
                    Chicken menu items are among the most popular choices. They
                    offer a good balance of protein and calories, but nutrition
                    can vary depending on the sauce and portion size. Grilled or
                    lightly sauced options are generally lighter.
                  </p>
                </div>

                {/* Seafood Nutrition Info */}
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-2">
                    Seafood Nutrition Info
                  </h3>
                  <p className="text-muted-foreground calculator-font">
                    Seafood dishes are usually lower in calories and provide
                    lean protein. Some items may still be higher in sodium due
                    to seasoning and sauces. These options are often chosen by
                    people looking for a lighter meal.
                  </p>
                </div>

                {/* Specialty Items Nutrition Info */}
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-2">
                    Specialty Items Nutrition Info
                  </h3>
                  <p className="text-muted-foreground calculator-font">
                    Specialty items are unique dishes with rich flavors and
                    higher calorie content. They often include special sauces or
                    ingredient combinations. These meals are best enjoyed in
                    moderation.
                  </p>
                </div>

                {/* Appetizers Nutrition Info */}
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-2">
                    Appetizers Nutrition Info
                  </h3>
                  <p className="text-muted-foreground calculator-font">
                    Appetizers are smaller in size but can be high in calories
                    and sodium. They are meant to complement the main meal
                    rather than replace it. Portion control is important when
                    choosing appetizers.
                  </p>
                </div>

                {/* Sides Nutrition Info */}
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-2">
                    Sides Nutrition Info
                  </h3>
                  <p className="text-muted-foreground calculator-font">
                    Sides like rice and noodles mainly provide carbohydrates.
                    They add energy but can quickly increase total calorie
                    intake. Choosing smaller portions helps keep the meal
                    balanced.
                  </p>
                </div>

                {/* Vegetables Nutrition Info */}
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-2">
                    Vegetables Nutrition Info
                  </h3>
                  <p className="text-muted-foreground calculator-font">
                    Vegetable-based items are lower in calories and provide
                    fiber and nutrients. These options help balance heavier
                    dishes and support a healthier meal. They are a smart choice
                    for daily eating.
                  </p>
                </div>

                {/* Soup Nutrition Info */}
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-2">
                    Soup Nutrition Info
                  </h3>
                  <p className="text-muted-foreground calculator-font">
                    Soups are usually light and warm, making them a good
                    starter. They tend to be lower in calories but may contain
                    higher sodium. Pairing soup with vegetables can improve
                    overall balance.
                  </p>
                </div>

                {/* Beverages Nutrition Info */}
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-2">
                    Beverages Nutrition Info
                  </h3>
                  <p className="text-muted-foreground calculator-font">
                    Beverages can add extra sugar and calories without making
                    you feel full. Water or low-calorie drinks are better
                    choices for daily meals. Sweet drinks are best kept
                    occasional.
                  </p>
                </div>

                {/* Cub Meals Nutrition Info */}
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-2">
                    Cub Meals Nutrition Info
                  </h3>
                  <p className="text-muted-foreground calculator-font">
                    Cub Meals are designed for kids with smaller portions. They
                    provide a mix of protein, sides, and a drink. Parents should
                    still check nutrition to manage sugar and sodium intake.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Main Entrees */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <Flame className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Panda Express Menu With Prices (Creations Unleashed)
                </h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-muted/50 to-muted/30 border-b-2 border-border/60">
                      <th className="text-left py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Item
                      </th>
                      <th className="text-right py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Price
                      </th>
                      <th className="text-right py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Calories
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        item: "Grilled Teriyaki Chicken",
                        price: "$6.15",
                        calories: "300 kcal",
                      },
                      {
                        item: "Beijing Beef",
                        price: "$6.15",
                        calories: "470 kcal",
                      },
                      {
                        item: "Broccoli Beef",
                        price: "$6.15",
                        calories: "150 kcal",
                      },
                      {
                        item: "Kung Pao Chicken",
                        price: "$6.15",
                        calories: "290 kcal",
                      },
                      {
                        item: "Orange Chicken",
                        price: "$6.15",
                        calories: "490 kcal",
                      },
                      {
                        item: "Sweet Fire Chicken Breast",
                        price: "$6.14",
                        calories: "380 kcal",
                      },
                      {
                        item: "Mushroom Chicken",
                        price: "$6.15",
                        calories: "220 kcal",
                      },
                      {
                        item: "String Bean Chicken Breast",
                        price: "$6.15",
                        calories: "190 kcal",
                      },
                      {
                        item: "Black Pepper Angus Steak",
                        price: "$7.70",
                        calories: "180 kcal",
                      },
                      {
                        item: "Honey Walnut Shrimp",
                        price: "$7.70",
                        calories: "360 kcal",
                      },
                    ].map((row, index) => (
                      <tr
                        key={index}
                        className="border-b border-border/30 hover:bg-muted/30 transition-colors"
                      >
                        <td className="py-4 px-4 font-semibold text-foreground calculator-font">
                          {row.item}
                        </td>
                        <td className="py-4 px-4 text-right font-bold text-primary calculator-font">
                          {row.price}
                        </td>
                        <td className="py-4 px-4 text-right text-muted-foreground calculator-font">
                          {row.calories}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>

          {/* Kids Meal Menu */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-6">
                Kids Meal Menu
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-muted/50 to-muted/30 border-b-2 border-border/60">
                      <th className="text-left py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Item
                      </th>
                      <th className="text-right py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Price
                      </th>
                      <th className="text-right py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Calories
                      </th>
                      <th className="text-right py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Fat (g)
                      </th>
                      <th className="text-right py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Protein (g)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        item: "Beijing Beef",
                        price: "$5.50",
                        calories: "470",
                        fat: "24",
                        protein: "19",
                      },
                      {
                        item: "Broccoli Beef",
                        price: "$5.50",
                        calories: "150",
                        fat: "7",
                        protein: "9",
                      },
                      {
                        item: "Grilled Teriyaki Chicken",
                        price: "$5.50",
                        calories: "300",
                        fat: "13",
                        protein: "36",
                      },
                      {
                        item: "Orange Chicken",
                        price: "$5.50",
                        calories: "490",
                        fat: "23",
                        protein: "19",
                      },
                      {
                        item: "Steamed White Rice",
                        price: "$2.15",
                        calories: "210",
                        fat: "0",
                        protein: "4",
                      },
                    ].map((row, index) => (
                      <tr
                        key={index}
                        className="border-b border-border/30 hover:bg-muted/30 transition-colors"
                      >
                        <td className="py-4 px-4 font-semibold text-foreground calculator-font">
                          {row.item}
                        </td>
                        <td className="py-4 px-4 text-right font-bold text-primary calculator-font">
                          {row.price}
                        </td>
                        <td className="py-4 px-4 text-right text-muted-foreground calculator-font">
                          {row.calories}
                        </td>
                        <td className="py-4 px-4 text-right text-muted-foreground calculator-font">
                          {row.fat}
                        </td>
                        <td className="py-4 px-4 text-right text-muted-foreground calculator-font">
                          {row.protein}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>

          {/* Sides */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-6">
                Sides
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-muted/50 to-muted/30 border-b-2 border-border/60">
                      <th className="text-left py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Item
                      </th>
                      <th className="text-right py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Price
                      </th>
                      <th className="text-right py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Calories
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        item: "Super Greens",
                        price: "$3.15",
                        calories: "90 kcal",
                      },
                      {
                        item: "Steamed White Rice",
                        price: "$2.15",
                        calories: "210 kcal",
                      },
                      {
                        item: "Fried Rice",
                        price: "$3.15",
                        calories: "210 kcal",
                      },
                      {
                        item: "Chow Mein",
                        price: "$3.15",
                        calories: "180 kcal",
                      },
                      {
                        item: "Cream Cheese Rangoon",
                        price: "$1.70",
                        calories: "190 kcal",
                      },
                      {
                        item: "Egg Roll",
                        price: "$1.70",
                        calories: "200 kcal",
                      },
                      {
                        item: "Brown Rice",
                        price: "$2.15",
                        calories: "210 kcal",
                      },
                    ].map((row, index) => (
                      <tr
                        key={index}
                        className="border-b border-border/30 hover:bg-muted/30 transition-colors"
                      >
                        <td className="py-4 px-4 font-semibold text-foreground calculator-font">
                          {row.item}
                        </td>
                        <td className="py-4 px-4 text-right font-bold text-primary calculator-font">
                          {row.price}
                        </td>
                        <td className="py-4 px-4 text-right text-muted-foreground calculator-font">
                          {row.calories}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>

          {/* Appetizers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-6">
                Appetizers
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-muted/50 to-muted/30 border-b-2 border-border/60">
                      <th className="text-left py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Item
                      </th>
                      <th className="text-right py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Price
                      </th>
                      <th className="text-right py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Calories
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        item: "Veggie Spring Roll",
                        price: "$1.70",
                        calories: "120 kcal",
                      },
                      {
                        item: "Chicken Egg Roll",
                        price: "$1.90",
                        calories: "200 kcal",
                      },
                      {
                        item: "Cream Cheese Rangoon",
                        price: "$1.70",
                        calories: "190 kcal",
                      },
                      {
                        item: "Chicken Potstickers",
                        price: "$3.00",
                        calories: "220 kcal",
                      },
                      {
                        item: "Hot and Sour Soup",
                        price: "$2.50",
                        calories: "80 kcal",
                      },
                    ].map((row, index) => (
                      <tr
                        key={index}
                        className="border-b border-border/30 hover:bg-muted/30 transition-colors"
                      >
                        <td className="py-4 px-4 font-semibold text-foreground calculator-font">
                          {row.item}
                        </td>
                        <td className="py-4 px-4 text-right font-bold text-primary calculator-font">
                          {row.price}
                        </td>
                        <td className="py-4 px-4 text-right text-muted-foreground calculator-font">
                          {row.calories}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>

          {/* Bowl Menu */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-6">
                Bowl Menu
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-muted/50 to-muted/30 border-b-2 border-border/60">
                      <th className="text-left py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Item
                      </th>
                      <th className="text-right py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Price
                      </th>
                      <th className="text-right py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Calories
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        item: "Super Greens",
                        price: "$12.40",
                        calories: "130 Cal",
                      },
                      {
                        item: "Chow Mein",
                        price: "$12.40",
                        calories: "600 Cal",
                      },
                      {
                        item: "Fried Rice",
                        price: "$12.40",
                        calories: "620 Cal",
                      },
                      {
                        item: "White Steamed Rice",
                        price: "$12.40",
                        calories: "520 Cal",
                      },
                    ].map((row, index) => (
                      <tr
                        key={index}
                        className="border-b border-border/30 hover:bg-muted/30 transition-colors"
                      >
                        <td className="py-4 px-4 font-semibold text-foreground calculator-font">
                          {row.item}
                        </td>
                        <td className="py-4 px-4 text-right font-bold text-primary calculator-font">
                          {row.price}
                        </td>
                        <td className="py-4 px-4 text-right text-muted-foreground calculator-font">
                          {row.calories}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>

          {/* Balanced Protein Plates */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <Award className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Balanced Protein Plates
                </h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-muted/50 to-muted/30 border-b-2 border-border/60">
                      <th className="text-left py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Plate
                      </th>
                      <th className="text-left py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Components
                      </th>
                      <th className="text-right py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Price
                      </th>
                      <th className="text-right py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Calories
                      </th>
                      <th className="text-right py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Protein
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        plate: "Power Packed Plate",
                        components:
                          "Black Pepper Sirloin Steak, Broccoli Beef, Super Greens",
                        price: "$12.50",
                        calories: "130 Cal",
                        protein: "43g",
                      },
                      {
                        plate: "Bold and Flavorful Plate",
                        components:
                          "Kung Pao Chicken, Black Pepper Sirloin Steak, Super Greens",
                        price: "$12.50",
                        calories: "130 Cal",
                        protein: "45g",
                      },
                      {
                        plate: "Harmonious Macros Plate",
                        components:
                          "Grilled Teriyaki Chicken, Broccoli Beef, Super Greens",
                        price: "$11.00",
                        calories: "405 Cal",
                        protein: "57g",
                      },
                      {
                        plate: "Double Protein Plate",
                        components:
                          "2x Grilled Teriyaki Chicken, Half White Rice, Half Super Greens",
                        price: "$11.00",
                        calories: "550 Cal",
                        protein: "76g",
                      },
                      {
                        plate: "Build Your Own Plate",
                        components: "1 Side & 2 Entrées",
                        price: "$11.00",
                        calories: "430–1640 Cal",
                        protein: "Varies",
                      },
                      {
                        plate: "Protein and Fiber Plate",
                        components:
                          "String Bean Chicken Breast, Kung Pao Chicken, Super Greens",
                        price: "$11.00",
                        calories: "130 Cal",
                        protein: "38g",
                      },
                    ].map((row, index) => (
                      <tr
                        key={index}
                        className="border-b border-border/30 hover:bg-muted/30 transition-colors"
                      >
                        <td className="py-4 px-4 font-semibold text-foreground calculator-font">
                          {row.plate}
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground calculator-font">
                          {row.components}
                        </td>
                        <td className="py-4 px-4 text-right font-bold text-primary calculator-font">
                          {row.price}
                        </td>
                        <td className="py-4 px-4 text-right text-muted-foreground calculator-font">
                          {row.calories}
                        </td>
                        <td className="py-4 px-4 text-right text-muted-foreground calculator-font">
                          {row.protein}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>

          {/* Core Pricing */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 rounded-2xl border border-primary/20 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <DollarSign className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Core Panda Express Menu Pricing (2025)
                </h2>
              </div>

              <p className="text-muted-foreground mb-6 calculator-font leading-relaxed">
                Panda Express offers flexible pricing that lets you build your
                own meal based on size and appetite. Whether you want a quick
                single bowl or a full family feast, there's an option for
                everyone.
              </p>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-primary/20 to-primary/10 border-b-2 border-primary/30">
                      <th className="text-left py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Meal Option
                      </th>
                      <th className="text-left py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Includes
                      </th>
                      <th className="text-right py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Average Price (2025)
                      </th>
                      <th className="text-left py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Best For
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        option: "Bowl",
                        includes: "1 Side + 1 Entrée",
                        price: "$7.50 – $8.50",
                        bestFor: "Light eaters",
                      },
                      {
                        option: "Plate",
                        includes: "1 Side + 2 Entrées",
                        price: "$9.50 – $10.50",
                        bestFor: "Most popular",
                      },
                      {
                        option: "Bigger Plate",
                        includes: "1 Side + 3 Entrées",
                        price: "$11.50 – $12.50",
                        bestFor: "More variety",
                      },
                      {
                        option: "Family Feast",
                        includes: "2 Large Sides + 3 Large Entrées",
                        price: "$35 – $40",
                        bestFor: "Feeds 4–5 people",
                      },
                      {
                        option: "Catering Trays",
                        includes: "10–14 servings",
                        price: "$15 – $50 each",
                        bestFor: "Great for parties",
                      },
                    ].map((row, index) => (
                      <tr
                        key={index}
                        className="border-b border-border/30 hover:bg-primary/5 transition-colors"
                      >
                        <td className="py-4 px-4 font-bold text-foreground calculator-font">
                          {row.option}
                        </td>
                        <td className="py-4 px-4 text-muted-foreground calculator-font">
                          {row.includes}
                        </td>
                        <td className="py-4 px-4 text-right font-bold text-primary calculator-font">
                          {row.price}
                        </td>
                        <td className="py-4 px-4 text-muted-foreground calculator-font">
                          {row.bestFor}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 p-4 bg-background/60 rounded-xl border border-border/40">
                <p className="text-sm text-muted-foreground calculator-font">
                  <strong className="text-foreground">Notes:</strong> Premium
                  entrées (like Honey Walnut Shrimp or Angus Steak) cost about
                  $1.25–$1.75 extra per portion. Prices may vary slightly by
                  location or delivery platform. "À La Carte" pricing is also
                  available for individual sides and entrées.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Most Popular Dishes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-6">
                Most Popular Panda Express Dishes
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-4">
                    Top Entrées:
                  </h3>
                  <ul className="space-y-2 list-disc list-inside text-muted-foreground calculator-font">
                    <li>
                      <strong className="text-foreground">
                        Orange Chicken:
                      </strong>{" "}
                      The signature Panda dish — crispy, sweet, and tangy.
                    </li>
                    <li>
                      <strong className="text-foreground">Beijing Beef:</strong>{" "}
                      Crispy beef with bell peppers and onions in a bold sauce.
                    </li>
                    <li>
                      <strong className="text-foreground">
                        Broccoli Beef:
                      </strong>{" "}
                      Light and savory, with tender beef and fresh broccoli.
                    </li>
                    <li>
                      <strong className="text-foreground">
                        Kung Pao Chicken:
                      </strong>{" "}
                      Spicy chicken with peanuts, zucchini, and chili peppers.
                    </li>
                    <li>
                      <strong className="text-foreground">
                        Honey Walnut Shrimp (Premium):
                      </strong>{" "}
                      Crispy shrimp glazed in honey sauce and topped with
                      walnuts.
                    </li>
                    <li>
                      <strong className="text-foreground">
                        Grilled Teriyaki Chicken:
                      </strong>{" "}
                      Smoky, high-protein option with teriyaki glaze.
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-4">
                    Favorite Sides:
                  </h3>
                  <p className="text-muted-foreground calculator-font">
                    Chow Mein, Fried Rice, Super Greens, Cream Cheese Rangoons,
                    and Chicken Egg Rolls.
                  </p>
                </div>

                <div className="p-4 bg-accent/10 rounded-xl border border-accent/20">
                  <p className="text-sm text-foreground calculator-font">
                    💡 <strong>Tip:</strong> Pair one premium entrée with two
                    Wok Smart items for a balanced, flavorful meal.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Deals & Rewards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <Gift className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Panda Express Deals & Rewards (2025)
                </h2>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-4">
                    Common Offers:
                  </h3>
                  <ul className="space-y-2 list-disc list-inside text-muted-foreground calculator-font">
                    <li>Free appetizer for new Panda Rewards members</li>
                    <li>BOGO entrée specials through the app</li>
                    <li>Delivery discounts ($5–$10 off $25+)</li>
                    <li>Holiday Family Feast bundles</li>
                    <li>Occasional student and teacher promos</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-foreground calculator-font mb-4">
                    Panda Rewards Highlights:
                  </h3>
                  <ul className="space-y-2 list-disc list-inside text-muted-foreground calculator-font">
                    <li>Earn 10 points per $1 spent</li>
                    <li>Redeem rewards starting at 200 points</li>
                    <li>Monthly "Good Fortune" surprise offers</li>
                    <li>Free dessert or side on your birthday</li>
                    <li>Track and redeem rewards easily in the app</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Wok Smart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 rounded-2xl border border-emerald-500/20 p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-6">
                Wok Smart & Healthy Choices
              </h2>

              <p className="text-muted-foreground mb-6 calculator-font leading-relaxed">
                The Wok Smart menu helps you enjoy lighter meals — each item has
                300 calories or less and 8g+ protein per serving.
              </p>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-emerald-500/20 to-emerald-500/10 border-b-2 border-emerald-500/30">
                      <th className="text-left py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Entrée
                      </th>
                      <th className="text-right py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Calories
                      </th>
                      <th className="text-right py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Protein
                      </th>
                      <th className="text-left py-4 px-4 text-sm font-bold text-foreground calculator-font uppercase tracking-wide">
                        Notes
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        entree: "Broccoli Beef",
                        calories: "150",
                        protein: "9g",
                        notes: "Lean beef with veggies",
                      },
                      {
                        entree: "Mushroom Chicken",
                        calories: "220",
                        protein: "13g",
                        notes: "Chicken, mushrooms, zucchini",
                      },
                      {
                        entree: "String Bean Chicken Breast",
                        calories: "190",
                        protein: "12g",
                        notes: "Garlic sauce, green beans",
                      },
                      {
                        entree: "Kung Pao Chicken",
                        calories: "290",
                        protein: "16g",
                        notes: "Spicy with peanuts & veggies",
                      },
                    ].map((row, index) => (
                      <tr
                        key={index}
                        className="border-b border-border/30 hover:bg-emerald-500/5 transition-colors"
                      >
                        <td className="py-4 px-4 font-semibold text-foreground calculator-font">
                          {row.entree}
                        </td>
                        <td className="py-4 px-4 text-right text-muted-foreground calculator-font">
                          {row.calories}
                        </td>
                        <td className="py-4 px-4 text-right text-muted-foreground calculator-font">
                          {row.protein}
                        </td>
                        <td className="py-4 px-4 text-muted-foreground calculator-font">
                          {row.notes}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 p-4 bg-background/60 rounded-xl border border-border/40">
                <p className="text-sm text-foreground calculator-font">
                  💡 <strong>Tip:</strong> Combine a Wok Smart entrée with Super
                  Greens for a healthy, balanced meal.
                </p>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default MenuPrices;
