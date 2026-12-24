import type { MetadataRoute } from "next";
import { featuredServices, site } from "@/lib/site";
import { canonicalPath } from "@/lib/seo";

/* Emitted as a file at build time, since the site is a static export. */
export const dynamic = "force-static";

const lastModified: Record<string, string> = {
  "/about": "2026-12-24",
  "": "2026-12-24",
  "/services/appointment-setting": "2026-12-24",
  "/services/linkedin-outreach": "2026-12-24",
  "/services/prospect-lists": "2026-12-24",
  "/services/ecommerce-support": "2026-12-24",
  "/services/wismo": "2026-12-24",
  "/services/email-support": "2026-12-24",
  "/services/live-chat": "2026-12-24",
  "/services/guest-communication": "2026-12-24",
  "/services/virtual-assistance": "2026-12-24",
  "/services/ecommerce-virtual-assistant": "2026-12-24",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/services",
    "/pricing",
    "/about",
    "/contact",
    ...featuredServices.map((s) => `/services/${s.slug}`),
  ];

  /*
    Trailing slashes matter here. With trailingSlash: true every one of these
    paths 301s to its slashed form, and a sitemap full of redirects is a
    sitemap Google will not index.
  */
  /*
    lastmod is set by hand, only for pages whose content really changed on
    that date. new Date() here would mean the build time, so every page would
    claim to change on every deploy, and Google ignores a lastmod that always
    moves. Update the date here when you change a page's copy.
  */
  return routes.map((route) => ({
    url: `${site.url}${canonicalPath(route)}`,
    ...(lastModified[route] ? { lastModified: lastModified[route] } : {}),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
