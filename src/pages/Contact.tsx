import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Mail, MessageSquare, Send, MapPin, Phone, Clock } from "lucide-react";
import { useEffect } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const Contact = () => {
  const navigate = useNavigate();
  const [state, handleSubmit] = useForm("xojjavng");

  useEffect(() => {
    document.title = "Contact Us | Panda Express Nutrition Calculator";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Have questions or feedback? Contact the Panda Express Nutrition Calculator team for support, suggestions, or inquiries."
      );
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute(
        "content",
        "Contact Us | Panda Express Nutrition Calculator"
      );
    }
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute(
        "content",
        "Have questions or feedback? Contact the Panda Express Nutrition Calculator team for support, suggestions, or inquiries."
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

  useEffect(() => {
    if (state.succeeded) {
      navigate("/thank-you");
    }
  }, [state.succeeded, navigate]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground py-12 md:py-16">
          <div className="container px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-primary-foreground/15 backdrop-blur-sm text-xs md:text-sm font-medium mb-4 md:mb-6 calculator-font">
                <MessageSquare className="h-3.5 w-3.5 md:h-4 md:w-4" />
                Get in Touch
              </div>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-4 md:mb-6 calculator-font px-2">
                Contact Us
              </h1>
              <p className="text-base md:text-lg text-primary-foreground/90 calculator-font leading-relaxed px-2">
                Have questions, suggestions, or feedback? We'd love to hear from
                you! Reach out to us and we'll get back to you as soon as
                possible.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="container py-8 md:py-12 lg:py-16 px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 lg:gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-4 md:p-6 lg:p-8">
                <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
                  <Send className="h-5 w-5 md:h-6 md:w-6 text-primary flex-shrink-0" />
                  <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground calculator-font">
                    Send us a Message
                  </h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                  <div>
                    <Label htmlFor="name" className="text-sm md:text-base calculator-font">
                      Name
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      name="name"
                      required
                      placeholder="Your name"
                      className="mt-1.5 md:mt-2 h-10 md:h-11 text-sm md:text-base calculator-font"
                      disabled={state.submitting}
                    />
                    <ValidationError
                      prefix="Name"
                      field="name"
                      errors={state.errors}
                      className="text-xs md:text-sm text-destructive mt-1 calculator-font"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-sm md:text-base calculator-font">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      name="email"
                      required
                      placeholder="your.email@example.com"
                      className="mt-1.5 md:mt-2 h-10 md:h-11 text-sm md:text-base calculator-font"
                      disabled={state.submitting}
                    />
                    <ValidationError
                      prefix="Email"
                      field="email"
                      errors={state.errors}
                      className="text-xs md:text-sm text-destructive mt-1 calculator-font"
                    />
                  </div>

                  <div>
                    <Label htmlFor="subject" className="text-sm md:text-base calculator-font">
                      Subject
                    </Label>
                    <Input
                      id="subject"
                      type="text"
                      name="subject"
                      required
                      placeholder="What's this about?"
                      className="mt-1.5 md:mt-2 h-10 md:h-11 text-sm md:text-base calculator-font"
                      disabled={state.submitting}
                    />
                    <ValidationError
                      prefix="Subject"
                      field="subject"
                      errors={state.errors}
                      className="text-xs md:text-sm text-destructive mt-1 calculator-font"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message" className="text-sm md:text-base calculator-font">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      placeholder="Tell us more..."
                      rows={5}
                      className="mt-1.5 md:mt-2 text-sm md:text-base calculator-font resize-none"
                      disabled={state.submitting}
                    />
                    <ValidationError
                      prefix="Message"
                      field="message"
                      errors={state.errors}
                      className="text-xs md:text-sm text-destructive mt-1 calculator-font"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full calculator-font h-11 md:h-12 text-sm md:text-base"
                    size="lg"
                    disabled={state.submitting}
                  >
                    <Send className="h-3.5 w-3.5 md:h-4 md:w-4 mr-2" />
                    {state.submitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </div>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4 md:space-y-6"
            >
              <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-4 md:p-6 lg:p-8">
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground calculator-font mb-4 md:mb-6">
                  Contact Information
                </h2>

                <div className="space-y-4 md:space-y-6">
                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-foreground calculator-font mb-1 text-sm md:text-base">
                        Email
                      </h3>
                      <a
                        href="mailto:contact@pandaexpresscalories.us"
                        className="text-muted-foreground hover:text-primary transition-colors calculator-font text-xs md:text-sm break-all"
                      >
                        contact@pandaexpressnutritioncalcu.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-foreground calculator-font mb-1 text-sm md:text-base">
                        Website
                      </h3>
                      <a
                        href="https://pandaexpressnutritioncalcu.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors calculator-font text-xs md:text-sm break-all"
                      >
                        https://pandaexpressnutritioncalcu.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-foreground calculator-font mb-1 text-sm md:text-base">
                        Response Time
                      </h3>
                      <p className="text-muted-foreground calculator-font text-xs md:text-sm">
                        We typically respond within 24-48 hours
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 rounded-2xl border border-primary/20 p-4 md:p-6 lg:p-8">
                <h3 className="font-semibold text-foreground calculator-font mb-2 md:mb-3 text-sm md:text-base">
                  What can we help you with?
                </h3>
                <ul className="space-y-1.5 md:space-y-2 text-muted-foreground calculator-font text-xs md:text-sm">
                  <li>• Questions about nutrition data</li>
                  <li>• Suggestions for improvements</li>
                  <li>• Reporting errors or issues</li>
                  <li>• Partnership inquiries</li>
                  <li>• General feedback</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
