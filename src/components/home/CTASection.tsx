import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { scrollToCalculator } from "@/utils/scrollToCalculator";

export const CTASection = () => {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container">
        <div className="bg-gradient-to-br from-primary to-primary/90 rounded-3xl p-8 md:p-12 text-center text-primary-foreground relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary-foreground rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-accent rounded-full blur-3xl" />
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Track Your Nutrition?
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Start calculating your Panda Express meal nutrition now. It's free, fast, and requires no sign-up.
            </p>
            <Button
              size="lg"
              onClick={scrollToCalculator}
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 rounded-xl h-14 px-10 text-base font-semibold shadow-lg"
            >
              Open Calculator
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};