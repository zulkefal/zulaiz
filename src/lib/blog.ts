import { posts } from "@/content/blog";

/*
  The blog. Articles are plain data in src/content/blog, one file each, so
  copy can be edited without touching layout code.

  One article goes live per day. Each has a publish date, and a build only
  includes articles whose date has arrived in the owner's time zone. A post
  dated tomorrow is written and committed but stays off the site, the
  sitemap and llms.txt until a build runs on or after that date.
  BLOG_PREVIEW=1 at build time includes every post, for a local preview.
*/

/* Inline text: [label](/path/) becomes a link. Nothing else is parsed. */
export type Block =
  | { type: "h2"; text: string; id?: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; caption?: string; head: string[]; rows: string[][] }
  /*
    Side-by-side options, one card each, with the same fields lined up across
    the cards. A field's tone puts a check (yes) or a cross (no) before each
    value. An option with a tag is highlighted and shows the tag.
  */
  | {
      type: "compare";
      caption: string;
      fields: { label: string; tone?: "yes" | "no" }[];
      options: { name: string; icon: CompareIcon; tag?: string; values: string[] }[];
    }
  /* A message template, shown in a box so it reads as copyable text. */
  | { type: "template"; label: string; text: string }
  | { type: "note"; text: string };

export type CompareIcon = "phone" | "robot" | "hand";

/* The person shown in each article's byline and in the box at its end. */
export type Author = {
  /* Used in the schema @id. */
  slug: string;
  name: string;
  /* Shown under the name, e.g. "Founder". Optional. */
  role?: string;
  /* Two or three sentences for the author box. */
  bio: string;
  /* Square photo in public/images. */
  image: string;
  linkedin?: string;
};

export type Post = {
  slug: string;
  /* The visible H1. */
  title: string;
  /* The <title>, without " | Zulaiz", which the layout adds. */
  metaTitle: string;
  metaDescription: string;
  /* YYYY-MM-DD. The day the post goes live. */
  date: string;
  /* YYYY-MM-DD. Set when the content changes after publishing. */
  updated?: string;
  author: Author;
  /* One short label shown above the title, e.g. "Pricing". */
  category: string;
  /* Wide photo in public/images, shown on the blog index and at the top of the post. */
  cover: { src: string; alt: string };
  /* One or two sentences for the blog index and llms.txt. */
  summary: string;
  /* The opening paragraph: answers the title in two or three sentences. */
  intro: string;
  body: Block[];
  faq: { q: string; a: string }[];
  cta: { title: string; body: string };
};

/* Today's date where the owner works, YYYY-MM-DD. en-CA formats as ISO. */
function today() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Karachi",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

const preview = process.env.BLOG_PREVIEW === "1";

/* Newest first. */
export function publishedPosts(): Post[] {
  const now = today();
  return posts
    .filter((post) => preview || post.date <= now)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getPost(slug: string) {
  return publishedPosts().find((post) => post.slug === slug);
}

export const postPath = (post: Post) => `/blog/${post.slug}`;

/* Minutes to read, from the words actually on the page at about 230 a minute. */
export function readingMinutes(post: Post) {
  const text = [
    post.intro,
    ...post.body.map((block) =>
      "items" in block
        ? block.items.join(" ")
        : block.type === "table"
          ? [...block.head, ...block.rows.flat()].join(" ")
          : block.type === "compare"
            ? [
                ...block.fields.map((field) => field.label),
                ...block.options.flatMap((option) => [option.name, ...option.values]),
              ].join(" ")
            : block.text,
    ),
    ...post.faq.map((item) => `${item.q} ${item.a}`),
  ].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 230));
}

/* "2026-12-31" -> "December 31, 2026", fixed to UTC so the day never shifts. */
export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(`${date}T00:00:00Z`));
}
