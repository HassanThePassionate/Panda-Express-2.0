<<<<<<< HEAD:src/components/site-pages/Privacy.tsx
import Link from "next/link";
=======
import { motion } from "framer-motion";
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817:src/pages/Privacy.tsx
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  Shield,
  Info,
  Cookie,
  ExternalLink,
  Megaphone,
  Scale,
  Mail,
  Calendar,
} from "lucide-react";
<<<<<<< HEAD:src/components/site-pages/Privacy.tsx

const LAST_UPDATED = "April 29, 2026";
=======
import { useSEO } from "@/hooks/useSEO";
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817:src/pages/Privacy.tsx

const Privacy = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {useSEO({
        title: "Privacy Policy | Panda Express Nutrition Calculator",
        description:
          "Read our privacy policy to understand how we collect, use, and protect your information while using our nutrition calculator.",
        keywords: "privacy policy, data protection, user privacy",
      })}
      <Navbar />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground py-14 md:py-16">
          <div className="container max-w-3xl mx-auto text-center px-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/15 backdrop-blur-sm text-sm font-medium mb-6 calculator-font">
              <Shield className="h-4 w-4 shrink-0" aria-hidden />
              Privacy Information
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 calculator-font">
              Privacy Policy
            </h1>
            <p className="text-lg text-primary-foreground/90 calculator-font leading-relaxed">
              How{" "}
              <a
                href="https://pandaexpressnutritioncalcu.com"
                className="font-semibold underline-offset-2 hover:underline"
              >
                PandaExpressNutritionCalcu.com
              </a>{" "}
              collects, uses, and protects information when you use our nutrition
              calculator, guides, and contact form.
            </p>
          </div>
        </section>

        <div className="border-b border-border bg-muted/40">
          <div className="container max-w-3xl mx-auto px-4 py-4 md:py-5 flex flex-wrap items-center justify-center gap-2 text-center">
            <Calendar className="h-5 w-5 text-primary shrink-0" aria-hidden />
            <p className="text-sm md:text-base font-semibold text-foreground calculator-font">
              Last updated:{" "}
              <time dateTime="2026-04-29">{LAST_UPDATED}</time>
            </p>
          </div>
        </div>

        <section className="container max-w-3xl mx-auto py-12 md:py-16 px-4 space-y-10 md:space-y-12">
          {/* 1) Information We Collect */}
          <article
            className="rounded-2xl border border-border/60 bg-card p-6 md:p-8 shadow-soft"
            aria-labelledby="collect-heading"
          >
            <div className="flex items-center gap-3 mb-5">
              <Info className="h-6 w-6 text-primary shrink-0" aria-hidden />
              <h2
                id="collect-heading"
                className="text-2xl md:text-3xl font-bold text-foreground calculator-font"
              >
                Information we collect
              </h2>
            </div>
            <div className="space-y-4 text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
              <p>
                <span className="font-semibold text-foreground">Cookies.</span>{" "}
                When you browse our site, small text files (cookies) may be
                stored on your device by us or by third-party services we use
                (for example, to remember preferences or measure traffic).
              </p>
<<<<<<< HEAD:src/components/site-pages/Privacy.tsx
              <p>
                <span className="font-semibold text-foreground">Analytics.</span>{" "}
                We use analytics tools to collect aggregated, non-identifying
                usage data—such as pages viewed, approximate region, device type,
                and how you move through the calculator—so we can fix bugs and
                improve performance.
=======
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
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817:src/pages/Privacy.tsx
              </p>
              <p>
                <span className="font-semibold text-foreground">Form data.</span>{" "}
                If you submit our{" "}
                <Link href="/contact" className="text-primary font-semibold hover:underline">
                  contact form
                </Link>
                , we receive whatever you choose to enter (typically your name,
                email address, subject, and message) so we can reply. Do not
                include passwords, full payment card numbers, or sensitive health
                records in the message field.
              </p>
            </div>
          </article>

          {/* 2) How We Use Information */}
          <article
            className="rounded-2xl border border-border/60 bg-card p-6 md:p-8 shadow-soft"
            aria-labelledby="use-heading"
          >
<<<<<<< HEAD:src/components/site-pages/Privacy.tsx
            <div className="flex items-center gap-3 mb-5">
              <Shield className="h-6 w-6 text-primary shrink-0" aria-hidden />
              <h2
                id="use-heading"
                className="text-2xl md:text-3xl font-bold text-foreground calculator-font"
              >
                How we use information
              </h2>
            </div>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground calculator-font text-base md:text-lg leading-relaxed marker:text-primary">
              <li>Improve and maintain the nutrition calculator and blog content.</li>
              <li>Understand which features are used most so we can prioritize updates.</li>
              <li>Respond to inquiries and support requests you send through the contact form.</li>
              <li>Keep the site reliable, secure, and compatible with common browsers and devices.</li>
            </ul>
            <p className="mt-4 text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
              We do not sell your personal information. We use data only for the
              purposes described in this policy or as required by law.
            </p>
          </article>

          {/* 3) Third-Party Services */}
          <article
            className="rounded-2xl border border-border/60 bg-card p-6 md:p-8 shadow-soft"
            aria-labelledby="third-party-heading"
          >
            <div className="flex items-center gap-3 mb-5">
              <ExternalLink className="h-6 w-6 text-primary shrink-0" aria-hidden />
              <h2
                id="third-party-heading"
                className="text-2xl md:text-3xl font-bold text-foreground calculator-font"
              >
                Third-party services
              </h2>
            </div>
            <div className="space-y-4 text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
              <p>
                <span className="font-semibold text-foreground">Google Analytics.</span>{" "}
                We use Google Analytics to collect aggregated statistics about
                how visitors use PandaExpressNutritionCalcu.com. Google may
                process certain technical data on our behalf in line with{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-semibold hover:underline"
                >
                  Google&apos;s Privacy Policy
                </a>
                .
              </p>
              <p>
                <span className="font-semibold text-foreground">Google AdSense.</span>{" "}
                We use Google AdSense to show ads on some pages. Google may use
                cookies and similar technologies to personalize or measure ads.
                You can learn more in{" "}
                <a
                  href="https://policies.google.com/technologies/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-semibold hover:underline"
                >
                  Google&apos;s Advertising Policies
                </a>
                .
=======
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
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817:src/pages/Privacy.tsx
              </p>
            </div>
          </article>

          {/* 4) Cookies Policy */}
          <article
            className="rounded-2xl border border-border/60 bg-card p-6 md:p-8 shadow-soft"
            aria-labelledby="cookies-heading"
          >
            <div className="flex items-center gap-3 mb-5">
              <Cookie className="h-6 w-6 text-primary shrink-0" aria-hidden />
              <h2
                id="cookies-heading"
                className="text-2xl md:text-3xl font-bold text-foreground calculator-font"
              >
                Cookies policy
              </h2>
            </div>
            <div className="space-y-4 text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
              <p>
                We use cookies and similar storage for a few clear reasons: to
                keep the site functioning (for example, load balancing or
                security-related signals), to remember simple preferences where
                applicable, to measure traffic and errors through analytics, and
                to support advertising where AdSense is enabled.
              </p>
              <p>
                You can control or delete cookies through your browser settings.
                Blocking some cookies may limit certain features (for example,
                repeated consent prompts or less relevant ads).
              </p>
            </div>
          </article>

          {/* 5) Google AdSense Disclosure (required wording) */}
          <article
            className="rounded-2xl border-2 border-primary/30 bg-primary/5 p-6 md:p-8"
            aria-labelledby="adsense-heading"
          >
            <div className="flex items-center gap-3 mb-4">
              <Megaphone className="h-6 w-6 text-primary shrink-0" aria-hidden />
              <h2
                id="adsense-heading"
                className="text-2xl md:text-3xl font-bold text-foreground calculator-font"
              >
                Google AdSense disclosure
              </h2>
            </div>
            <p className="text-foreground calculator-font text-base md:text-lg leading-relaxed font-medium">
              We use Google AdSense to display advertisements. Google may use
              cookies to serve ads based on your prior visits.
            </p>
            <p className="mt-4 text-muted-foreground calculator-font text-base md:text-lg leading-relaxed">
              For more information on how Google uses data when you use our
              partners&apos; sites or apps, see{" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-semibold hover:underline"
              >
                How Google uses information from sites or apps that use our
                services
              </a>
              . You can opt out of personalized advertising from Google through{" "}
              <a
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-semibold hover:underline"
              >
                Ads Settings
              </a>
              .
            </p>
          </article>

          {/* 6) Your Rights */}
          <article
            className="rounded-2xl border border-border/60 bg-card p-6 md:p-8 shadow-soft"
            aria-labelledby="rights-heading"
          >
            <div className="flex items-center gap-3 mb-5">
              <Scale className="h-6 w-6 text-primary shrink-0" aria-hidden />
              <h2
                id="rights-heading"
                className="text-2xl md:text-3xl font-bold text-foreground calculator-font"
              >
                Your rights
              </h2>
            </div>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground calculator-font text-base md:text-lg leading-relaxed marker:text-primary">
              <li>
                <span className="font-semibold text-foreground">Opt out.</span>{" "}
                You can use browser controls, industry opt-out tools, and
                Google&apos;s Ads Settings to limit certain cookies and
                personalized ads.
              </li>
              <li>
                <span className="font-semibold text-foreground">Data deletion.</span>{" "}
                If you have contacted us through the form and want us to delete
                the associated message content from our inbox or service
                provider logs where feasible, email us from the same address you
                used or use the contact form and clearly request deletion.
              </li>
            </ul>
            <p className="mt-4 text-muted-foreground calculator-font text-sm md:text-base leading-relaxed">
              Depending on where you live, additional privacy rights may apply.
              We will respond to verifiable requests in line with applicable law.
            </p>
          </article>

          {/* 7) Contact */}
          <article
            className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 p-6 md:p-8"
            aria-labelledby="contact-heading"
          >
            <div className="flex items-center gap-3 mb-4">
              <Mail className="h-6 w-6 text-primary shrink-0" aria-hidden />
              <h2
                id="contact-heading"
                className="text-2xl md:text-3xl font-bold text-foreground calculator-font"
              >
                Contact
              </h2>
            </div>
            <p className="text-muted-foreground calculator-font text-base md:text-lg leading-relaxed mb-4">
              Questions about this Privacy Policy or how we handle data? Reach
              us through the secure contact form—we are happy to clarify.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-base font-semibold text-primary-foreground calculator-font hover:bg-primary/90 transition-colors"
            >
              Open contact form
            </Link>
          </article>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Privacy;
