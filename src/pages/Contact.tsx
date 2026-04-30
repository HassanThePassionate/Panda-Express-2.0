<<<<<<< HEAD:src/components/site-pages/Contact.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Mail, MessageSquare, Send, Clock } from "lucide-react";
=======
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Mail, MessageSquare, Send, MapPin, Phone, Clock } from "lucide-react";
import { useEffect } from "react";
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817:src/pages/Contact.tsx
import { useForm, ValidationError } from "@formspree/react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
<<<<<<< HEAD:src/components/site-pages/Contact.tsx
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const SUBJECT_OPTIONS = [
  "Data Correction",
  "General Question",
  "Partnership",
  "Bug Report",
] as const;
=======
import { useSEO } from "@/hooks/useSEO";
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817:src/pages/Contact.tsx

const Contact = () => {
  const navigate = useNavigate();
  const [state, handleSubmit] = useForm("xojjavng");
  const router = useRouter();
  const [showSuccess, setShowSuccess] = useState(false);
  const [subject, setSubject] = useState("");

  useEffect(() => {
    if (!state.succeeded) return;
    setShowSuccess(true);
    const t = window.setTimeout(() => {
      router.push("/thank-you");
    }, 2200);
    return () => window.clearTimeout(t);
  }, [state.succeeded, router]);

  useEffect(() => {
    if (state.succeeded) {
      navigate("/thank-you");
    }
  }, [state.succeeded, navigate]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {useSEO({
        title: "Contact Us | Panda Express Nutrition Calculator",
        description: "Have questions or feedback? Contact the Panda Express Nutrition Calculator team for support, suggestions, or inquiries.",
        keywords: "contact panda express calculator, nutrition calculator support, feedback form",
      })}
      <Navbar />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground py-12 md:py-16">
          <div className="container px-4 md:px-6 max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-primary-foreground/15 backdrop-blur-sm text-xs md:text-sm font-medium mb-4 md:mb-6 calculator-font">
              <MessageSquare className="h-3.5 w-3.5 md:h-4 md:w-4" aria-hidden />
              Get in Touch
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-4 md:mb-6 calculator-font px-2 leading-tight">
              Contact PandaExpressNutrition
            </h1>
            <p className="text-base md:text-lg text-primary-foreground/90 calculator-font leading-relaxed px-2">
              Use the form below for data fixes, general questions, partnerships,
              or bug reports. We read every message.
            </p>
          </div>
        </section>

        <section className="container py-8 md:py-12 lg:py-16 px-4 md:px-6 max-w-2xl mx-auto">
          <div
            className={cn(
              "bg-card rounded-2xl border border-border/60 shadow-soft p-4 md:p-6 lg:p-8 relative",
              showSuccess && "pointer-events-none opacity-60"
            )}
          >
            {showSuccess && (
              <div
                className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-2xl bg-card/95 p-6 text-center"
                role="status"
                aria-live="polite"
              >
                <p className="text-xl font-semibold text-foreground calculator-font mb-2">
                  Thank you!
                </p>
                <p className="text-muted-foreground calculator-font text-sm md:text-base max-w-sm">
                  Your message was sent. We are redirecting you to our thank-you
                  page…
                </p>
              </div>
            )}

<<<<<<< HEAD:src/components/site-pages/Contact.tsx
            <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
              <Send className="h-5 w-5 md:h-6 md:w-6 text-primary shrink-0" aria-hidden />
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground calculator-font">
                Send us a message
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
                  autoComplete="name"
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
=======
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
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817:src/pages/Contact.tsx

              <div>
                <Label htmlFor="email" className="text-sm md:text-base calculator-font">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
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
                <input type="hidden" name="subject" value={subject} />
                <Select
                  value={subject || undefined}
                  onValueChange={setSubject}
                  disabled={state.submitting}
                >
                  <SelectTrigger
                    id="subject"
                    className={cn(
                      "mt-1.5 md:mt-2 h-10 md:h-11 w-full text-sm md:text-base calculator-font",
                      "ring-offset-background focus:ring-offset-2"
                    )}
                    aria-required="true"
                  >
                    <SelectValue placeholder="Select a topic" />
                  </SelectTrigger>
                  <SelectContent>
                    {SUBJECT_OPTIONS.map((opt) => (
                      <SelectItem key={opt} value={opt} className="calculator-font">
                        {opt}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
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
                  placeholder="Tell us more…"
                  rows={6}
                  className="mt-1.5 md:mt-2 text-sm md:text-base calculator-font resize-y min-h-[120px]"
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
                disabled={state.submitting || !subject}
              >
                <Send className="h-3.5 w-3.5 md:h-4 md:w-4 mr-2" aria-hidden />
                {state.submitting ? "Sending…" : "Send message"}
              </Button>
            </form>

            <p className="mt-6 text-sm md:text-base text-muted-foreground calculator-font leading-relaxed border-t border-border/60 pt-6">
              We typically respond within 24–48 hours. For urgent nutrition data
              questions, please include the specific menu item name in your
              message.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-1">
            <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-soft">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="h-5 w-5 text-primary shrink-0" aria-hidden />
                <h3 className="font-semibold text-foreground calculator-font">
                  Response time
                </h3>
              </div>
              <p className="text-sm text-muted-foreground calculator-font">
                We aim to reply within two business days for most inquiries.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
