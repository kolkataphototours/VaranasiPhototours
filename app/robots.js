import { site } from "@/data/site";

export const dynamic = "force-static";

// The search bots of Google, Bing and the AI assistants. "*" already lets them in.
// They are named so that a later rule for "*" can't shut them out by accident.
const SEARCH_BOTS = [
  "Googlebot", "Googlebot-Image", "Bingbot", "Applebot",
  "OAI-SearchBot", "ChatGPT-User", // ChatGPT
  "Claude-SearchBot", "Claude-User", // Claude
  "PerplexityBot", "Perplexity-User",
];

export default function robots() {
  return {
    rules: [{ userAgent: SEARCH_BOTS, allow: "/" }, { userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
