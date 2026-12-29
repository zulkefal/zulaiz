import type { MetadataRoute } from "next";
import { featuredServices, site } from "@/lib/site";
import { canonicalPath } from "@/lib/seo";

/* Emitted as a file at build time, since the site is a static export. */
export const dynamic = "force-static";

/*
  The date each page's content last really changed: its title, description,
  body text or images, not the header or footer. Worked out on 2026-12-29 by
  building every commit since September and comparing the pages. Update a
  page's date here when you change what it says.
*/
const lastModified: Record<string, string> = {
  "": "2026-12-29",
  "/services": "2026-12-27",
  "/pricing": "2026-11-28",
  "/about": "2026-12-27",
  "/contact": "2026-12-27",
  "/services/linkedin-outreach": "2026-12-27",
  "/services/appointment-setting": "2026-12-27",
  "/services/prospect-lists": "2026-12-27",
  "/services/ecommerce-support": "2026-12-24",
  "/services/wismo": "2026-12-24",
  "/services/email-support": "2026-12-24",
  "/services/live-chat": "2026-12-27",
  "/services/guest-communication": "2026-12-24",
  "/services/student-support": "2026-12-22",
  "/services/ecommerce-virtual-assistant": "2026-12-24",
  "/services/virtual-assistance": "2026-12-24",
  "/services/notary-support": "2026-12-22",
  "/services/real-estate-support": "2026-12-22",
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
    lastmod is set by hand from the dates above. new Date() here would mean
    the build time, so every page would claim to change on every deploy, and
    Google ignores a lastmod that always moves.
  */
  return routes.map((route) => ({
    url: `${site.url}${canonicalPath(route)}`,
    ...(lastModified[route] ? { lastModified: lastModified[route] } : {}),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
