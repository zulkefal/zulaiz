import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { formatDate, postPath, publishedPosts, readingMinutes, type Post } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, graph, webPageNode } from "@/lib/schema";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeader } from "@/components/page-header";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { Container, Heading } from "@/components/ui";

const title = "Blog: LinkedIn Outreach and B2B Lead Generation";
const description =
  "Plain guides on LinkedIn outreach, B2B appointment setting and lead generation costs, from the Zulaiz team. No hype, no invented numbers.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/blog" });

const cardHover =
  "transition-[border-color,box-shadow,translate] duration-300 ease-[var(--ease-out-soft)] hover:border-accent-line hover:shadow-[0_28px_60px_-32px_hsl(var(--shadow-tint)/0.45)]";

/* Date and reading time, the same line on every card. */
function Meta({ post }: { post: Post }) {
  return (
    <p className="text-sm text-subtle">
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span aria-hidden className="mx-2">
        ·
      </span>
      <span className="whitespace-nowrap">{readingMinutes(post)} min read</span>
    </p>
  );
}

/* The newest post, wide: photo on one side, the pitch for reading it on the other. */
function FeaturedPost({ post }: { post: Post }) {
  return (
    <Link
      href={postPath(post)}
      className={`group grid overflow-hidden rounded-card border border-line bg-raised lg:grid-cols-12 ${cardHover}`}
    >
      <div className="relative aspect-[16/9] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[27rem]">
        <Image
          src={post.cover.src}
          alt={post.cover.alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 700px"
          className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-col p-7 sm:p-10 lg:col-span-5">
        <p className="flex items-center gap-3 text-sm">
          <span className="font-semibold text-accent">{post.category}</span>
          <span className="rounded-md border border-line px-2 py-0.5 text-xs font-semibold text-subtle">
            Latest guide
          </span>
        </p>
        <h2 className="mt-4 text-2xl font-semibold leading-tight tracking-tight text-balance sm:text-[2rem]">
          {post.title}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted text-pretty">{post.summary}</p>
        <div className="mt-auto pt-8">
          <div className="flex items-center justify-between gap-4 border-t border-line pt-6">
            <div className="flex items-center gap-3">
              <Image
                src={post.author.image}
                alt=""
                width={44}
                height={44}
                className="size-11 rounded-full border border-line object-cover"
              />
              <div className="leading-snug">
                <p className="text-sm font-semibold text-text">{post.author.name}</p>
                <Meta post={post} />
              </div>
            </div>
            <span
              aria-hidden
              className="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-accent-contrast transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:translate-x-1"
            >
              <ArrowRightIcon weight="bold" className="size-5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={postPath(post)}
      className={`group flex h-full flex-col overflow-hidden rounded-card border border-line bg-raised hover:-translate-y-1 ${cardHover}`}
    >
      <div className="relative aspect-[16/9] overflow-hidden border-b border-line">
        <Image
          src={post.cover.src}
          alt={post.cover.alt}
          fill
          sizes="(max-width: 640px) 100vw, 560px"
          className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="text-sm font-semibold text-accent">{post.category}</p>
        <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight text-balance">
          {post.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-muted">{post.summary}</p>
        <div className="mt-auto pt-6">
          <div className="flex items-center justify-between gap-4 border-t border-line pt-5">
            <Meta post={post} />
            <ArrowRightIcon
              aria-hidden
              weight="bold"
              className="size-5 text-accent transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:translate-x-1"
            />
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function BlogIndex() {
  const posts = publishedPosts();
  const [latest, ...rest] = posts;
  const author = latest?.author;

  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({ path: "/blog", name: title, description, type: "CollectionPage" }),
          {
            "@type": "ItemList",
            itemListElement: posts.map((post, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: absoluteUrl(postPath(post)),
              name: post.title,
            })),
          },
        )}
      />
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ]}
      />
      <PageHeader
        title="Guides to LinkedIn outreach and B2B lead generation."
        lead="How outreach, appointment setting and pricing actually work, written by the team that sends every request by hand."
        aside={
          author ? (
            <div className="flex items-center gap-4 rounded-card border border-line bg-raised/80 p-5 backdrop-blur-sm lg:ml-auto lg:max-w-sm">
              <Image
                src={author.image}
                alt={author.name}
                width={64}
                height={64}
                className="size-16 shrink-0 rounded-full border border-line object-cover"
              />
              <div className="leading-snug">
                <p className="text-sm text-subtle">Written by</p>
                <p className="text-lg font-semibold text-text">{author.name}</p>
                <p className="mt-0.5 text-sm text-subtle">
                  {posts.length} {posts.length === 1 ? "guide" : "guides"} · Updated{" "}
                  {formatDate(latest.updated ?? latest.date)}
                </p>
              </div>
            </div>
          ) : undefined
        }
      />

      <section className="border-b border-line py-14 sm:py-20">
        <Container>
          {latest ? (
            <FeaturedPost post={latest} />
          ) : (
            <p className="text-lg text-muted">The first guide goes up soon.</p>
          )}

          {rest.length > 0 ? (
            <>
              <Heading size="md" className="mt-16 sm:mt-20">
                More guides
              </Heading>
              <ul className="mt-6 grid gap-6 sm:grid-cols-2">
                {rest.map((post, i) => (
                  <Reveal as="li" key={post.slug} delay={i * 0.06}>
                    <PostCard post={post} />
                  </Reveal>
                ))}
              </ul>
            </>
          ) : null}
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
