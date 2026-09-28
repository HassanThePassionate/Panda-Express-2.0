import Image from "next/image";
import { MessageCircle, Star } from "lucide-react";

const testimonials = [
  {
    name: "Eymen",
    avatar: "/reviews/eymen.png",
    quote:
      "What I like most is how quickly I can check the calories and nutrition for a meal without creating an account.",
  },
  {
    name: "Ferdi",
    avatar: "/reviews/ferdi.png",
    quote:
      "Being able to combine multiple items and see the nutrition totals for the whole meal makes planning an order much easier.",
  },
];

export function UserTestimonials() {
  return (
    <section className="w-full" aria-labelledby="user-testimonials-heading">
      <div className="text-center mb-8 md:mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 calculator-font">
          <MessageCircle className="h-4 w-4" aria-hidden />
          What Users Are Saying
        </div>
        <h2
          id="user-testimonials-heading"
          className="text-3xl md:text-4xl font-bold text-foreground calculator-font"
        >
          Real Feedback From Our Community
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-5 md:gap-6 max-w-4xl mx-auto">
        {testimonials.map((t) => (
          <article
            key={t.name}
            className="bg-card rounded-2xl border border-border/60 shadow-soft p-5 md:p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-1 mb-3" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <blockquote className="text-sm md:text-base text-muted-foreground calculator-font leading-relaxed mb-4">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
            </div>
            <footer className="pt-4 border-t border-border/40 flex items-center gap-3">
              <Image
                src={t.avatar}
                alt={`${t.name} profile photo`}
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover border border-border/60 shrink-0"
              />
              <p className="text-sm font-semibold text-foreground calculator-font truncate">
                {t.name}
              </p>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
