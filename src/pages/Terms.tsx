import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  FileText,
  Shield,
  AlertCircle,
  ExternalLink,
  Scale,
} from "lucide-react";
import { useEffect } from "react";

const Terms = () => {
  useEffect(() => {
    document.title = "Terms and Conditions | Panda Express Nutrition Calculator";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Review the terms and conditions that govern the use of the Panda Express Nutrition Calculator and related services."
      );
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute(
        "content",
        "Terms and Conditions | Panda Express Nutrition Calculator"
      );
    }
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute(
        "content",
        "Review the terms and conditions that govern the use of the Panda Express Nutrition Calculator and related services."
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
                <FileText className="h-4 w-4" />
                Legal Information
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 calculator-font">
                Terms and Conditions
              </h1>
              <p className="text-lg text-primary-foreground/90 calculator-font leading-relaxed">
                When you use{" "}
                <a
                  href="https://pandaexpressnutritioncalcu.com"
                  target="_blank"
                  className="text-white hover:underline font-semibold"
                >
                  PandaExpressNutritionCalcu.com.
                </a>
                , you agree to these Terms and Conditions. If you do not agree,
                please do not use the website.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="container py-12 md:py-16">
          {/* Use of Website */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Use of Website
                </h2>
              </div>
              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                  This website is for informational use only. The nutrition data
                  is an estimate and is not medical advice.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Intellectual Property */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <FileText className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Intellectual Property
                </h2>
              </div>
              <div className="prose prose-lg max-w-none space-y-4">
                <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                  All text, design, and graphics on this website belong to
                  PandaExpressCalories.us and are protected by copyright laws.
                </p>
                <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                  You can use this website for your own personal, non-commercial
                  purposes only.
                </p>
              </div>
            </div>
          </motion.div>

          {/* User Responsibilities */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <AlertCircle className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  User Responsibilities
                </h2>
              </div>
              <p className="text-muted-foreground mb-4 calculator-font leading-relaxed">
                You agree not to do the following:
              </p>
              <ul className="space-y-3 list-disc list-inside text-muted-foreground calculator-font">
                <li>Use the site for illegal purposes.</li>
                <li>Attempt to harm or disrupt the website.</li>
                <li>Copy or distribute content without permission.</li>
              </ul>
            </div>
          </motion.div>

          {/* Disclaimer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-6 md:p-8">
              <div className="flex items-start gap-4">
                <AlertCircle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4">
                    Disclaimer
                  </h2>
                  <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                    We try to provide accurate nutrition information, but we
                    cannot guarantee it is always complete or correct. If you
                    have allergies or health concerns, please check with
                    official Panda Express sources.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* External Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <ExternalLink className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  External Links
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                Sometimes we link to other websites. We are not responsible for
                what they post or their policies.
              </p>
            </div>
          </motion.div>

          {/* Limitation of Liability */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <Scale className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Limitation of Liability
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                We are not responsible for any losses or damages that may result
                from using this website.
              </p>
            </div>
          </motion.div>

          {/* Changes to Terms */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4">
                Changes to Terms
              </h2>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                We may change these Terms at any time. If you keep using the
                website, it means you accept the new terms.
              </p>
            </div>
          </motion.div>

          {/* Governing Law */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4">
                Governing Law
              </h2>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                These Terms follow the local laws that apply. If you have any
                questions regarding these Terms, please contact us through our
                website.
              </p>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 rounded-2xl border border-primary/20 p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4">
                Contact Information
              </h2>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                If you have any questions about these Terms and Conditions,
                please feel free to contact us through our Website.
              </p>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Terms;
