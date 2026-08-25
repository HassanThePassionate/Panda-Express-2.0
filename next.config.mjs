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
        value: "camera=(), microphone=(), geolocation=()",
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
          "default-src 'self'",
          // Scripts: Google AdSense, GTM, Analytics, Funding Choices, Ad Traffic Quality
          "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://*.googlesyndication.com https://*.googletagmanager.com https://*.google-analytics.com https://*.googleadservices.com https://*.doubleclick.net https://*.google.com https://*.adtrafficquality.google https://fundingchoicesmessages.google.com",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          // Images: AdSense, Analytics, DoubleClick
          "img-src 'self' data: blob: https://cdn.sanity.io https://api.producthunt.com https://*.googlesyndication.com https://*.doubleclick.net https://*.google-analytics.com https://*.google.com https://*.googleadservices.com https://*.gstatic.com",
          "font-src 'self' data: https://fonts.gstatic.com",
          "media-src 'self'",
          // Connect: Analytics beacons, AdSense config, Ad Traffic Quality
          "connect-src 'self' https://cdn.sanity.io https://*.sanity.io https://*.api.sanity.io https://formspree.io https://*.google-analytics.com https://analytics.google.com https://*.doubleclick.net https://*.googlesyndication.com https://*.googleadservices.com https://*.adtrafficquality.google https://fundingchoicesmessages.google.com",
          // Frames: AdSense ad iframes, YouTube, Vimeo
          "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://player.vimeo.com https://*.doubleclick.net https://*.googlesyndication.com https://*.google.com",
          "frame-ancestors 'self'",
          "base-uri 'self'",
          "form-action 'self' https://formspree.io",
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
