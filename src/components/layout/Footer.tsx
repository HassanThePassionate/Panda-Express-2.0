<<<<<<< HEAD
"use client";

import Link from "next/link";
=======
import { Calculator } from "lucide-react";
import { Link } from "react-router-dom";
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { scrollToFAQ } from "@/utils/scrollToFAQ";

export const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12 mt-auto">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                  width="30px"
                  height="30px"
                  viewBox="0 0 128 128"
                  aria-hidden="true"
                  role="img"
                  className="iconify iconify--noto"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <path d="M63.99 16.83c-11.4-.29-20.55 4.65-20.55 4.65S31.82 4.11 15.42 16.41c-16.89 12.67-.99 30.83-.99 30.83S2.91 61.36 3.88 79.34c1.04 19.28 11.26 42.02 61.38 41.18c50.12-.84 58.82-22.74 58.71-41.74c-.11-18.3-8.73-29-8.73-29s15.63-17.03 2.53-30.41s-28.02 4.65-28.02 4.65s-9.29-6.77-25.76-7.19z" fill="#4d4d4d" />
                  <path d="M63.47 20.51c-9.45 0-21.02 1.95-36.64 17.15S3.74 70.75 8.39 88.21s18.72 29.42 56.73 29s50.64-11.66 54.76-30.97c1.54-7.22.98-19.73-5.35-31.53c-8.3-15.49-26.96-34.2-51.06-34.2z" fill="#ffffff" />
                  <path d="M53.53 49.87c-7.77-4.74-15.86.28-21.96 8.54c-5.32 7.2-10.72 9.56-11.17 17.08c-.38 6.29 4.32 15.3 14.08 15.3c8.92 0 10.89-8.45 15.02-14.17c4.12-5.73 15.65-19.66 4.03-26.75z" fill="#4d4d4d" />
                  <path d="M72.49 51.56c-5.06 4.6-4.04 12.2-.28 16.99s6.09 7.46 7.7 10.42c2.11 3.89 9.61 18.31 21.68 8.82c12.29-9.67 3.03-21.47.19-24.4c-1.11-1.14-11.12-11.64-13.05-13.23c-2.49-2.07-9.02-5.17-16.24 1.4z" fill="#4d4d4d" />
                  <path d="M93.6 67.04c.32 4.99-1.41 9.29-5.82 9.67c-4.29.36-8.16-3.41-8.92-8.35c-.75-4.94 1.6-9.01 6.29-9.2c4.31-.17 8.08 2.06 8.45 7.88z" fill="#040301" />
                  <path d="M47.05 73.14c-2.36 3.51-7.43 4.3-11.17 1.5c-2.63-1.97-3.22-7.63-.84-11.73c2.51-4.33 7.62-4.94 11.43-2.24c3.02 2.15 3.87 7.59.58 12.47z" fill="#040301" />
                  <path d="M81.31 63.48c-1.07 2.6-.38 6.01 1.6 5.91c2.53-.12 1.69-2.25 2.53-3.28c.84-1.03 2.35-3.19.75-4.41c-2.01-1.55-4.22.18-4.88 1.78z" fill="#e0e0e0" />
                  <path d="M37.2 62.91c-1.77 2.8-1.39 5.24-.38 6.1c1.55 1.31 3.43-.52 4.65-2.77c1.22-2.25 2.77-4.18.89-5.58c-1.33-.99-4.04.47-5.16 2.25z" fill="#e0e0e0" />
                  <path d="M63.67 81.4c-5.63.07-12.29 3.85-12.39 5.73c-.09 1.88 2.82 4.04 4.79 5.54c1.47 1.12 4.69 2.91 4.41 3.85c-.28.94-2.45 1.99-4.79 2.25c-3.1.35-7.17-2.39-8.17-3.1c-1.2-.84-3.94.35-2.67 2.82c1.26 2.45 3.71 4.06 6.34 4.72c2.84.71 4.41.54 4.41.54s2.74 3.9 7.88 4.32c5.82.47 8.63-4.69 8.63-4.69s3.53.55 5.82-.28c3.1-1.13 4.29-3.12 5.07-4.69c.9-1.83-.33-4.42-3.28-2.53c-2.35 1.5-3.47 3.19-8.12 2.98c-2.88-.13-4.08-1.95-4.08-2.7s3.47-2.82 5.54-4.32c2.08-1.52 3.66-3.19 3.75-4.6c.09-1.43-5.73-5.93-13.14-5.84z" fill="#030200" />
                  <path d="M63.99 99.4s-1.36 1.71-1.92 2.09c-.56.38-2.44 1.43-2.44 1.43s1.44 1.61 3.31 1.83c3.59.42 5.07-1.62 5.07-1.62s-.82-.66-1.76-1.34c-.86-.62-2.26-2.39-2.26-2.39z" fill="#fda4a5" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold">Panda Nutrition</h3>
                <p className="text-xs text-background/60">Nutrition Calculator</p>
              </div>
            </div>

            <p className="text-sm text-background/70 max-w-sm mb-3">
              Free Panda Express nutrition calculator check calories, protein,
              carbs, fat, and allergen information for every Panda Express menu
              item. Data sourced from official Panda Express nutrition
              disclosures. Updated April 2026.
            </p>

            <div className="flex flex-wrap gap-2 mt-3">
              {[
                "Calorie Calculator",
                "Nutrition Facts",
                "Allergen Guide",
                "Macro Tracker",
                "Healthy Options",
              ].map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-1 rounded-full bg-background/10 text-background/50"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>
<<<<<<< HEAD
                <Link href="/" className="hover:text-background transition-colors">
=======
                <Link
                  to="/"
                  className="hover:text-background transition-colors"
                >
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817
                  Calculator
                </Link>
              </li>
              <li>
<<<<<<< HEAD
                <Link href="/panda-express-menu" className="hover:text-background transition-colors">
=======
                <Link
                  to="/panda-express-menu"
                  className="hover:text-background transition-colors"
                >
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817
                  Panda Express Menu
                </Link>
              </li>
              <li>
<<<<<<< HEAD
                <Link href="/panda-express-allergen-menu" className="hover:text-background transition-colors">
=======
                <Link
                  to="/panda-express-allergen-menu"
                  className="hover:text-background transition-colors"
                >
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817
                  Allergen Info
                </Link>
              </li>
              <li>
<<<<<<< HEAD
                <Link href="/guides/lowest-calorie-panda-express-items" className="hover:text-background transition-colors">
                  Lowest Calorie Items
                </Link>
              </li>
              <li>
                <Link href="/guides/panda-express-high-protein-meals" className="hover:text-background transition-colors">
                  High Protein Meals
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-background transition-colors">
=======
                <Link
                  to="/about"
                  className="hover:text-background transition-colors"
                >
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817
                  About Us
                </Link>
              </li>
              <li>
<<<<<<< HEAD
                <Link href="/contact" className="hover:text-background transition-colors">
=======
                <Link
                  to="/contact"
                  className="hover:text-background transition-colors"
                >
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817
                  Contact
                </Link>
              </li>
              <li>
<<<<<<< HEAD
                <Link href="/#faq" onClick={scrollToFAQ} className="hover:text-background transition-colors">
=======
                <Link
                  to="/#faq"
                  onClick={scrollToFAQ}
                  className="hover:text-background transition-colors"
                >
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>
<<<<<<< HEAD
                <Link href="/terms" className="hover:text-background transition-colors">
=======
                <Link
                  to="/terms"
                  className="hover:text-background transition-colors"
                >
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817
                  Terms & Conditions
                </Link>
              </li>
              <li>
<<<<<<< HEAD
                <Link href="/privacy" className="hover:text-background transition-colors">
=======
                <Link
                  to="/privacy"
                  className="hover:text-background transition-colors"
                >
>>>>>>> e837f73e4658d43e0ac642248ea23375e8724817
                  Privacy Policy
                </Link>
              </li>
            </ul>

            <div className="mt-6">
              <h4 className="font-semibold mb-2 text-sm">Data Source</h4>
              <p className="text-xs text-background/50 max-w-[180px]">
                Nutrition data sourced from official Panda Express disclosures.
                Always verify with restaurant staff for the most current
                information.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-8 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <p className="text-sm text-background/50">
                © {new Date().getFullYear()} Panda Express Nutrition Calculator.
                All rights reserved.
              </p>
              <p className="text-xs text-background/30">
                Not affiliated with Panda Express or Panda Restaurant Group, Inc.
              </p>
            </div>

            <div className="flex items-center gap-3 md:gap-4 flex-wrap justify-center sm:justify-end">

              {/* ✅ FIXED — <a> opening tags restored on all 4 social links */}
              <a
                href="https://www.facebook.com/people/Panda-Express-Nutrition/61586000114081/"
                target="_blank"
                rel="noopener noreferrer me"
                className="group relative w-11 h-11 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                aria-label="Panda Express Nutrition Calculator on Facebook"
              >
                <Facebook className="h-5 w-5 md:h-6 md:w-6 group-hover:scale-110 transition-transform duration-300" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </a>

              <a
                href="https://www.instagram.com/pandaexpresscalculator/"
                target="_blank"
                rel="noopener noreferrer me"
                className="group relative w-11 h-11 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-pink-500 via-purple-500 to-orange-500 hover:from-pink-400 hover:via-purple-400 hover:to-orange-400 flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                aria-label="Panda Express Nutrition Calculator on Instagram"
              >
                <Instagram className="h-5 w-5 md:h-6 md:w-6 group-hover:scale-110 transition-transform duration-300" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </a>

              <a
                href="https://www.linkedin.com/in/panda-express-calculator-b69b49377"
                target="_blank"
                rel="noopener noreferrer me"
                className="group relative w-11 h-11 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-blue-700 to-blue-800 hover:from-blue-600 hover:to-blue-700 flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                aria-label="Panda Express Nutrition Calculator on LinkedIn"
              >
                <Linkedin className="h-5 w-5 md:h-6 md:w-6 group-hover:scale-110 transition-transform duration-300" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </a>

              <a
                href="https://www.pinterest.com/pandaexpresscalculator/"
                target="_blank"
                rel="noopener noreferrer me"
                className="group relative w-11 h-11 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                aria-label="Panda Express Nutrition Calculator on Pinterest"
              >
                <svg
                  className="h-5 w-5 md:h-6 md:w-6 group-hover:scale-110 transition-transform duration-300"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 19c-.721 0-1.418-.109-2.076-.312.286-.465.713-1.227.871-1.878.093-.35.56-2.31.56-2.31s-.143-.286-.143-.708c0-.667.386-1.167.867-1.167.409 0 .607.307.607.756 0 .409-.26 1.02-.394 1.586-.112.476.239.866.71.866.852 0 1.438-1.078 1.438-2.357 0-.98-.7-1.667-1.701-1.667-1.158 0-1.838.87-1.838 1.77 0 .68.262 1.14.262 1.14l-1.05 4.436c-.25 1.01-.037 2.246-.018 2.37.01.062.14.076.198.03.09-.07 1.245-1.54 1.638-2.06.105-.13.6-.74.6-.74.296.57 1.16 1.07 2.08 1.07 2.74 0 4.59-2.85 4.59-6.66 0-2.9-2.09-5.23-5.05-5.23-3.44 0-5.46 2.58-5.46 5.25 0 1.01.39 1.91 1.02 2.52.11.13.126.24.094.37-.09.38-.29 1.21-.33 1.38-.053.22-.174.27-.402.16-1.5-.7-2.436-2.89-2.436-4.65 0-3.78 2.75-7.25 7.93-7.25 4.16 0 7.4 2.96 7.4 6.91 0 4.14-2.61 7.46-6.23 7.46-1.22 0-2.36-.63-2.75-1.74l-.75 2.85c-.27 1.04-1 2.35-1.49 3.14 1.13.35 2.33.54 3.57.54 6.627 0 12-5.373 12-12S18.627 0 12 0z" />
                </svg>
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </a>
            </div>
          </div>

          <p className="text-xs text-background/25 text-center mt-6 max-w-2xl mx-auto">
            Panda Express Nutrition Calculator provides calorie counts, macro
            breakdowns, and allergen information for Panda Express menu items
            including Orange Chicken, Beijing Beef, Chow Mein, Fried Rice, and
            all entrees, sides, and appetizers. Independent tool not
            affiliated with Panda Restaurant Group, Inc.
          </p>
        </div>
      </div>
    </footer>
  );
};