"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { scrollToFAQ } from "@/utils/scrollToFAQ";
import {
  PANDA_EXPRESS_NUTRITION_LINKS,
  NUTRITION_TOOLS_LINKS,
  GUIDES_INFORMATION_LINKS,
  TRUST_LINKS,
} from "@/lib/site-config";

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

export const Footer = () => {
  const adRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    try {
      if (
        adRef.current &&
        !adRef.current.getAttribute("data-adsbygoogle-status") &&
        adRef.current.children.length === 0
      ) {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } catch {
      // Ignore if AdSense was already pushed or element is already filled
    }
  }, []);

  return (
    <footer className="bg-foreground text-background py-12 pb-28 lg:pb-12 mt-auto" role="contentinfo">
      <div className="container">
        <div className="mb-8">
          <ins
            ref={adRef}
            className="adsbygoogle"
            style={{ display: "block" }}
            data-ad-client="ca-pub-6381696598176699"
            data-ad-slot="5893520075"
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {/* Brand info */}
          <div className="sm:col-span-2 md:col-span-3 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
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
                  <path d="M63.67 81.4c-5.63.07-12.29 3.85-12.39 5.73c-.09 1.88 2.82 4.04 4.79 5.54c1.47 1.12 4.69 2.91 4.41 3.85c-.28.94-2.45 1.99-4.79 2.25c-3.1.35-7.17-2.39-8.17-3.1c-1.2-.84-3.94.35-2.67 2.82c1.26 2.45 3.71 4.06 6.34 4.72c2.84.71 4.41.54 4.41.54s2.74 3.9 7.88 4.32c5.82.47 8.63-4.69 8.63-4.69s3.53.55 5.82-.28c3.1-1.13 4.29-3.12 5.07-4.69c.9-1.83-.33-4.42-3.28-2.53c-2.35 1.5-3.47 3.19-8.12 2.98c-2.88-.13-4.08-1.95-4.08-2.7s3.47-2.82 5.54-4.32c2.08-1.52 3.66-3.19 3.75-4.6c.09-1.43-5.73-5.93-13.14-5.84z" fill="#030200" />
                  <path d="M63.99 99.4s-1.36 1.71-1.92 2.09c-.56.38-2.44 1.43-2.44 1.43s1.44 1.61 3.31 1.83c3.59.42 5.07-1.62 5.07-1.62s-.82-.66-1.76-1.34c-.86-.62-2.26-2.39-2.26-2.39z" fill="#fda4a5" />
                </svg>
              </div>
              <div>
                <p className="text-base font-bold leading-tight">
                  Panda Express Nutrition Calculator
                </p>
              </div>
            </div>

            <p className="text-sm text-background/80 max-w-sm mb-3 leading-relaxed">
              Build your meal and check calories, protein, carbs, fat, sugar,
              sodium, and listed allergen information in one place.
            </p>
            <p className="text-xs text-background/60 leading-relaxed mb-4">
              Independent website. Not affiliated with Panda Express or Panda Restaurant Group.
            </p>

            <div className="space-y-1 text-sm text-background/80">
              <Link href="/search" className="block hover:text-background transition-colors">
                Search articles
              </Link>
              <Link
                href="/#faq"
                onClick={scrollToFAQ}
                className="block hover:text-background transition-colors"
              >
                FAQs
              </Link>
            </div>
          </div>

          {/* Group 1 — Panda Express Nutrition */}
          <div>
            <h2 className="font-semibold mb-4 text-sm uppercase tracking-wide">
              Panda Express Nutrition
            </h2>
            <ul className="space-y-2 text-sm text-background/80">
              {PANDA_EXPRESS_NUTRITION_LINKS.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className="hover:text-background transition-colors">
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Group 2 — Nutrition Tools */}
          <div>
            <h2 className="font-semibold mb-4 text-sm uppercase tracking-wide">
              Nutrition Tools
            </h2>
            <ul className="space-y-2 text-sm text-background/80">
              {NUTRITION_TOOLS_LINKS.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className="hover:text-background transition-colors">
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Group 3 — Guides & Information */}
          <div>
            <h2 className="font-semibold mb-4 text-sm uppercase tracking-wide">
              Guides & Info
            </h2>
            <ul className="space-y-2 text-sm text-background/80">
              {GUIDES_INFORMATION_LINKS.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className="hover:text-background transition-colors">
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Trust & Legal */}
          <div>
            <h2 className="font-semibold mb-4 text-sm uppercase tracking-wide">
              Trust & Legal
            </h2>
            <ul className="space-y-2 text-sm text-background/80">
              {TRUST_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-background transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/sitemap.xml" className="hover:text-background transition-colors">
                  Sitemap
                </Link>
              </li>
            </ul>

            <p className="text-xs text-background/75 mt-6 leading-relaxed">
              Nutrition information is based on published Panda Express disclosures. Menu items, recipes, serving sizes, and nutrition values may change. Verify current information directly with Panda Express when needed.
            </p>
          </div>
        </div>

        <div className="border-t border-background/10 mt-8 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-col gap-1 text-center sm:text-left">
              <p className="text-sm text-background/80">
                © {new Date().getFullYear()} Panda Express Nutrition Calculator.
                All rights reserved.
              </p>
              <p className="text-xs text-background/70">
                Not affiliated with Panda Express or Panda Restaurant Group, Inc.
              </p>
            </div>

            <div className="flex items-center gap-3 md:gap-4 flex-wrap justify-center sm:justify-end">
              <a
                href="https://www.facebook.com/people/Panda-Express-Nutrition/61586000114081/"
                target="_blank"
                rel="noopener noreferrer me"
                className="group relative w-11 h-11 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                aria-label="Panda Express Nutrition Calculator on Facebook"
              >
                <Facebook className="h-5 w-5 md:h-6 md:w-6 group-hover:scale-110 transition-transform duration-300" />
              </a>

              <a
                href="https://www.instagram.com/pandaexpresscalculator/"
                target="_blank"
                rel="noopener noreferrer me"
                className="group relative w-11 h-11 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-pink-500 via-purple-500 to-orange-500 hover:from-pink-400 hover:via-purple-400 hover:to-orange-400 flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                aria-label="Panda Express Nutrition Calculator on Instagram"
              >
                <Instagram className="h-5 w-5 md:h-6 md:w-6 group-hover:scale-110 transition-transform duration-300" />
              </a>

              <a
                href="https://www.linkedin.com/in/panda-express-calculator-b69b49377"
                target="_blank"
                rel="noopener noreferrer me"
                className="group relative w-11 h-11 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-blue-700 to-blue-800 hover:from-blue-600 hover:to-blue-700 flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                aria-label="Panda Express Nutrition Calculator on LinkedIn"
              >
                <Linkedin className="h-5 w-5 md:h-6 md:w-6 group-hover:scale-110 transition-transform duration-300" />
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
                  aria-hidden="true"
                >
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 19c-.721 0-1.418-.109-2.076-.312.286-.465.713-1.227.871-1.878.093-.35.56-2.31.56-2.31s-.143-.286-.143-.708c0-.667.386-1.167.867-1.167.409 0 .607.307.607.756 0 .409-.26 1.02-.394 1.586-.112.476.239.866.71.866.852 0 1.438-1.078 1.438-2.357 0-.98-.7-1.667-1.701-1.667-1.158 0-1.838.87-1.838 1.77 0 .68.262 1.14.262 1.14l-1.05 4.436c-.25 1.01-.037 2.246-.018 2.37.01.062.14.076.198.03.09-.07 1.245-1.54 1.638-2.06.105-.13.6-.74.6-.74.296.57 1.16 1.07 2.08 1.07 2.74 0 4.59-2.85 4.59-6.66 0-2.9-2.09-5.23-5.05-5.23-3.44 0-5.46 2.58-5.46 5.25 0 1.01.39 1.91 1.02 2.52.11.13.126.24.094.37-.09.38-.29 1.21-.33 1.38-.053.22-.174.27-.402.16-1.5-.7-2.436-2.89-2.436-4.65 0-3.78 2.75-7.25 7.93-7.25 4.16 0 7.4 2.96 7.4 6.91 0 4.14-2.61 7.46-6.23 7.46-1.22 0-2.36-.63-2.75-1.74l-.75 2.85c-.27 1.04-1 2.35-1.49 3.14 1.13.35 2.33.54 3.57.54 6.627 0 12-5.373 12-12S18.627 0 12 0z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
