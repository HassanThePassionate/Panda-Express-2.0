import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Heart, Facebook, Instagram, Linkedin } from "lucide-react";

import { PageFaqSection } from "@/components/guides/GuideHomeStyleFaq";
import { THANK_YOU_FAQS } from "@/lib/seo/page-faqs";

const PINTEREST_ICON = (
  <svg
    className="h-5 w-5 group-hover:scale-110 transition-transform duration-300"
    fill="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
  >
    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 19c-.721 0-1.418-.109-2.076-.312.286-.465.713-1.227.871-1.878.093-.35.56-2.31.56-2.31s-.143-.286-.143-.708c0-.667.386-1.167.867-1.167.409 0 .607.307.607.756 0 .409-.26 1.02-.394 1.586-.112.476.239.866.71.866.852 0 1.438-1.078 1.438-2.357 0-.98-.7-1.667-1.701-1.667-1.158 0-1.838.87-1.838 1.77 0 .68.262 1.14.262 1.14l-1.05 4.436c-.25 1.01-.037 2.246-.018 2.37.01.062.14.076.198.03.09-.07 1.245-1.54 1.638-2.06.105-.13.6-.74.6-.74.296.57 1.16 1.07 2.08 1.07 2.74 0 4.59-2.85 4.59-6.66 0-2.9-2.09-5.23-5.05-5.23-3.44 0-5.46 2.58-5.46 5.25 0 1.01.39 1.91 1.02 2.52.11.13.126.24.094.37-.09.38-.29 1.21-.33 1.38-.053.22-.174.27-.402.16-1.5-.7-2.436-2.89-2.436-4.65 0-3.78 2.75-7.25 7.93-7.25 4.16 0 7.4 2.96 7.4 6.91 0 4.14-2.61 7.46-6.23 7.46-1.22 0-2.36-.63-2.75-1.74l-.75 2.85c-.27 1.04-1 2.35-1.49 3.14 1.13.35 2.33.54 3.57.54 6.627 0 12-5.373 12-12S18.627 0 12 0z" />
  </svg>
);

const ThankYou = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 flex items-center justify-center py-14 md:py-20 px-4">
        <div className="container max-w-xl text-center">
          <div className="mb-8 text-left">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Thank You" },
              ]}
            />
          </div>
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl" aria-hidden />
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle2 className="h-12 w-12 text-primary" aria-hidden />
              </div>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground calculator-font mb-5 leading-tight">
            Thank You! We&apos;ve Received Your Message.
          </h1>

          <p className="text-lg text-muted-foreground calculator-font leading-relaxed mb-3">
            Your message was submitted successfully. Our team will read it and
            reply from the email address you provided.
          </p>
          <p className="text-base text-muted-foreground calculator-font leading-relaxed mb-8">
            <span className="font-semibold text-foreground">Expected response time:</span>{" "}
            we usually respond within{" "}
            <span className="text-foreground font-medium">24–48 hours</span> on
            business days. Complex questions may take a little longer.
          </p>

          <div className="flex flex-col items-center gap-3 mb-10">
            <Button
              asChild
              size="lg"
              className="calculator-font text-base h-12 px-8 rounded-xl shadow-md"
            >
              <Link href="/#calculator">
                While you wait, use our free calculator →
              </Link>
            </Button>
            <Button asChild variant="ghost" size="sm" className="calculator-font text-muted-foreground">
              <Link href="/">Back to homepage</Link>
            </Button>
          </div>

          <div className="rounded-2xl border border-border/60 bg-card p-6 md:p-8 shadow-soft">
            <p className="text-sm font-semibold text-foreground calculator-font mb-4 uppercase tracking-wide">
              Follow us
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://www.facebook.com/people/Panda-Express-Nutrition/61586000114081/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-md transition-transform hover:scale-110 hover:shadow-lg"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" aria-hidden />
              </a>
              <a
                href="https://www.instagram.com/pandaexpresscalculator/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 via-purple-500 to-orange-500 text-white shadow-md transition-transform hover:scale-110 hover:shadow-lg"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" aria-hidden />
              </a>
              <a
                href="https://www.linkedin.com/in/panda-express-calculator-b69b49377"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-700 to-blue-800 text-white shadow-md transition-transform hover:scale-110 hover:shadow-lg"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" aria-hidden />
              </a>
              <a
                href="https://www.pinterest.com/pandaexpresscalculator/"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-red-700 text-white shadow-md transition-transform hover:scale-110 hover:shadow-lg"
                aria-label="Pinterest"
              >
                {PINTEREST_ICON}
              </a>
            </div>
          </div>

          <p className="mt-10 flex items-center justify-center gap-2 text-sm text-muted-foreground calculator-font border-t border-border/60 pt-8">
            <Heart className="h-4 w-4 text-primary fill-primary shrink-0" aria-hidden />
            We appreciate your feedback and support!
          </p>
        </div>
        <PageFaqSection items={THANK_YOU_FAQS} className="pt-4 pb-16" />
      </main>

      <Footer />
    </div>
  );
};

export default ThankYou;
