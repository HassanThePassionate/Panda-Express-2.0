import Link from "next/link";

/** Server-rendered intro + features + CTA above the interactive calculator. */
export function HomeAboveCalculator() {
  return (
    <>
      <section className="py-12 mt-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center calculator-font">
              What Is the Panda Express Nutrition Calculator?
            </h2>
            <div className="mb-6 cursor-pointer">
              <img
                src="/panda-express-nutrition-calculator.webp"
                alt="Panda Express nutrition calculator — menu items with calories and nutrition breakdown"
                className="w-full max-w-4xl mx-auto rounded-2xl shadow-lg border border-primary-foreground/20 object-cover transition-all duration-300 hover:shadow-2xl hover:border-primary-foreground/40"
                loading="lazy"
                width={1200}
                height={800}
              />
            </div>
            <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed">
              <p>
                The{" "}
                <a
                  href="/#calculator"
                  className="text-primary hover:underline font-semibold"
                >
                  Panda Express Nutrition Calculator
                </a>{" "}
                is a simple online tool that helps you understand the nutritional
                value of your meal before you order. You can view calories,
                protein, carbs, fat, and other nutritional details for various
                Panda Express menu items in one place.
              </p>
              <p>
                By selecting your favorite entrees, sides, and extras, the
                calculator provides a clear nutrition breakdown, allowing you to
                make informed food choices. If you are tracking macros, looking beyond restaurant meals, or building full daily diets, you can also use our{" "}
                <Link
                  href="/protein-calculator"
                  className="text-primary hover:underline font-semibold"
                >
                  protein calculator
                </Link>{" "}
                to find exact protein and macros from any food or complete meal.
              </p>
              <p>
                This tool is designed to be fast, easy to use, and accurate,
                making it perfect for anyone who wants quick Panda Express
                nutrition information without confusion.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
