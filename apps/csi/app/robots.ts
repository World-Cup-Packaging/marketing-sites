import type { MetadataRoute } from "next";
import { site } from "@/site.config";
import { indexable } from "@/lib/seo";

// AI assistants that answer questions from the web (ChatGPT, Claude, Perplexity, Google's
// Gemini, Bing Copilot, Apple). Named so it's clear they're welcome to read CSI's public pages.
const aiCrawlers = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Google-Extended", "Applebot-Extended", "Bingbot"];

export default function robots(): MetadataRoute.Robots {
  // Preview copies and the temporary vercel.app address stay out of search (see lib/seo.ts).
  if (!indexable()) return { rules: [{ userAgent: "*", disallow: "/" }] };
  const keepOut = ["/login", "/api/"];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: keepOut },
      { userAgent: aiCrawlers, allow: "/", disallow: keepOut },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
