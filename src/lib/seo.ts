import type { Metadata } from "next";

/*
  next.config.ts sets trailingSlash: true, so the canonical form of every URL
  on this site ends in a slash. Anything that emits a URL has to agree with
  that, or it points at a 301 instead of at the page.
*/
export function canonicalPath(path: string) {
  if (path === "" || path === "/") return "/";
  const trimmed = `/${path.replace(/^\/+|\/+$/g, "")}`;
  return `${trimmed}/`;
}

/*
  Builds page metadata with a canonical URL and a matching og:url.

  Without this, Next inherits openGraph.url from the root layout, so every page
  on the site declared the homepage as its Open Graph URL, and no page emitted
  a rel="canonical" at all. Paths are relative: Next resolves them against
  metadataBase, which is set from site.url in the root layout.
*/
/* The site card. Width, height and alt let platforms lay out the preview
   before the image has downloaded. */
const ogImage = {
  url: "/images/og.jpg",
  width: 1730,
  height: 909,
  alt: "A laptop and an open notebook with a handwritten list of names on a light oak desk",
};

export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  /* Keeps the page out of the index while its links are still followed. */
  noindex?: boolean;
}): Metadata {
  const url = canonicalPath(path);
  /* The root layout's "%s | Zulaiz" template only applies to <title>, so
     the social title gets the brand added here to match it. A title that
     already carries the brand is left as it is. */
  const socialTitle = title.includes("Zulaiz") ? title : `${title} | Zulaiz`;
  return {
    title,
    description,
    alternates: { canonical: url },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    /*
      Next replaces a parent's openGraph object rather than merging into it,
      so without images here every page lost the og:image the root layout
      sets. The site card is repeated so link previews keep their picture.
    */
    openGraph: {
      type: "website",
      siteName: "Zulaiz",
      locale: "en_US",
      title: socialTitle,
      description,
      url,
      images: [ogImage],
    },
    /* Same story for the Twitter card: set per page or every page shows the
       site-level title and description. */
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [ogImage.url] },
  };
}
