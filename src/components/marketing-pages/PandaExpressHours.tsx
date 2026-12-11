"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import {
  Clock,
  Calendar,
  MapPin,
  Phone,
  Smartphone,
  Navigation,
  CheckCircle,
  AlertCircle,
  Car,
  ShoppingBag,
  HelpCircle,
  ChevronDown,
  Info,
} from "lucide-react";
import { PANDA_EXPRESS_HOURS_FAQS } from "@/lib/seo/hours-and-menu-faqs";

/** Typical Panda Express hours in minutes from midnight, by day of week. */
const TYPICAL_HOURS: Record<number, { open: number; close: number }> = {
  0: { open: 11 * 60, close: 21 * 60 },
  1: { open: 10 * 60 + 30, close: 21 * 60 + 30 },
  2: { open: 10 * 60 + 30, close: 21 * 60 + 30 },
  3: { open: 10 * 60 + 30, close: 21 * 60 + 30 },
  4: { open: 10 * 60 + 30, close: 21 * 60 + 30 },
  5: { open: 10 * 60 + 30, close: 22 * 60 },
  6: { open: 10 * 60 + 30, close: 22 * 60 },
};

function formatTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const suffix = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour12}:00 ${suffix}` : `${hour12}:${String(m).padStart(2, "0")} ${suffix}`;
}

function formatWait(totalMinutes: number): string {
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (h <= 0) return `${m} minutes`;
  if (m === 0) return `${h} hour${h === 1 ? "" : "s"}`;
  return `${h} hour${h === 1 ? "" : "s"} ${m} minutes`;
}

/** Live "is it open now" check against typical hours for the visitor's local time. */
function OpenNowChecker() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  if (!now) {
    return (
      <p className="text-muted-foreground leading-relaxed calculator-font text-base">
        Checking the current time…
      </p>
    );
  }

  const day = now.getDay();
  const today = TYPICAL_HOURS[day];
  const minutesNow = now.getHours() * 60 + now.getMinutes();
  const tomorrow = TYPICAL_HOURS[(day + 1) % 7];
  const dayName = now.toLocaleDateString("en-US", { weekday: "long" });
  const timeNow = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

  let status: string;
  let detail: string;
  let isOpen = false;
  if (minutesNow < today.open) {
    status = "Opens later today";
    detail = `Most locations open today at ${formatTime(today.open)}, in ${formatWait(today.open - minutesNow)}.`;
  } else if (minutesNow < today.close) {
    isOpen = true;
    status = "Open now";
    detail = `Most locations are open right now and close at ${formatTime(today.close)}, in ${formatWait(today.close - minutesNow)}.`;
  } else {
    status = "Closed for today";
    detail = `Most locations have closed for today and open tomorrow at ${formatTime(tomorrow.open)}.`;
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <span
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold calculator-font ${
            isOpen ? "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-200" : "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200"
          }`}
        >
          <span className={`h-2.5 w-2.5 rounded-full ${isOpen ? "bg-green-600" : "bg-amber-600"}`} aria-hidden />
          {status}
        </span>
        <span className="text-sm text-muted-foreground calculator-font">
          It is {dayName}, {timeNow} in your local time.
        </span>
      </div>
      <p className="text-muted-foreground leading-relaxed calculator-font text-base">{detail}</p>
      <p className="text-sm text-muted-foreground leading-relaxed">
        This check uses typical hours for standalone restaurants. Mall, airport, and university
        locations may open and close at different times, and holiday hours can differ. For the
        exact status of a restaurant near you, use the{" "}
        <a
          href="https://www.pandaexpress.com/locations"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary font-semibold hover:underline"
        >
          official Panda Express location finder
        </a>
        .
      </p>
    </div>
  );
}

export default function PandaExpressHours() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Hero Header */}
        <section className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground py-16">
          <div className="container">
            <div className="mb-6 max-w-4xl mx-auto">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Panda Express Hours" },
                ]}
                tone="hero"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-4xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/15 backdrop-blur-sm text-sm font-medium mb-6 calculator-font">
                <Clock className="h-4 w-4" />
                Last checked December 10, 2026
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 calculator-font tracking-tight">
                Panda Express Hours Today: Open Now and Closing Times (2026)
              </h1>
              <p className="text-base sm:text-lg text-primary-foreground/90 calculator-font leading-relaxed max-w-3xl mx-auto">
                Finding the correct Panda Express hours before visiting a restaurant can save time and help you plan your meal better. Most Panda Express locations follow a similar schedule, but opening and closing times may change depending on the store location, mall hours, airport operations, holidays, and local conditions.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="container max-w-4xl mx-auto py-12 px-4 sm:px-6 space-y-12">
          {/* Featured Hours Guide Image */}
          <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden border border-border/60 shadow-soft">
            <Image
              src="/panda-express-hours-guide.webp"
              alt="Panda Express Hours Opening and Closing Times 2026 Guide"
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          {/* Intro Callout */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-4">
            <p className="text-muted-foreground leading-relaxed calculator-font text-base md:text-lg">
              In this guide, you will find the latest Panda Express opening hours, closing times, weekend schedules, holiday hours, drive-thru availability, and delivery timings. Whether you are planning lunch, dinner, pickup, or delivery, this information helps you know when your nearest Panda Express is available.
            </p>
            <div className="p-4 rounded-xl bg-primary/10 border-l-4 border-primary flex items-start gap-3">
              <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <p className="text-sm font-medium text-foreground leading-relaxed">
                Because restaurant hours can vary by location, it is always recommended to confirm the exact schedule of your local Panda Express before visiting.
              </p>
            </div>
          </div>

          {/* Panda Express Hours Today */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Clock className="h-5 w-5" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                Panda Express Hours Today
              </h2>
            </div>

            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              If you are planning to visit Panda Express today, most locations follow a similar schedule, but exact opening and closing times can vary depending on the restaurant location, city, and store type.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Most standalone Panda Express restaurants typically open around 10:30 AM and close between 9:30 PM and 10:00 PM. Locations inside shopping malls, airports, and universities may follow different operating schedules based on their surrounding facilities.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Before visiting, it is best to check the hours of your local Panda Express because holiday schedules, special events, and location policies can affect normal operating times.
            </p>

            <div>
              <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                Typical Panda Express Hours Today
              </h3>
              <div className="overflow-x-auto rounded-xl border border-border/60">
                <table className="w-full text-sm sm:text-base">
                  <thead className="bg-muted text-foreground">
                    <tr>
                      <th className="text-left p-4 font-semibold">Day</th>
                      <th className="text-center p-4 font-semibold">Opening Time</th>
                      <th className="text-center p-4 font-semibold">Closing Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    <tr className="hover:bg-muted/40 transition-colors">
                      <td className="p-4 font-medium text-foreground">Monday – Thursday</td>
                      <td className="p-4 text-center font-semibold text-primary">10:30 AM</td>
                      <td className="p-4 text-center font-semibold text-foreground">9:30 PM</td>
                    </tr>
                    <tr className="hover:bg-muted/40 transition-colors bg-muted/20">
                      <td className="p-4 font-medium text-foreground">Friday</td>
                      <td className="p-4 text-center font-semibold text-primary">10:30 AM</td>
                      <td className="p-4 text-center font-semibold text-foreground">10:00 PM</td>
                    </tr>
                    <tr className="hover:bg-muted/40 transition-colors">
                      <td className="p-4 font-medium text-foreground">Saturday</td>
                      <td className="p-4 text-center font-semibold text-primary">10:30 AM</td>
                      <td className="p-4 text-center font-semibold text-foreground">10:00 PM</td>
                    </tr>
                    <tr className="hover:bg-muted/40 transition-colors bg-muted/20">
                      <td className="p-4 font-medium text-foreground">Sunday</td>
                      <td className="p-4 text-center font-semibold text-primary">11:00 AM</td>
                      <td className="p-4 text-center font-semibold text-foreground">9:00 PM</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-muted-foreground mt-3 italic">
                These are general operating hours for many Panda Express locations and may change depending on the specific restaurant.
              </p>
            </div>
          </div>

          {/* Is Panda Express Open Now */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <CheckCircle className="h-5 w-5" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                Is Panda Express Open Now?
              </h2>
            </div>
            <OpenNowChecker />
          </div>

          {/* How To Check If Panda Express Is Open Right Now */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
              How To Check If Panda Express Is Open Right Now
            </h2>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              To find the exact status of a nearby Panda Express location:
            </p>
            <ul className="grid sm:grid-cols-2 gap-3 text-sm sm:text-base">
              {[
                { text: "Check the official Panda Express store locator", icon: Navigation, href: "https://www.pandaexpress.com/locations" },
                { text: "Use the Panda Express mobile app", icon: Smartphone, href: null },
                { text: "Search your nearest restaurant on Google Maps", icon: MapPin, href: null },
                { text: "Call the restaurant directly for holiday or special hours", icon: Phone, href: null },
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 p-3.5 rounded-xl border border-border/60 bg-muted/20">
                  <item.icon className="h-5 w-5 text-primary shrink-0" />
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
                      {item.text}
                    </a>
                  ) : (
                    <span className="font-medium text-foreground">{item.text}</span>
                  )}
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Checking ahead is especially useful for mall locations, airport restaurants, and stores with different closing schedules.
            </p>
          </div>

          {/* Panda Express Regular Weekly Hours */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Calendar className="h-5 w-5" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                Panda Express Regular Weekly Hours
              </h2>
            </div>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Most Panda Express locations follow a consistent weekly schedule, with many standalone restaurants opening in the late morning and closing in the evening. However, hours can differ depending on the store location, including restaurants inside malls, airports, universities, and other high-traffic areas.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              The table below shows the typical Panda Express hours by day.
            </p>

            <div>
              <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                Panda Express Hours Monday to Sunday
              </h3>
              <div className="overflow-x-auto rounded-xl border border-border/60">
                <table className="w-full text-sm sm:text-base">
                  <thead className="bg-muted text-foreground">
                    <tr>
                      <th className="text-left p-4 font-semibold">Day</th>
                      <th className="text-center p-4 font-semibold">Opening Time</th>
                      <th className="text-center p-4 font-semibold">Closing Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {[
                      { day: "Monday", open: "10:30 AM", close: "9:30 PM" },
                      { day: "Tuesday", open: "10:30 AM", close: "9:30 PM" },
                      { day: "Wednesday", open: "10:30 AM", close: "9:30 PM" },
                      { day: "Thursday", open: "10:30 AM", close: "9:30 PM" },
                      { day: "Friday", open: "10:30 AM", close: "10:00 PM" },
                      { day: "Saturday", open: "10:30 AM", close: "10:00 PM" },
                      { day: "Sunday", open: "11:00 AM", close: "9:00 PM" },
                    ].map((row, idx) => (
                      <tr key={row.day} className={idx % 2 === 0 ? "bg-background hover:bg-muted/30" : "bg-muted/20 hover:bg-muted/30"}>
                        <td className="p-4 font-medium text-foreground">{row.day}</td>
                        <td className="p-4 text-center font-semibold text-primary">{row.open}</td>
                        <td className="p-4 text-center font-semibold text-foreground">{row.close}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Subsections under Regular Weekly Hours */}
            <div className="space-y-6 pt-4 border-t border-border/60">
              <div>
                <h3 className="text-xl font-bold text-foreground calculator-font mb-2">
                  What Time Does Panda Express Open?
                </h3>
                <p className="text-muted-foreground leading-relaxed calculator-font text-base mb-3">
                  Most standalone Panda Express restaurants open at around 10:30 AM from Monday through Saturday. Sunday hours are often slightly different, with many locations opening around 11:00 AM.
                </p>
                <p className="text-sm font-semibold text-foreground mb-2">Customers should keep in mind that:</p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-muted-foreground">
                  <li>Mall locations may open according to mall operating hours.</li>
                  <li>Airport locations may have different schedules.</li>
                  <li>University locations may adjust hours during holidays or school breaks.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground calculator-font mb-2">
                  What Time Does Panda Express Close?
                </h3>
                <p className="text-muted-foreground leading-relaxed calculator-font text-base mb-3">
                  Most Panda Express restaurants close between 9:30 PM and 10:00 PM.
                </p>
                <p className="text-sm font-semibold text-foreground mb-2">Typical closing schedule:</p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-muted-foreground">
                  <li>Monday–Thursday: Around 9:30 PM</li>
                  <li>Friday–Saturday: Around 10:00 PM</li>
                  <li>Sunday: Around 9:00 PM</li>
                </ul>
                <p className="text-sm text-muted-foreground mt-2">
                  Some drive-thru locations may operate slightly later than the dining area.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground calculator-font mb-2">
                  Are Panda Express Hours The Same Everywhere?
                </h3>
                <p className="text-muted-foreground leading-relaxed calculator-font text-base mb-3">
                  No, Panda Express hours can vary by location. Factors that can change operating times include:
                </p>
                <ul className="grid sm:grid-cols-2 gap-2 text-sm sm:text-base text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary shrink-0" /> Restaurant type
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary shrink-0" /> Local regulations
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary shrink-0" /> Shopping mall schedules
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary shrink-0" /> Airport operating hours
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary shrink-0" /> Holidays
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary shrink-0" /> Seasonal changes
                  </li>
                </ul>
                <p className="text-sm text-muted-foreground mt-3">
                  For the most accurate hours, customers should check their specific Panda Express location before visiting.
                </p>
              </div>
            </div>
          </div>

          {/* Panda Express Opening Hours */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
              Panda Express Opening Hours
            </h2>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Knowing the Panda Express opening hours helps you plan your visit before heading out for lunch, dinner, or pickup. Most Panda Express restaurants open late morning because the brand mainly serves lunch and dinner menu items rather than breakfast.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              While many locations open around 10:30 AM, the exact opening time can change depending on the type of restaurant and its location.
            </p>

            {/* Location Hours Visual */}
            <div className="relative w-full aspect-[16/9] sm:aspect-[2/1] rounded-2xl overflow-hidden border border-border/60 shadow-soft">
              <Image
                src="/panda-express-location-hours.webp"
                alt="Panda Express Restaurant Location Hours and Operations"
                fill
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-cover"
              />
            </div>

            <div className="p-4 rounded-xl bg-muted/30 border border-border/60 space-y-2">
              <h3 className="text-lg font-bold text-foreground calculator-font">
                What Time Does Panda Express Open?
              </h3>
              <p className="text-sm text-muted-foreground">
                Most regular Panda Express restaurants typically open at:
              </p>
              <p className="text-base font-semibold text-primary">
                Opening Time: 10:30 AM
              </p>
              <p className="text-sm text-muted-foreground">
                On Sundays, some locations may open later:
              </p>
              <p className="text-base font-semibold text-primary">
                Sunday Opening Time: Around 11:00 AM
              </p>
              <p className="text-xs text-muted-foreground">
                However, opening times can vary based on the restaurant format.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                Panda Express Opening Hours By Location Type
              </h3>
              <div className="overflow-x-auto rounded-xl border border-border/60">
                <table className="w-full text-sm sm:text-base">
                  <thead className="bg-muted text-foreground">
                    <tr>
                      <th className="text-left p-4 font-semibold">Location Type</th>
                      <th className="text-left p-4 font-semibold">Typical Opening Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    <tr className="hover:bg-muted/40 transition-colors">
                      <td className="p-4 font-medium text-foreground">Standalone Restaurant</td>
                      <td className="p-4 font-semibold text-primary">10:30 AM</td>
                    </tr>
                    <tr className="hover:bg-muted/40 transition-colors bg-muted/20">
                      <td className="p-4 font-medium text-foreground">Strip Mall Location</td>
                      <td className="p-4 font-semibold text-primary">10:30 AM</td>
                    </tr>
                    <tr className="hover:bg-muted/40 transition-colors">
                      <td className="p-4 font-medium text-foreground">Shopping Mall Food Court</td>
                      <td className="p-4 font-semibold text-primary">Around 11:00 AM</td>
                    </tr>
                    <tr className="hover:bg-muted/40 transition-colors bg-muted/20">
                      <td className="p-4 font-medium text-foreground">Airport Location</td>
                      <td className="p-4 font-semibold text-primary">Varies (Some open earlier)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                <h4 className="font-bold text-foreground mb-2">Standalone Panda Express Locations</h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                  Standalone restaurants usually follow the most consistent schedule. Most locations open around 10:30 AM and begin preparing lunch service shortly after opening.
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Regular dining hours</li>
                  <li>• Drive-thru service</li>
                  <li>• Mobile pickup options</li>
                </ul>
              </div>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                <h4 className="font-bold text-foreground mb-2">Panda Express Mall Hours</h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                  Panda Express restaurants located inside shopping malls may follow the mall’s operating schedule instead of standard restaurant hours.
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Open later in the morning</li>
                  <li>• Close earlier than standalone stores</li>
                  <li>• Adjust hours during holidays or special events</li>
                </ul>
              </div>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                <h4 className="font-bold text-foreground mb-2">Panda Express Airport Hours</h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                  Airport Panda Express locations often have different schedules because they depend on airport operations and passenger traffic.
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Open earlier than normal restaurants</li>
                  <li>• Close later based on flight schedules</li>
                  <li>• Follow terminal operating hours</li>
                </ul>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-1">
                  Does Panda Express Serve Breakfast?
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                  No, Panda Express generally does not offer a breakfast menu. Most locations focus on lunch and dinner service, which is why restaurants usually open in the late morning.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-2">
                  Best Time To Visit Panda Express
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-3">
                  For fresh food and shorter waiting times, consider visiting:
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                    <p className="text-xs font-bold uppercase tracking-wider text-green-700 dark:text-green-400 mb-2">
                      Shorter Wait &amp; Fresh Food
                    </p>
                    <ul className="text-sm text-foreground space-y-1">
                      <li>• Before lunch rush: 10:30 AM – 11:30 AM</li>
                      <li>• Afternoon hours: 2:00 PM – 4:30 PM</li>
                      <li>• Early dinner: 5:00 PM – 6:00 PM</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-2">
                      Peak Busy Times
                    </p>
                    <ul className="text-sm text-foreground space-y-1">
                      <li>• Lunch: 12:00 PM – 1:30 PM</li>
                      <li>• Dinner: 6:00 PM – 8:00 PM</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Panda Express Closing Hours */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
              Panda Express Closing Hours
            </h2>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Knowing the Panda Express closing hours helps you plan your visit and avoid arriving after the restaurant has stopped taking orders. Most Panda Express locations close in the evening, but exact closing times can vary depending on the restaurant type, location, and local operating rules.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Most standalone Panda Express restaurants typically close between 9:30 PM and 10:00 PM. Friday and Saturday locations often stay open slightly later compared with weekdays.
            </p>

            <div>
              <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                What Time Does Panda Express Close?
              </h3>
              <p className="text-sm text-muted-foreground mb-3">Typical Panda Express closing times:</p>
              <div className="overflow-x-auto rounded-xl border border-border/60">
                <table className="w-full text-sm sm:text-base">
                  <thead className="bg-muted text-foreground">
                    <tr>
                      <th className="text-left p-4 font-semibold">Day</th>
                      <th className="text-center p-4 font-semibold">Typical Closing Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {[
                      { day: "Monday", close: "9:30 PM" },
                      { day: "Tuesday", close: "9:30 PM" },
                      { day: "Wednesday", close: "9:30 PM" },
                      { day: "Thursday", close: "9:30 PM" },
                      { day: "Friday", close: "10:00 PM" },
                      { day: "Saturday", close: "10:00 PM" },
                      { day: "Sunday", close: "9:00 PM" },
                    ].map((row, idx) => (
                      <tr key={row.day} className={idx % 2 === 0 ? "bg-background hover:bg-muted/30" : "bg-muted/20 hover:bg-muted/30"}>
                        <td className="p-4 font-medium text-foreground">{row.day}</td>
                        <td className="p-4 text-center font-semibold text-foreground">{row.close}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-muted-foreground mt-2 italic">
                These hours represent common schedules, but individual restaurants may close earlier or later depending on their location.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-2">
                  Does Panda Express Close Earlier on Sunday?
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-2">
                  Yes, many Panda Express restaurants have shorter Sunday hours.
                </p>
                <div className="p-3.5 rounded-xl bg-muted/20 border border-border/60 text-sm">
                  <p className="font-semibold text-foreground">Typical Sunday schedule:</p>
                  <p className="text-primary font-medium">Opening Time: 11:00 AM</p>
                  <p className="text-foreground font-medium">Closing Time: 9:00 PM</p>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Sunday hours can be different for locations inside malls, airports, and shopping centers.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-2">
                  Does Panda Express Drive-Thru Close Later?
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-3">
                  Some Panda Express locations with drive-thru service may remain open slightly longer than the dining room.
                </p>
                <div className="overflow-x-auto rounded-xl border border-border/60">
                  <table className="w-full text-sm">
                    <thead className="bg-muted text-foreground">
                      <tr>
                        <th className="text-left p-3 font-semibold">Service Type</th>
                        <th className="text-left p-3 font-semibold">Closing Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      <tr>
                        <td className="p-3 font-medium text-foreground">Dining Room</td>
                        <td className="p-3 text-muted-foreground">Around 9:30 PM – 10:00 PM</td>
                      </tr>
                      <tr className="bg-muted/20">
                        <td className="p-3 font-medium text-foreground">Drive-Thru</td>
                        <td className="p-3 text-primary font-semibold">May close slightly later</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Drive-thru availability depends on whether the specific restaurant offers this service and local operating hours.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-2">
                  What Happens If You Arrive Near Closing Time?
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-2">
                  If you visit Panda Express shortly before closing:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  <li>Some menu items may have limited availability.</li>
                  <li>Kitchen preparation may begin slowing down.</li>
                  <li>Mobile ordering may stop before the official closing time.</li>
                </ul>
                <p className="text-sm font-medium text-foreground mt-2">
                  For the best experience, arriving at least 15–30 minutes before closing is recommended.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-2">
                  How To Check Panda Express Closing Time Near You
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-2">
                  The most accurate way to check closing hours is:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  <li>Use the Panda Express store locator</li>
                  <li>Check the Panda Express mobile app</li>
                  <li>View the restaurant listing on Google Maps</li>
                  <li>Call your local restaurant</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-2">
                  This is especially important during holidays or for mall and airport locations where schedules may differ.
                </p>
              </div>
            </div>
          </div>

          {/* Panda Express Weekend Hours */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
              Panda Express Weekend Hours
            </h2>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Weekend hours at Panda Express are slightly different from regular weekday schedules. Fridays and Saturdays are usually the busiest days because more customers visit for lunch, dinner, takeout, and family meals. Because of higher demand, many locations keep their service available later in the evening.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              However, weekend hours can still vary depending on the restaurant location, including mall, airport, and standalone stores.
            </p>

            <div className="grid sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl border border-border/60 bg-muted/20 space-y-2">
                <h3 className="font-bold text-foreground">Panda Express Friday Hours</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Friday is usually one of the longer operating days for many Panda Express restaurants.
                </p>
                <div className="text-xs bg-background p-2.5 rounded-lg border border-border/60">
                  <p><strong>Day:</strong> Friday</p>
                  <p><strong>Opening:</strong> 10:30 AM</p>
                  <p><strong>Closing:</strong> 10:00 PM</p>
                </div>
                <p className="text-xs text-muted-foreground">
                  Many standalone locations extend their hours on Friday evenings to serve customers during the dinner rush.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20 space-y-2">
                <h3 className="font-bold text-foreground">Panda Express Saturday Hours</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Saturday hours are similar to Friday, with many restaurants staying open until around 10:00 PM.
                </p>
                <div className="text-xs bg-background p-2.5 rounded-lg border border-border/60">
                  <p><strong>Day:</strong> Saturday</p>
                  <p><strong>Opening:</strong> 10:30 AM</p>
                  <p><strong>Closing:</strong> 10:00 PM</p>
                </div>
                <p className="text-xs text-muted-foreground">
                  Saturday is often one of the busiest days of the week, especially during evening dining hours.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20 space-y-2">
                <h3 className="font-bold text-foreground">Panda Express Sunday Hours</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Sunday schedules are usually shorter compared with Friday and Saturday.
                </p>
                <div className="text-xs bg-background p-2.5 rounded-lg border border-border/60">
                  <p><strong>Day:</strong> Sunday</p>
                  <p><strong>Opening:</strong> 11:00 AM</p>
                  <p><strong>Closing:</strong> 9:00 PM</p>
                </div>
                <p className="text-xs text-muted-foreground">
                  Many locations open later and close earlier on Sunday, although exact hours depend on the store location.
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-2">
                  Best Time To Visit Panda Express On Weekends
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-3">
                  If you want faster service and shorter wait times, consider visiting during less busy periods:
                </p>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div className="p-4 rounded-xl bg-muted/30 border border-border/60">
                    <p className="font-bold text-foreground mb-2">Less Busy Times:</p>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• Before lunch: 10:30 AM – 11:30 AM</li>
                      <li>• Afternoon: 2:00 PM – 4:30 PM</li>
                      <li>• Early evening: 5:00 PM – 6:00 PM</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-xl bg-muted/30 border border-border/60">
                    <p className="font-bold text-foreground mb-2">Busiest Times:</p>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• Lunch rush: 12:00 PM – 1:30 PM</li>
                      <li>• Dinner rush: 6:00 PM – 8:00 PM</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-2">
                  Do Panda Express Hours Change On Weekends?
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-2">
                  Yes, weekend hours can change depending on:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  <li>Store location</li>
                  <li>Shopping mall schedule</li>
                  <li>Airport operating hours</li>
                  <li>Local events</li>
                  <li>Holidays</li>
                </ul>
                <p className="text-sm text-muted-foreground mt-2">
                  For the most accurate weekend schedule, check the specific Panda Express location before visiting.
                </p>
              </div>
            </div>
          </div>

          {/* Panda Express Holiday Hours */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
              Panda Express Holiday Hours
            </h2>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Panda Express holiday hours can be different from regular operating schedules. While many restaurants remain open on most holidays, some locations may have reduced hours or close completely depending on the holiday, store type, and local management decisions.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Before visiting Panda Express on a holiday, it is recommended to confirm the hours of your local restaurant because mall, airport, and standalone locations may follow different schedules.
            </p>

            <div>
              <h3 className="text-xl font-bold text-foreground calculator-font mb-3">
                Panda Express Holiday Hours 2026
              </h3>
              <div className="overflow-x-auto rounded-xl border border-border/60">
                <table className="w-full text-sm sm:text-base">
                  <thead className="bg-muted text-foreground">
                    <tr>
                      <th className="text-left p-3.5 font-semibold">Holiday</th>
                      <th className="text-center p-3.5 font-semibold">Operating Status</th>
                      <th className="text-left p-3.5 font-semibold">Typical Schedule</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {[
                      { holiday: "New Year’s Day", status: "Open", sched: "Regular Hours", open: true },
                      { holiday: "Martin Luther King Jr. Day", status: "Open", sched: "Regular Hours", open: true },
                      { holiday: "Valentine’s Day", status: "Open", sched: "Regular Hours", open: true },
                      { holiday: "Easter Sunday", status: "Open", sched: "Reduced Hours May Apply", open: true },
                      { holiday: "Memorial Day", status: "Open", sched: "Regular Hours", open: true },
                      { holiday: "Independence Day (July 4)", status: "Open", sched: "Regular Hours", open: true },
                      { holiday: "Labor Day", status: "Open", sched: "Regular Hours", open: true },
                      { holiday: "Halloween", status: "Open", sched: "Regular Hours", open: true },
                      { holiday: "Thanksgiving Day", status: "Closed", sched: "Most Locations Closed", open: false },
                      { holiday: "Christmas Eve", status: "Open", sched: "Reduced Hours", open: true },
                      { holiday: "Christmas Day", status: "Closed", sched: "Most Locations Closed", open: false },
                      { holiday: "New Year’s Eve", status: "Open", sched: "Regular or Reduced Hours", open: true },
                    ].map((row, idx) => (
                      <tr key={row.holiday} className={idx % 2 === 0 ? "bg-background hover:bg-muted/30" : "bg-muted/20 hover:bg-muted/30"}>
                        <td className="p-3.5 font-medium text-foreground">{row.holiday}</td>
                        <td className="p-3.5 text-center">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                              row.open
                                ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                                : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                            }`}
                          >
                            {row.status}
                          </span>
                        </td>
                        <td className="p-3.5 text-muted-foreground">{row.sched}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-1">
                  Is Panda Express Open on Thanksgiving?
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                  Most Panda Express locations are closed on Thanksgiving Day. This allows employees to spend the holiday with their families. However, holiday schedules may vary by location, so checking your nearest restaurant before visiting is recommended.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-1">
                  Is Panda Express Open on Christmas?
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                  Most Panda Express restaurants are closed on Christmas Day. On Christmas Eve, many locations remain open but may operate with reduced hours and close earlier than normal.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-1">
                  Is Panda Express Open on New Year’s Day?
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                  Many Panda Express locations are open on New Year’s Day and typically follow their regular operating schedule. Some restaurants may have adjusted hours depending on location.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-1">
                  Do Panda Express Holiday Hours Change By Location?
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-2">
                  Yes, holiday hours can vary because of:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  <li>Shopping mall schedules</li>
                  <li>Airport operating rules</li>
                  <li>Local regulations</li>
                  <li>Franchise/location decisions</li>
                  <li>Seasonal changes</li>
                </ul>
                <p className="text-sm text-muted-foreground mt-2">
                  For the most accurate holiday schedule, check the specific restaurant location before traveling.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-1">
                  How To Check Panda Express Holiday Hours
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-2">
                  You can confirm holiday hours through:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  <li>Panda Express store locator</li>
                  <li>Panda Express mobile app</li>
                  <li>Google Maps listing</li>
                  <li>Direct restaurant phone number</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-2">
                  Checking ahead helps avoid arriving when a location is closed or operating on a limited schedule.
                </p>
              </div>
            </div>
          </div>

          {/* Panda Express Lunch & Dinner Hours */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
              Panda Express Lunch &amp; Dinner Hours
            </h2>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Panda Express lunch and dinner hours follow the restaurant’s regular operating schedule because most locations serve the same menu throughout the day. Unlike traditional restaurants with separate lunch and dinner menus, Panda Express usually offers its full menu from opening until closing.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Most locations begin lunch service shortly after opening, with the busiest lunch period typically occurring around midday. Dinner hours are usually the busiest time of the evening when customers visit for takeout, dine-in meals, and family orders.
            </p>

            {/* Popular Menu Dish Visual */}
            <div className="relative w-full aspect-[16/9] sm:aspect-[2/1] rounded-2xl overflow-hidden border border-border/60 shadow-soft">
              <Image
                src="/panda-express-orange-chicken.webp"
                alt="Panda Express Orange Chicken served during lunch and dinner hours"
                fill
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-cover"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-5 rounded-xl border border-border/60 bg-muted/20 space-y-3">
                <h3 className="font-bold text-foreground text-lg">Panda Express Lunch Hours</h3>
                <p className="text-xs text-muted-foreground">
                  Panda Express lunch service usually starts when the restaurant opens.
                </p>
                <div className="overflow-x-auto rounded-lg border border-border/60">
                  <table className="w-full text-xs">
                    <thead className="bg-muted text-foreground">
                      <tr>
                        <th className="text-left p-2.5 font-semibold">Service</th>
                        <th className="text-left p-2.5 font-semibold">Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60 bg-background">
                      <tr>
                        <td className="p-2.5 font-medium">Lunch Starts</td>
                        <td className="p-2.5 text-primary font-semibold">Around 10:30 AM</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-medium">Peak Lunch Time</td>
                        <td className="p-2.5 text-muted-foreground">12:00 PM – 1:30 PM</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-muted-foreground">
                  Lunch is often the busiest period for locations near:
                </p>
                <ul className="text-xs text-muted-foreground space-y-1 pl-4 list-disc">
                  <li>Office buildings</li>
                  <li>Shopping centers</li>
                  <li>Business districts</li>
                  <li>College campuses</li>
                </ul>
                <p className="text-xs text-muted-foreground">
                  During peak lunch hours, popular menu items may have higher demand because many customers visit during their work or school breaks.
                </p>
              </div>

              <div className="p-5 rounded-xl border border-border/60 bg-muted/20 space-y-3">
                <h3 className="font-bold text-foreground text-lg">Panda Express Dinner Hours</h3>
                <p className="text-xs text-muted-foreground">
                  Dinner service continues after lunch and remains available until the restaurant closes.
                </p>
                <div className="overflow-x-auto rounded-lg border border-border/60">
                  <table className="w-full text-xs">
                    <thead className="bg-muted text-foreground">
                      <tr>
                        <th className="text-left p-2.5 font-semibold">Service</th>
                        <th className="text-left p-2.5 font-semibold">Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60 bg-background">
                      <tr>
                        <td className="p-2.5 font-medium">Dinner Starts</td>
                        <td className="p-2.5 text-primary font-semibold">Around 4:00 PM</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-medium">Peak Dinner Time</td>
                        <td className="p-2.5 text-muted-foreground">6:00 PM – 8:00 PM</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-medium">Closing Time</td>
                        <td className="p-2.5 text-foreground font-semibold">9:30 PM – 10:00 PM</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-muted-foreground">
                  Dinner is usually the busiest evening period, especially on Fridays and weekends.
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-2">
                  Best Time To Visit Panda Express
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-3">
                  If you want fresh food and shorter waiting times, consider visiting during non-peak hours.
                </p>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div className="p-3.5 rounded-xl bg-muted/20 border border-border/60">
                    <p className="font-semibold text-foreground mb-1">Less Busy Times:</p>
                    <ul className="text-xs sm:text-sm text-muted-foreground space-y-1">
                      <li>• 10:30 AM – 11:30 AM (before lunch rush)</li>
                      <li>• 2:00 PM – 4:30 PM (afternoon hours)</li>
                      <li>• 5:00 PM – 6:00 PM (before dinner rush)</li>
                    </ul>
                  </div>
                  <div className="p-3.5 rounded-xl bg-muted/20 border border-border/60">
                    <p className="font-semibold text-foreground mb-1">Busiest Times:</p>
                    <ul className="text-xs sm:text-sm text-muted-foreground space-y-1">
                      <li>• 12:00 PM – 1:30 PM (lunch rush)</li>
                      <li>• 6:00 PM – 8:00 PM (dinner rush)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-1">
                  Does Panda Express Have Different Lunch And Dinner Menus?
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-2">
                  No, Panda Express generally serves the same menu items throughout the day. Customers can order popular entrees, sides, appetizers, and meal combinations during both lunch and dinner hours.
                </p>
                <p className="text-xs text-muted-foreground">Menu availability may vary depending on: Restaurant location, Ingredient availability, Local operating conditions.</p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-1">
                  Does Panda Express Serve Food Until Closing Time?
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-2">
                  Most locations continue serving food until closing, but customers arriving very close to closing time may experience:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  <li>Limited availability of some menu items</li>
                  <li>Longer preparation times for certain dishes</li>
                  <li>Earlier cutoff times for delivery orders</li>
                </ul>
                <p className="text-sm font-medium text-foreground mt-2">
                  For the best selection, visiting earlier in the operating hours is recommended.
                </p>
              </div>
            </div>
          </div>

          {/* Panda Express Drive-Thru Hours & Pickup Availability */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Car className="h-5 w-5" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                Panda Express Drive-Thru Hours &amp; Pickup Availability
              </h2>
            </div>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Many Panda Express drive-thru locations provide a convenient way to order food without entering the restaurant. Drive-thru availability is usually offered at standalone locations and often follows the restaurant’s regular operating schedule, although some drive-thru windows may remain open slightly longer than the dining area.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Drive-thru hours can vary depending on the location, store type, and local operating policies.
            </p>

            {/* Drive-Thru Visual */}
            <div className="relative w-full aspect-[16/9] sm:aspect-[2/1] rounded-2xl overflow-hidden border border-border/60 shadow-soft">
              <Image
                src="/panda-express-drive-thru-hours.webp"
                alt="Panda Express Drive-Thru Hours and Pickup Window"
                fill
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-cover"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-2">
                  What Time Does Panda Express Drive-Thru Open?
                </h3>
                <p className="text-xs text-muted-foreground mb-3">
                  Most Panda Express drive-thru locations open when the restaurant begins daily operations.
                </p>
                <div className="overflow-x-auto rounded-xl border border-border/60">
                  <table className="w-full text-sm">
                    <thead className="bg-muted text-foreground">
                      <tr>
                        <th className="text-left p-3 font-semibold">Day</th>
                        <th className="text-left p-3 font-semibold">Opening Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60 bg-background">
                      <tr>
                        <td className="p-3 font-medium">Monday – Saturday</td>
                        <td className="p-3 text-primary font-semibold">Around 10:30 AM</td>
                      </tr>
                      <tr className="bg-muted/20">
                        <td className="p-3 font-medium">Sunday</td>
                        <td className="p-3 text-primary font-semibold">Around 11:00 AM</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Some locations may have different opening times depending on local conditions.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-2">
                  What Time Does Panda Express Drive-Thru Close?
                </h3>
                <p className="text-xs text-muted-foreground mb-3">
                  Drive-thru closing times are usually similar to restaurant closing hours, but some locations may continue serving drive-thru customers slightly later.
                </p>
                <div className="overflow-x-auto rounded-xl border border-border/60">
                  <table className="w-full text-sm">
                    <thead className="bg-muted text-foreground">
                      <tr>
                        <th className="text-left p-3 font-semibold">Day</th>
                        <th className="text-left p-3 font-semibold">Typical Drive-Thru Closing Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60 bg-background">
                      <tr>
                        <td className="p-3 font-medium">Monday – Thursday</td>
                        <td className="p-3 font-semibold">Around 10:00 PM</td>
                      </tr>
                      <tr className="bg-muted/20">
                        <td className="p-3 font-medium">Friday – Saturday</td>
                        <td className="p-3 font-semibold">Around 10:30 PM</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium">Sunday</td>
                        <td className="p-3 font-semibold">Around 9:00 PM</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Drive-thru hours depend on whether the specific Panda Express location offers this service.
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-1">
                  Panda Express Curbside Pickup Hours
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-2">
                  Some Panda Express locations offer curbside pickup through online ordering or the mobile app.
                </p>
                <p className="text-sm text-foreground font-medium">Typical curbside pickup availability:</p>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  <li>Starts: Around restaurant opening time</li>
                  <li>Ends: Before or around closing time</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-2">
                  Curbside service may stop earlier than the restaurant closing time to allow staff to complete final orders.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-2">
                  Does Every Panda Express Have A Drive-Thru?
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-3">
                  No, not every Panda Express location has a drive-thru.
                </p>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div className="p-3.5 rounded-xl bg-muted/20 border border-border/60">
                    <p className="font-semibold text-foreground mb-1">Drive-thru availability is more common at:</p>
                    <ul className="list-disc pl-5 space-y-1 text-muted-foreground text-xs sm:text-sm">
                      <li>Standalone restaurants</li>
                      <li>Suburban locations</li>
                      <li>Highway locations</li>
                    </ul>
                  </div>
                  <div className="p-3.5 rounded-xl bg-muted/20 border border-border/60">
                    <p className="font-semibold text-foreground mb-1">Locations that may not have drive-thru service include:</p>
                    <ul className="list-disc pl-5 space-y-1 text-muted-foreground text-xs sm:text-sm">
                      <li>Shopping mall food courts</li>
                      <li>Airport locations</li>
                      <li>Some urban locations</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-2">
                  Panda Express Drive-Thru vs Dining Room Hours
                </h3>
                <div className="overflow-x-auto rounded-xl border border-border/60">
                  <table className="w-full text-sm">
                    <thead className="bg-muted text-foreground">
                      <tr>
                        <th className="text-left p-3 font-semibold">Service Type</th>
                        <th className="text-left p-3 font-semibold">Typical Schedule</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60 bg-background">
                      <tr>
                        <td className="p-3 font-medium text-foreground">Dining Room</td>
                        <td className="p-3 text-muted-foreground">10:30 AM – 9:30/10:00 PM</td>
                      </tr>
                      <tr className="bg-muted/20">
                        <td className="p-3 font-medium text-foreground">Drive-Thru</td>
                        <td className="p-3 text-primary font-semibold">May stay open slightly later</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium text-foreground">Curbside Pickup</td>
                        <td className="p-3 text-muted-foreground">Usually follows restaurant hours</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-2">
                  Tips For Faster Panda Express Pickup
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-2">
                  To save time:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  <li>Order through the Panda Express app before arriving.</li>
                  <li>Avoid peak lunch and dinner rush periods.</li>
                  <li>Check your location’s pickup availability before ordering.</li>
                  <li>Confirm closing times on weekends and holidays.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Panda Express Delivery Hours & Online Ordering Times */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
                Panda Express Delivery Hours &amp; Online Ordering Times
              </h2>
            </div>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Panda Express delivery hours usually follow the restaurant’s normal operating schedule, but online ordering may stop before the official closing time. Delivery availability depends on the location, delivery platform, driver availability, and how much time is needed to prepare and complete the order.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Most customers can place delivery orders during regular business hours, but it is recommended to order earlier during busy periods to avoid delays or unavailable delivery slots.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-2">
                  What Time Does Panda Express Delivery Start?
                </h3>
                <p className="text-xs text-muted-foreground mb-3">
                  Panda Express delivery usually becomes available shortly after the restaurant opens.
                </p>
                <div className="overflow-x-auto rounded-xl border border-border/60">
                  <table className="w-full text-sm">
                    <thead className="bg-muted text-foreground">
                      <tr>
                        <th className="text-left p-3 font-semibold">Service</th>
                        <th className="text-left p-3 font-semibold">Starting Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60 bg-background">
                      <tr>
                        <td className="p-3 font-medium">Official Panda Express App/Website</td>
                        <td className="p-3 text-primary font-semibold">Around 10:30 AM</td>
                      </tr>
                      <tr className="bg-muted/20">
                        <td className="p-3 font-medium">Third-Party Delivery Apps</td>
                        <td className="p-3 text-primary font-semibold">Around 10:45 AM</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Delivery start times may vary depending on the restaurant location and delivery partner availability.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-2">
                  What Time Does Panda Express Delivery End?
                </h3>
                <p className="text-xs text-muted-foreground mb-3">
                  Delivery ordering usually ends before the restaurant closes to give staff and delivery drivers enough time to prepare final orders.
                </p>
                <div className="overflow-x-auto rounded-xl border border-border/60">
                  <table className="w-full text-sm">
                    <thead className="bg-muted text-foreground">
                      <tr>
                        <th className="text-left p-3 font-semibold">Delivery Method</th>
                        <th className="text-left p-3 font-semibold">Order Cutoff</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60 bg-background">
                      <tr>
                        <td className="p-3 font-medium">Panda Express App/Website</td>
                        <td className="p-3 font-semibold">30–45 minutes before closing</td>
                      </tr>
                      <tr className="bg-muted/20">
                        <td className="p-3 font-medium">Third-Party Apps</td>
                        <td className="p-3 font-semibold">Up to 1 hour before closing</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-2">
                  Does Panda Express Deliver Late At Night?
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-2">
                  Some Panda Express locations offer evening delivery, but late-night availability depends on:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  <li>Restaurant closing time</li>
                  <li>Delivery driver availability</li>
                  <li>Location</li>
                  <li>Third-party delivery service hours</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-2">
                  Locations in busy areas may offer delivery later than smaller or mall-based restaurants.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-2">
                  Panda Express Online Ordering Hours
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-2">
                  Online ordering is generally available during restaurant operating hours. Customers can order through:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  <li>Panda Express website</li>
                  <li>Panda Express mobile app</li>
                  <li>Delivery partners</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-2">
                  Online ordering may close earlier than the physical restaurant, especially near closing time.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-2">
                  Why Is Panda Express Delivery Showing Closed?
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-2">
                  Sometimes delivery apps may show a Panda Express location as unavailable even when the restaurant is still open. Common reasons include:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  <li>Delivery cutoff has passed</li>
                  <li>No drivers are available</li>
                  <li>The restaurant is handling high order volume</li>
                  <li>Certain menu items are unavailable</li>
                  <li>The location has stopped accepting online orders</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-2">
                  Tips For Faster Panda Express Delivery
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-2">
                  To receive your order smoothly:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  <li>Place orders before peak dinner hours.</li>
                  <li>Order earlier on weekends.</li>
                  <li>Confirm the restaurant location before checkout.</li>
                  <li>Check estimated delivery time before submitting your order.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground calculator-font mb-1">
                  Does Panda Express Offer Pickup Instead Of Delivery?
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                  Yes, many Panda Express locations offer pickup options through online ordering. Pickup can be faster than delivery because customers collect the order directly from the restaurant.
                </p>
              </div>
            </div>
          </div>

          {/* Why Panda Express Hours Change By Location */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
              Why Panda Express Hours Change By Location
            </h2>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Although many Panda Express locations follow a similar schedule, opening and closing times are not identical everywhere. Restaurant hours can change depending on the type of location, local regulations, customer traffic, and the operating environment.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Understanding why hours vary can help you find more accurate information before visiting your nearest Panda Express.
            </p>

            <div className="space-y-4 pt-2">
              <h3 className="text-xl font-bold text-foreground calculator-font">
                Factors That Affect Panda Express Hours
              </h3>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20 space-y-2">
                <h4 className="font-bold text-foreground">Shopping Mall Locations</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Panda Express restaurants located inside shopping malls usually follow the mall’s operating hours instead of the standard standalone restaurant schedule.
                </p>
                <p className="text-xs font-semibold text-foreground">Mall locations may:</p>
                <ul className="list-disc pl-5 text-xs sm:text-sm text-muted-foreground space-y-1">
                  <li>Open later than regular restaurants</li>
                  <li>Close earlier in the evening</li>
                  <li>Adjust hours during holidays</li>
                  <li>Follow special mall events or seasonal schedules</li>
                </ul>
              </div>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20 space-y-2">
                <h4 className="font-bold text-foreground">Airport Locations</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Airport Panda Express restaurants often operate differently because they depend on airport activity and passenger schedules.
                </p>
                <p className="text-xs font-semibold text-foreground">Airport locations may:</p>
                <ul className="list-disc pl-5 text-xs sm:text-sm text-muted-foreground space-y-1">
                  <li>Open earlier than standard restaurants</li>
                  <li>Stay open later based on terminal operations</li>
                  <li>Follow airport security and facility hours</li>
                </ul>
              </div>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20 space-y-2">
                <h4 className="font-bold text-foreground">University &amp; Campus Locations</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Panda Express restaurants located near universities or inside campus facilities may change their schedules based on:
                </p>
                <ul className="list-disc pl-5 text-xs sm:text-sm text-muted-foreground space-y-1">
                  <li>Academic semesters</li>
                  <li>Student activity levels</li>
                  <li>School holidays</li>
                  <li>Campus operating hours</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-2">
                  During breaks or summer periods, some locations may have reduced hours.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-border/60 bg-muted/20 space-y-2">
                <h4 className="font-bold text-foreground">Standalone Panda Express Restaurants</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Standalone locations usually have the most consistent operating hours.
                </p>
                <p className="text-xs font-semibold text-foreground">These locations often offer:</p>
                <ul className="list-disc pl-5 text-xs sm:text-sm text-muted-foreground space-y-1">
                  <li>Regular dining hours</li>
                  <li>Drive-thru service</li>
                  <li>Mobile pickup options</li>
                  <li>Longer evening availability</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-2">
                  Drive-thru locations may operate later than restaurants located inside malls or food courts.
                </p>
              </div>

              <div className="pt-2">
                <h4 className="font-bold text-foreground text-lg mb-2">Do Panda Express Hours Change During Holidays?</h4>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-2">
                  Yes, holiday schedules can be different from normal operating hours. Changes may happen because of:
                </p>
                <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                  <li>Employee holiday schedules</li>
                  <li>Reduced customer demand</li>
                  <li>Mall or airport holiday policies</li>
                  <li>Local management decisions</li>
                </ul>
                <p className="text-sm text-muted-foreground mt-2">
                  It is always recommended to check your specific location before visiting during major holidays.
                </p>
              </div>

              <div className="pt-2">
                <h4 className="font-bold text-foreground text-lg mb-2">Why Checking Local Hours Matters</h4>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-3">
                  Searching for general Panda Express hours gives an estimated schedule, but your nearest restaurant may have different times.
                </p>
                <p className="text-sm font-semibold text-foreground mb-2">For the most accurate information, check:</p>
                <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                  <li>Official Panda Express location finder</li>
                  <li>Panda Express mobile app</li>
                  <li>Google Maps</li>
                  <li>Direct restaurant phone number</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-2">
                  This ensures you get the correct opening time, closing time, and service availability for your location.
                </p>
              </div>
            </div>
          </div>

          {/* How To Find Panda Express Hours Near You */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
              How To Find Panda Express Hours Near You
            </h2>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Finding the correct Panda Express hours near you is important because restaurant schedules can vary by location. While general opening and closing times provide a good estimate, your nearest Panda Express may have different hours based on its location type, local conditions, and operating schedule.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              The easiest way to get accurate hours is to check the specific Panda Express restaurant you plan to visit.
            </p>

            <div className="space-y-4 pt-2">
              <h3 className="text-xl font-bold text-foreground calculator-font">
                Ways To Check Panda Express Hours Near You
              </h3>

              <div className="space-y-4">
                <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                  <h4 className="font-bold text-foreground text-base mb-1">
                    1. Use The Panda Express Location Finder
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                    The Panda Express location finder is one of the most reliable ways to check:
                  </p>
                  <ul className="list-disc pl-5 text-xs sm:text-sm text-muted-foreground space-y-1 mb-2">
                    <li>Restaurant address</li>
                    <li>Opening hours</li>
                    <li>Closing hours</li>
                    <li>Drive-thru availability</li>
                    <li>Pickup options</li>
                    <li>Contact details</li>
                  </ul>
                  <p className="text-xs text-muted-foreground">
                    Search for your city, state, or ZIP code to find nearby restaurants and their current schedules.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                  <h4 className="font-bold text-foreground text-base mb-1">
                    2. Check Google Maps
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                    Google Maps is another quick way to find local Panda Express hours. You can check:
                  </p>
                  <ul className="list-disc pl-5 text-xs sm:text-sm text-muted-foreground space-y-1 mb-2">
                    <li>Today’s opening status</li>
                    <li>Closing time</li>
                    <li>Busy hours</li>
                    <li>Customer updates</li>
                    <li>Restaurant directions</li>
                  </ul>
                  <p className="text-xs text-muted-foreground">
                    Always check recent updates because hours can change during holidays or special events.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                  <h4 className="font-bold text-foreground text-base mb-1">
                    3. Use The Panda Express Mobile App
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                    The Panda Express app allows customers to:
                  </p>
                  <ul className="list-disc pl-5 text-xs sm:text-sm text-muted-foreground space-y-1 mb-2">
                    <li>Find nearby locations</li>
                    <li>View restaurant hours</li>
                    <li>Place pickup orders</li>
                    <li>Check available services</li>
                  </ul>
                  <p className="text-xs text-muted-foreground">
                    It can be useful when you want to order food and confirm whether your nearest location is currently accepting orders.
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-border/60 bg-muted/20">
                  <h4 className="font-bold text-foreground text-base mb-1">
                    4. Call The Restaurant Directly
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                    Calling the restaurant is the best option when you need confirmation about:
                  </p>
                  <ul className="list-disc pl-5 text-xs sm:text-sm text-muted-foreground space-y-1 mb-2">
                    <li>Holiday hours</li>
                    <li>Temporary closures</li>
                    <li>Special schedules</li>
                    <li>Delivery availability</li>
                    <li>Drive-thru hours</li>
                  </ul>
                  <p className="text-xs text-muted-foreground">
                    A team member can provide the most current information for that specific location.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <h4 className="font-bold text-foreground text-lg mb-2">
                  Why Local Panda Express Hours Are Different
                </h4>
                <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-2">
                  Your nearest Panda Express hours may differ because of:
                </p>
                <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                  <li>Restaurant location</li>
                  <li>Mall or airport schedules</li>
                  <li>Local events</li>
                  <li>Holidays</li>
                  <li>Seasonal changes</li>
                  <li>Store operating policies</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-2">
                  For example, a standalone restaurant may stay open later than a Panda Express inside a shopping mall.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-primary/10 border border-primary/20 space-y-2">
                <h4 className="font-bold text-foreground text-base mb-2">
                  Tips Before Visiting Panda Express
                </h4>
                <p className="text-xs text-muted-foreground mb-2">Before heading to a Panda Express location:</p>
                <ul className="space-y-1.5 text-sm font-medium text-foreground">
                  <li>✅ Check today’s hours</li>
                  <li>✅ Confirm the restaurant is open</li>
                  <li>✅ Check if drive-thru is available</li>
                  <li>✅ Review holiday schedules</li>
                  <li>✅ Order online if pickup is available</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-2">
                  This helps avoid unnecessary waiting and ensures a smoother visit.
                </p>
              </div>
            </div>
          </div>

          {/* Frequently Asked Questions Section */}
          <section id="faqs" className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 calculator-font">
                <HelpCircle className="h-4 w-4" aria-hidden />
                21 Common Questions Answered
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground calculator-font">
                Frequently Asked Questions About Panda Express Hours
              </h2>
            </div>

            <div className="space-y-3">
              {PANDA_EXPRESS_HOURS_FAQS.map((item, i) => (
                <details
                  key={i}
                  className="group details-animate bg-background border border-border/60 rounded-xl px-5 transition-shadow hover:border-primary/40"
                >
                  <summary className="list-none cursor-pointer flex w-full items-center justify-between gap-3 text-left font-medium text-foreground py-4 calculator-font [&::-webkit-details-marker]:hidden">
                    <span className="font-semibold text-sm sm:text-base">{item.question}</span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 ease-out group-open:rotate-180"
                      aria-hidden
                    />
                  </summary>
                  <div className="pb-4 text-sm text-muted-foreground calculator-font leading-relaxed border-t border-border/40 pt-3">
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>
          </section>

          {/* Final Thoughts */}
          <div className="bg-card rounded-2xl border border-border/60 shadow-soft p-6 md:p-8 space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground calculator-font">
              Final Thoughts
            </h2>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Finding the correct Panda Express hours before visiting can make your dining experience easier and more convenient. While many locations follow a similar schedule, opening times, closing times, and available services can vary depending on the restaurant location, store type, and local operating conditions.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Whether you are planning a lunch visit, dinner order, drive-thru pickup, or delivery, checking the latest hours helps you avoid unnecessary waiting and ensures that your nearest Panda Express is available when you need it.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              For the most accurate information, always confirm your local restaurant’s schedule before visiting, especially during weekends, holidays, or special events. Understanding Panda Express opening hours and closing hours allows you to plan your meal around a time that works best for you.
            </p>
            <p className="text-muted-foreground leading-relaxed calculator-font text-base">
              Before you go, build your order with our{" "}
              <Link href="/" className="font-semibold text-primary hover:underline">Panda Express nutrition calculator</Link>, check{" "}
              <Link href="/blog/panda-express-menu-with-prices-2026" className="font-semibold text-primary hover:underline">menu prices and calories</Link>, or compare{" "}
              <Link href="/guides/panda-express-high-protein-meals" className="font-semibold text-primary hover:underline">high protein meals</Link>.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
