/** Server-rendered intro + features + CTA above the interactive calculator. */
export function HomeAboveCalculator() {
  return (
    <>
      <section className="py-8 md:py-12 mt-4 md:mt-8 bg-background">
        <div className="container px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 sm:mb-6 text-center calculator-font">
              What Is the Panda Express Calorie & Nutrition Calculator?
            </h2>
            <div className="mb-6 cursor-pointer">
              <img
                src="/panda-express-nutrition-calculator.webp"
                alt="Panda Express calorie and nutrition calculator with menu calories, macros, and meal totals"
                className="w-full max-w-4xl mx-auto rounded-2xl shadow-lg border border-primary-foreground/20 object-cover transition-all duration-300 hover:shadow-2xl hover:border-primary-foreground/40"
                loading="lazy"
                width={1200}
                height={800}
              />
            </div>
            <div className="prose prose-lg max-w-none text-muted-foreground calculator-font space-y-4 text-base md:text-lg leading-relaxed">
              <p>
                The Panda Express Calorie & Nutrition Calculator helps you
                check the calories, protein, carbohydrates, fat, sugar, and
                sodium in your meal before you order.
              </p>
              <p>
                Choose your Panda Express entrées, sides, drinks, sauces, and
                extras to see the combined nutrition totals for your complete
                meal in one place.
              </p>
              <p>
                You can use the calculator to compare individual menu items or
                build a Bowl, Plate, Bigger Plate, Cub Meal, or custom order.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
