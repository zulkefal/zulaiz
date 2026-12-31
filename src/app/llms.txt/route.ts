import { featuredServices, site } from "@/lib/site";
import { postPath, publishedPosts } from "@/lib/blog";
import { canonicalPath } from "@/lib/seo";

/* Written to out/llms.txt at build time, since the site is a static export. */
export const dynamic = "force-static";

/*
  A plain-text summary of the site for AI assistants (llmstxt.org). The
  first block is fixed copy; the rest is built from the real service list,
  so it never links to a page that does not exist.
*/
const url = (path: string) => `${site.url}${canonicalPath(path)}`;

const lead = [
  {
    label: "B2B appointment setting services",
    path: "/services/appointment-setting",
    text: "Outsourced appointment setting by LinkedIn and email, meetings booked into your calendar. Appointment setting is $7 per hour.",
  },
  {
    label: "LinkedIn outreach services",
    path: "/services/linkedin-outreach",
    text: "Personal connection requests and messages sent by hand from your profile. LinkedIn outreach is $7 per hour.",
  },
  {
    label: "All services",
    path: "/services",
    text: "Outreach, appointment setting, prospect lists, customer support and virtual assistance.",
  },
];

export function GET() {
  const listed = new Set(lead.map((item) => canonicalPath(item.path)));
  const rest = featuredServices.filter((s) => !listed.has(canonicalPath(s.href)));
  const outreach = rest.filter((s) => s.market === "outreach");
  const other = rest.filter((s) => s.market !== "outreach");
  const line = (label: string, path: string, text: string) => `- [${label}](${url(path)}): ${text}`;

  const body = [
    "# Zulaiz",
    "",
    "> Zulaiz is a LinkedIn lead generation agency for B2B companies. Manual LinkedIn outreach, B2B appointment setting and hand-researched prospect lists, sent by hand with no bots and no cold calling. Start with 5 free leads. LinkedIn outreach and appointment setting are $7 per hour.",
    "",
    "## Services",
    "",
    ...lead.map((item) => line(item.label, item.path, item.text)),
    ...outreach.map((s) => line(s.name, s.href, s.metaDescription ?? s.summary)),
    "",
    "## Other services",
    "",
    ...other.map((s) => line(s.name, s.href, s.metaDescription ?? s.summary)),
    "",
    ...(publishedPosts().length
      ? [
          "## Guides",
          "",
          ...publishedPosts().map((post) => line(post.title, postPath(post), post.summary)),
          "",
        ]
      : []),
    "## Company",
    "",
    line("About Zulaiz", "/about", "Who we are and how we work."),
    line("Contact", "/contact", "Ask for 5 free leads, or a written quote at $7 per hour."),
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
