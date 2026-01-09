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
        <section className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground py-16">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/15 backdrop-blur-sm text-sm font-medium mb-6 calculator-font">
                <MessageSquare className="h-4 w-4" />
                Get in Touch
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 calculator-font">
                Contact Us
              </h1>
              <p className="text-lg text-primary-foreground/90 calculator-font leading-relaxed">
                Have questions, suggestions, or feedback? We'd love to hear from
                you! Reach out to us and we'll get back to you as soon as
                possible.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="container py-12 md:py-16">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Send className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                    Send us a Message
                  </h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="calculator-font">
                      Name
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      name="name"
                      required
                      placeholder="Your name"
                      className="mt-2 calculator-font"
                      disabled={state.submitting}
                    />
                    <ValidationError
                      prefix="Name"
                      field="name"
                      errors={state.errors}
                      className="text-sm text-destructive mt-1 calculator-font"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="calculator-font">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      name="email"
                      required
                      placeholder="your.email@example.com"
                      className="mt-2 calculator-font"
                      disabled={state.submitting}
                    />
                    <ValidationError
                      prefix="Email"
                      field="email"
                      errors={state.errors}
                      className="text-sm text-destructive mt-1 calculator-font"
                    />
                  </div>

                  <div>
                    <Label htmlFor="subject" className="calculator-font">
                      Subject
                    </Label>
                    <Input
                      id="subject"
                      type="text"
                      name="subject"
                      required
                      placeholder="What's this about?"
                      className="mt-2 calculator-font"
                      disabled={state.submitting}
                    />
                    <ValidationError
                      prefix="Subject"
                      field="subject"
                      errors={state.errors}
                      className="text-sm text-destructive mt-1 calculator-font"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message" className="calculator-font">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      placeholder="Tell us more..."
                      rows={6}
                      className="mt-2 calculator-font resize-none"
                      disabled={state.submitting}
                    />
                    <ValidationError
                      prefix="Message"
                      field="message"
                      errors={state.errors}
                      className="text-sm text-destructive mt-1 calculator-font"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full calculator-font"
                    size="lg"
                    disabled={state.submitting}
                  >
                    <Send className="h-4 w-4 mr-2" />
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
              className="space-y-6"
            >
              <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font mb-6">
                  Contact Information
                </h2>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground calculator-font mb-1">
                        Email
                      </h3>
                      <a
                        href="mailto:contact@pandaexpresscalories.us"
                        className="text-muted-foreground hover:text-primary transition-colors calculator-font"
                      >
                        contact@pandaexpressnutritioncalcu.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground calculator-font mb-1">
                        Website
                      </h3>
                      <a
                        href="https://pandaexpressnutritioncalcu.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors calculator-font"
                      >
                        https://pandaexpressnutritioncalcu.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground calculator-font mb-1">
                        Response Time
                      </h3>
                      <p className="text-muted-foreground calculator-font">
                        We typically respond within 24-48 hours
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 rounded-2xl border border-primary/20 p-6 md:p-8">
                <h3 className="font-semibold text-foreground calculator-font mb-3">
                  What can we help you with?
                </h3>
                <ul className="space-y-2 text-muted-foreground calculator-font text-sm">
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
