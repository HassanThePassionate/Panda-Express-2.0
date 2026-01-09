import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  User,
  Heart,
  Target,
  Shield,
  Smartphone,
  RefreshCw,
  Gift,
  Users,
  Mail,
  Utensils,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";

const About = () => {
  useEffect(() => {
    document.title = "About Panda Express Nutrition Calculator | Our Mission";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Learn more about the Panda Express Nutrition Calculator, our purpose, and how we help users make informed meal decisions easily."
      );
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute(
        "content",
        "About Panda Express Nutrition Calculator | Our Mission"
      );
    }
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute(
        "content",
        "Learn more about the Panda Express Nutrition Calculator, our purpose, and how we help users make informed meal decisions easily."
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
        {/* Hero */}
        <section className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground py-16">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/15 backdrop-blur-sm text-sm font-medium mb-6 calculator-font">
                <User className="h-4 w-4" />
                Our Story
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 calculator-font">
                About Us
              </h1>
              <p className="text-lg text-primary-foreground/90 calculator-font leading-relaxed">
                Hi! I'm the creator of{" "}
                <a
                  href="https://pandaexpressnutritioncalcu.com"
                  target="_blank"
                  className="text-white hover:underline font-semibold"
                >
                  PandaExpressNutritionCalcu.com
                </a>{" "}
                and a dad who enjoys Panda Express just like you. Yes, I love
                orange chicken too.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="container py-12 md:py-16">
          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                  Earlier, I built a Starbucks calorie calculator. While working
                  on that, I realized there wasn't clear, simple nutrition data
                  for Panda Express. That's why I created
                  PandaExpressCalories.us.
                </p>
                <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                  This website is a free nutrition calculator to help you see
                  calories, macros, and ingredients before you order. Whether
                  you're tracking calories, managing macros, or just curious
                  about your favorite Panda Express meal, this tool is for you.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Why This Website Exists */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <Target className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Why This Website Exists
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                Fast food is convenient and tasty, but nutrition details can be
                confusing or hard to compare. I wanted a tool that gives clear,
                accurate, and easy-to-understand information without ads,
                subscriptions, or complicated charts.
              </p>
              <div className="p-4 bg-primary/5 rounded-xl border border-primary/20">
                <p className="text-foreground calculator-font font-semibold">
                  The goal is simple: Help you make smarter food choices while
                  still enjoying the meals you love.
                </p>
              </div>
            </div>
          </motion.div>

          {/* What Makes This Tool Different */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <Heart className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  What Makes This Tool Different?
                </h2>
              </div>

              <div className="space-y-6">
                {/* Accurate & Reliable Data */}
                <div className="border-l-4 border-primary pl-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Shield className="h-5 w-5 text-primary" />
                    <h3 className="text-xl font-bold text-foreground calculator-font">
                      Accurate & Reliable Data
                    </h3>
                  </div>
                  <p className="text-muted-foreground calculator-font">
                    All nutrition data comes from official Panda Express sources
                    and trusted food databases. We make accuracy and
                    transparency a priority.
                  </p>
                </div>

                {/* Easy Visual Breakdown */}
                <div className="border-l-4 border-primary pl-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Utensils className="h-5 w-5 text-primary" />
                    <h3 className="text-xl font-bold text-foreground calculator-font">
                      Easy Visual Breakdown
                    </h3>
                  </div>
                  <p className="text-muted-foreground calculator-font">
                    Calories, protein, carbs, and fats are shown with simple
                    visuals, so you can see what's in your meal at a glance.
                  </p>
                </div>

                {/* Mobile Friendly */}
                <div className="border-l-4 border-primary pl-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Smartphone className="h-5 w-5 text-primary" />
                    <h3 className="text-xl font-bold text-foreground calculator-font">
                      Mobile Friendly
                    </h3>
                  </div>
                  <p className="text-muted-foreground calculator-font">
                    You can use it easily on your phone when ordering, meal
                    planning, or eating out.
                  </p>
                </div>

                {/* Regular Updates */}
                <div className="border-l-4 border-primary pl-4">
                  <div className="flex items-center gap-3 mb-2">
                    <RefreshCw className="h-5 w-5 text-primary" />
                    <h3 className="text-xl font-bold text-foreground calculator-font">
                      Regular Updates
                    </h3>
                  </div>
                  <p className="text-muted-foreground calculator-font">
                    Menu items and recipes can change. We do our best to keep
                    this calculator updated with the latest information.
                  </p>
                </div>

                {/* Free for Everyone */}
                <div className="border-l-4 border-primary pl-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Gift className="h-5 w-5 text-primary" />
                    <h3 className="text-xl font-bold text-foreground calculator-font">
                      Free for Everyone
                    </h3>
                  </div>
                  <p className="text-muted-foreground calculator-font">
                    There are no sign-ups, hidden costs, or pop-ups. You get
                    free access to helpful information.
                  </p>
                </div>

                {/* Community Driven */}
                <div className="border-l-4 border-primary pl-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Users className="h-5 w-5 text-primary" />
                    <h3 className="text-xl font-bold text-foreground calculator-font">
                      Community Driven
                    </h3>
                  </div>
                  <p className="text-muted-foreground calculator-font">
                    This platform grows with your feedback. If you have
                    suggestions, ideas, or notice something that could be
                    better, please reach out.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 rounded-2xl border border-primary/20 p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Mail className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Contact Us
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg mb-4">
                📩 Contact us:{" "}
                <a
                  href="/contact"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-semibold"
                >
                  https://pandaexpressnutritioncalcu.com/contact/
                </a>
              </p>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                Thanks for visiting! Here's to enjoying Panda Express with more
                confidence. 🍜
              </p>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
