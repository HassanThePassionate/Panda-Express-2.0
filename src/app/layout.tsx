import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { Providers } from "@/components/Providers";
import Script from "next/script";
import { defaultMetadata } from "@/lib/seo/metadata";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
  preload: false,
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  ...defaultMetadata,
  title: {
    default:
      "Panda Express Nutrition Calculator 2026 | Calories & Nutrition Facts",
    template: "%s | Panda Express Nutrition Calculator",
  },
  description:
    "Use the Panda Express Nutrition Calculator 2026 to check calories, nutrition facts, and meal details to make smarter food choices easily.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    ...defaultMetadata.openGraph,
  },
  twitter: {
    ...defaultMetadata.twitter,
  },
};

// ✅ ADD: All JSON-LD schemas for AEO
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Panda Express Nutrition Calculator",
  url: "https://pandaexpressnutritioncalcu.com",
  description:
    "Calculate calories, macros, and full nutrition facts for every Panda Express menu item. Updated 2026.",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate:
        "https://pandaexpressnutritioncalcu.com/search?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Panda Express Nutrition Calculator",
  url: "https://pandaexpressnutritioncalcu.com",
  email: "contact@pandaexpressnutritioncalcu.com",
  description:
    "A free nutrition calculator tool for Panda Express menu items, providing accurate calorie counts and macro breakdowns sourced from official Panda Express nutrition data.",
  sameAs: [
    "https://www.facebook.com/people/Panda-Express-Nutrition/61586000114081/",
    "https://www.instagram.com/pandaexpresscalculator/",
    "https://www.linkedin.com/in/panda-express-calculator-b69b49377",
    "https://www.pinterest.com/pandaexpresscalculator/",
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Panda Express Nutrition Calculator",
  url: "https://pandaexpressnutritioncalcu.com",
  applicationCategory: "HealthApplication",
  operatingSystem: "All",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  description:
    "Free online tool to calculate Panda Express nutrition facts including calories, fat, carbs, protein, and sodium for any menu item or full meal combination.",
  featureList: [
    "Panda Express calorie calculator",
    "Full nutrition facts per menu item",
    "Allergen information",
    "Meal combination builder",
    "Macro tracking support",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        {/* ✅ ADD: Inject all JSON-LD schemas */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(webAppSchema),
          }}
        />
      </head>
      <body className={`${inter.variable} ${poppins.variable} min-h-screen antialiased font-sans bg-background text-foreground`}>
        <Providers>{children}</Providers>
        {/* Deferred third parties: AdSense after interactive, GA lazy */}
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6381696598176699"
          strategy="afterInteractive"
          crossOrigin="anonymous"
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-17FSKKJ5WK"
          strategy="lazyOnload"
        />
        <Script id="gtag-init" strategy="lazyOnload">
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-17FSKKJ5WK');`}
        </Script>
      </body>
    </html>
  );
}
