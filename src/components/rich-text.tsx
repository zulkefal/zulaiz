import Link from "next/link";
import { Fragment } from "react";

/*
  Turns "[label](/path/)" inside a string into a link. Internal paths use
  Link; anything starting with http opens in a new tab and carries
  nofollow, since those are sources we cite, not pages we vouch for.
*/
const pattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const [whole, label, href] = match;
    const start = match.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    const className = "font-semibold text-accent underline-offset-4 hover:underline";
    parts.push(
      href.startsWith("http") ? (
        <a key={start} href={href} target="_blank" rel="nofollow noopener noreferrer" className={className}>
          {label}
        </a>
      ) : (
        <Link key={start} href={href} className={className}>
          {label}
        </Link>
      ),
    );
    last = start + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <Fragment>{parts}</Fragment>;
}

/* The same string with the link markup removed, for schema and meta. */
export function plainText(text: string) {
  return text.replace(pattern, "$1");
}
