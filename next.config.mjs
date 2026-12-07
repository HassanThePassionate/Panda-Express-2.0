/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "date-fns"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/locations", destination: "/", permanent: true },
      { source: "/locations/:path*", destination: "/", permanent: true },
      { source: "/editorial-policy", destination: "/data-sources", permanent: true },
      { source: "/calorie-calculator", destination: "/", permanent: true },
      { source: "/nutrition-calculator", destination: "/", permanent: true },
      { source: "/calorie-deficit-calculator", destination: "/macro-calculator", permanent: true },
      {
        source: "/blog/panda-express-chicken-menu-prices",
        destination: "/panda-express-menu",
        permanent: true,
      },
      {
        source: "/guides/panda-express-cub-meal-calculator",
        destination: "/panda-express-cub-meal-calculator",
        permanent: true,
      },
      { source: "/foods/chicken-breast", destination: "/blog/chicken-breast-calories-and-protein-guide-nutrition-facts-benefits-and-serving-sizes", permanent: false },
      { source: "/foods/egg", destination: "/protein-calculator?food=whole-egg-large", permanent: false },
      { source: "/panda-express-hours-today", destination: "/panda-express-hours", permanent: true },
      { source: "/guides/panda-express-hours", destination: "/panda-express-hours", permanent: true },
      { source: "/guides/low-calories-options", destination: "/guides/lowest-calorie-panda-express-items", permanent: true },
      { source: "/guides/high-proteins-meals", destination: "/guides/panda-express-high-protein-meals", permanent: true },
      { source: "/guides/panda-express-healthy-options", destination: "/guides/healthy-ordering-guide", permanent: true },
    ];
  },
  async headers() {
    const security = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-DNS-Prefetch-Control", value: "on" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(), unload=()",
      },
      {
        key: "Strict-Transport-Security",
        value: "max-age=63072000; includeSubDomains; preload",
      },
      {
        key: "Cross-Origin-Opener-Policy",
        value: "same-origin-allow-popups",
      },
      {
        key: "Content-Security-Policy",
        value: [
          "default-src 'self' https: data: blob: 'unsafe-inline' 'unsafe-eval'",
          "script-src 'self' https: 'unsafe-inline' 'unsafe-eval'",
          "style-src 'self' https: 'unsafe-inline'",
          "img-src 'self' https: data: blob:",
          "font-src 'self' https: data:",
          "media-src 'self' https: blob:",
          "connect-src 'self' https: wss:",
          "frame-src 'self' https:",
          "frame-ancestors 'self'",
          "base-uri 'self'",
          "form-action 'self' https:",
        ].join("; "),
      },
    ];

    return [
      {
        source: "/:path*",
        headers: security,
      },
      {
        source: "/robots.txt",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, must-revalidate",
          },
        ],
      },
      {
        source: "/sitemap.xml",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, must-revalidate",
          },
        ],
      },
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|gif|ico|mp4|webm|woff|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
