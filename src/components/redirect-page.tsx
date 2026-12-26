import type { Metadata } from "next";
import Link from "next/link";
import { canonicalPath } from "@/lib/seo";
import { site } from "@/lib/site";
import { Container } from "@/components/ui";

/*
  A permanent redirect for a static export. GitHub Pages cannot send a 301
  and Next's redirects() does not run in an export, so an old URL gets a
  page whose zero-second meta refresh Google treats as a permanent
  redirect. The canonical points at the new page, the script covers
  browsers that ignore the refresh, and the link covers everyone else.
*/
export function redirectMetadata(to: string, title: string): Metadata {
  return {
    title,
    alternates: { canonical: canonicalPath(to) },
    robots: { index: false, follow: true },
  };
}

export function RedirectPage({ to }: { to: string }) {
  const href = canonicalPath(to);
  const url = `${site.url}${href}`;
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${url}`} />
      <script
        dangerouslySetInnerHTML={{ __html: `location.replace(${JSON.stringify(url)})` }}
      />
      <Container className="py-24">
        <p className="text-base text-muted">
          This page has moved to{" "}
          <Link href={href} className="font-semibold text-accent underline-offset-4 hover:underline">
            {url}
          </Link>
          .
        </p>
      </Container>
    </>
  );
}
