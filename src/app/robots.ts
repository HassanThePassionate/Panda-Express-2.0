const BASE_URL = "https://pandaexpressnutritioncalcu.com";

/** Paths closed to all crawlers (private / app internals). */
const DISALLOW = ["/api/", "/_next/", "/admin/", "/thank-you"];

/** Explicit allow for major AI / LLM crawlers and search bots. */
const AI_USER_AGENTS = [
  // OpenAI
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  // Anthropic
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  // Google AI
  "Google-Extended",
  "GoogleOther",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Meta
  "meta-externalagent",
  "FacebookBot",
  // Apple
  "Applebot",
  "Applebot-Extended",
  // Microsoft
  "bingbot",
  "msnbot",
  // Others commonly used for AI / training / answer engines
  "CCBot",
  "cohere-ai",
  "Diffbot",
  "Bytespider",
  "Amazonbot",
  "YouBot",
  "DuckAssistBot",
  "AI2Bot",
  "ImagesiftBot",
  "omgili",
  "PetalBot",
] as const;

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/llms.txt"],
        disallow: DISALLOW,
      },
      ...AI_USER_AGENTS.map((userAgent) => ({
        userAgent,
        allow: ["/", "/llms.txt"],
        disallow: DISALLOW,
      })),
    ],
    sitemap: [`${BASE_URL}/sitemap.xml`],
    host: BASE_URL,
  };
}
