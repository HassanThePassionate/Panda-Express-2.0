import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  Shield,
  Info,
  Cookie,
  ExternalLink,
  Lock,
  Users,
  FileText,
  Mail,
} from "lucide-react";
import { useEffect } from "react";

const Privacy = () => {
  useEffect(() => {
    document.title = "Privacy Policy | Panda Express Nutrition Calculator";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Read our privacy policy to understand how we collect, use, and protect your information while using our nutrition calculator."
      );
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute(
        "content",
        "Privacy Policy | Panda Express Nutrition Calculator"
      );
    }
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute(
        "content",
        "Read our privacy policy to understand how we collect, use, and protect your information while using our nutrition calculator."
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
                <Shield className="h-4 w-4" />
                Privacy Information
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 calculator-font">
                Privacy Policy
              </h1>
              <p className="text-lg text-primary-foreground/90 calculator-font leading-relaxed">
                We care about your privacy. This Privacy Policy explains how we
                collect, use, and protect your information when you visit{" "}
                <a
                  href="https://pandaexpressnutritioncalcu.com"
                  target="_blank"
                  className="text-white hover:underline font-semibold"
                >
                  PandaExpressNutritionCalcu.com.
                </a>
              </p>
            </motion.div>
          </div>
        </section>

        <section className="container py-12 md:py-16">
          {/* Information We Collect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <Info className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Information We Collect
                </h2>
              </div>

              {/* Non-Personal Information */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-foreground calculator-font mb-4">
                  Non-Personal Information
                </h3>
                <p className="text-muted-foreground mb-4 calculator-font leading-relaxed">
                  We may collect some basic technical information, such as:
                </p>
                <ul className="space-y-2 list-disc list-inside text-muted-foreground calculator-font mb-4">
                  <li>Browser type</li>
                  <li>Device type</li>
                  <li>IP address</li>
                  <li>Pages visited</li>
                  <li>Time spent on the website</li>
                </ul>
                <p className="text-muted-foreground calculator-font leading-relaxed">
                  We use this information to make our website work better and to
                  improve your experience.
                </p>
              </div>

              {/* Voluntary Information */}
              <div>
                <h3 className="text-xl font-bold text-foreground calculator-font mb-4">
                  Voluntary Information
                </h3>
                <p className="text-muted-foreground mb-4 calculator-font leading-relaxed">
                  If you reach out to us via the form or email, we may collect
                  your name and email address to respond.
                </p>
                <p className="text-muted-foreground calculator-font leading-relaxed">
                  We do not collect payment details, passwords, medical records,
                  or any sensitive personal data.
                </p>
              </div>
            </div>
          </motion.div>

          {/* How We Use Information */}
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
                  How We Use Information
                </h2>
              </div>
              <p className="text-muted-foreground mb-4 calculator-font leading-relaxed">
                We may use the information we collect to:
              </p>
              <ul className="space-y-3 list-disc list-inside text-muted-foreground calculator-font mb-4">
                <li>Improve website functionality</li>
                <li>Provide accurate nutrition tools.</li>
                <li>Respond to messages or support requests.</li>
                <li>Analyze traffic and usage trends.</li>
              </ul>
              <div className="p-4 bg-primary/5 rounded-xl border border-primary/20">
                <p className="text-sm text-foreground calculator-font">
                  <strong>
                    We never sell, rent, or share your personal information.
                  </strong>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Cookies */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <Cookie className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Cookies
                </h2>
              </div>
              <p className="text-muted-foreground mb-4 calculator-font leading-relaxed">
                We may use cookies for the following reasons:
              </p>
              <ul className="space-y-3 list-disc list-inside text-muted-foreground calculator-font mb-4">
                <li>Improve site performance</li>
                <li>Remember user preferences</li>
                <li>Understand how users interact with the site.</li>
              </ul>
              <p className="text-muted-foreground calculator-font leading-relaxed">
                If you prefer, you can turn off cookies in your browser
                settings.
              </p>
            </div>
          </motion.div>

          {/* Third-Party Services */}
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
                  Third-Party Services
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                We may use third-party tools such as analytics services to
                understand website usage. These services follow their own
                privacy policies.
              </p>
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
                Our website may include links to other sites, such as Panda
                Express's official website. We are not responsible for the
                content or privacy practices of those sites.
              </p>
            </div>
          </motion.div>

          {/* Data Protection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <Lock className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Data Protection
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                We do our best to protect your information, but please remember
                that no online system is completely secure.
              </p>
            </div>
          </motion.div>

          {/* Children's Privacy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <Users className="h-6 w-6 text-primary" />
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                  Children's Privacy
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                This website is not meant for children under 13, and we do not
                knowingly collect personal information from children.
              </p>
            </div>
          </motion.div>

          {/* Updates to This Policy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-4">
                Updates to This Policy
              </h2>
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                We may update this Privacy Policy from time to time. If we make
                changes, we will post them on this page.
              </p>
            </div>
          </motion.div>

          {/* Contact Us */}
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
              <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
                If you have any questions about this Privacy Policy, please
                contact us through our website.
              </p>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Privacy;
