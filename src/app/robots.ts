import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/* Emitted as a file at build time, since the site is a static export. */
export const dynamic = "force-static";

/*
  Everything a person can visit stays crawlable, including /_next/ assets:
  Google needs the CSS and JavaScript to render the pages.

  The one thing blocked is the React Server Component payloads. The static
  export writes a set of .txt files next to every page (index.txt,
  __next._tree.txt and similar, 85 of them). They are fetched by the
  client router, not read by people, and Google can find them and report
  them as crawled-but-not-indexed URLs. robots.txt itself is always read
  regardless of this rule.

  Privacy and Terms are not blocked here on purpose: they carry a noindex
  meta tag, and Google can only see that tag if it is allowed to crawl them.
*/
/*
  AI crawlers are named so the allow is explicit, with the same rules as
  everyone else. A crawler that matches a named group ignores the "*" group,
  so the .txt block is repeated for them.

  /llms.txt is allowed by name: it is the one .txt file meant to be read,
  and the longer matching rule wins over /*.txt$.
*/
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
];

const rules = { allow: ["/", "/llms.txt"], disallow: ["/*.txt$"] };

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", ...rules },
      { userAgent: aiCrawlers, ...rules },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
