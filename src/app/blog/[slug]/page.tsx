import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeftIcon,
  CheckCircleIcon,
  HandIcon,
  PhoneIcon,
  RobotIcon,
  SealCheckIcon,
  XCircleIcon,
} from "@phosphor-icons/react/dist/ssr";
import {
  formatDate,
  getPost,
  postPath,
  publishedPosts,
  readingMinutes,
  type Author,
  type Block,
  type CompareIcon,
} from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { articleNode, faqNode, graph, ids, webPageNode } from "@/lib/schema";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqAccordion } from "@/components/faq-accordion";
import { CtaBand } from "@/components/cta-band";
import { RichText, plainText } from "@/components/rich-text";
import { Container, Heading } from "@/components/ui";
import { Words } from "@/components/motion/words";

/* Only published posts get a page; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return publishedPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({ title: post.metaTitle, description: post.metaDescription, path: postPath(post) });
}

const compareIcons: Record<CompareIcon, typeof PhoneIcon> = {
  phone: PhoneIcon,
  robot: RobotIcon,
  hand: HandIcon,
};

/*
  A comparison table: the options run across the top, the fields down the
  side, so each row reads straight across. Below lg there is no room for four
  columns, so each row becomes a card that lists the options one under the
  other. The roles are set by hand because changing a table's display drops
  its table semantics in some browsers.
*/
function Compare({ block }: { block: Extract<Block, { type: "compare" }> }) {
  const tint = "bg-accent-soft";
  return (
    <div className="mt-8 lg:w-[100cqw] lg:overflow-hidden lg:rounded-card lg:border lg:border-line lg:bg-raised">
      <table role="table" className="w-full text-left max-lg:block lg:table-fixed lg:border-collapse">
        <caption className="sr-only">{block.caption}</caption>
        <colgroup>
          <col className="lg:w-[12rem]" />
        </colgroup>
        <thead role="rowgroup" className="max-lg:sr-only">
          <tr role="row">
            <th role="columnheader" scope="col" className="px-6 pb-5 pt-6 align-top">
              <span className="sr-only">Compared on</span>
            </th>
            {block.options.map((option) => {
              const Icon = compareIcons[option.icon];
              const featured = Boolean(option.tag);
              return (
                <th
                  key={option.name}
                  role="columnheader"
                  scope="col"
                  className={`px-6 pb-5 pt-6 align-top ${featured ? `${tint} shadow-[inset_0_3px_0_var(--accent)]` : ""}`}
                >
                  <span className="flex flex-col items-start gap-3">
                    <span className="flex w-full items-center justify-between gap-2">
                      <span
                        className={`grid size-10 place-items-center rounded-xl ${
                          featured ? "bg-accent text-accent-contrast" : "border border-line bg-sunken text-muted"
                        }`}
                      >
                        <Icon weight="duotone" className="size-5" />
                      </span>
                      {option.tag ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-raised px-2.5 py-1 text-xs font-semibold text-accent">
                          <SealCheckIcon weight="fill" className="size-3.5" />
                          {option.tag}
                        </span>
                      ) : null}
                    </span>
                    <span className="text-lg font-semibold leading-snug tracking-tight text-text">{option.name}</span>
                  </span>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody role="rowgroup" className="max-lg:grid max-lg:gap-4">
          {block.fields.map((field, i) => (
            <tr
              key={field.label}
              role="row"
              className="max-lg:block max-lg:overflow-hidden max-lg:rounded-card max-lg:border max-lg:border-line max-lg:bg-raised lg:border-t lg:border-line"
            >
              <th
                role="rowheader"
                scope="row"
                className="align-top text-base font-semibold leading-relaxed text-text max-lg:block max-lg:px-5 max-lg:pb-3 max-lg:pt-4 lg:px-6 lg:py-5"
              >
                {field.label}
              </th>
              {block.options.map((option) => {
                const Icon = compareIcons[option.icon];
                const featured = Boolean(option.tag);
                return (
                  <td
                    key={option.name}
                    role="cell"
                    className={`align-top max-lg:block max-lg:border-t max-lg:border-line max-lg:px-5 max-lg:py-3.5 lg:px-6 lg:py-5 ${
                      featured ? tint : ""
                    }`}
                  >
                    {/* The option's name, only where the header row is hidden. */}
                    <span
                      aria-hidden
                      className={`mb-1.5 flex items-center gap-1.5 text-xs font-semibold lg:hidden ${
                        featured ? "text-accent" : "text-subtle"
                      }`}
                    >
                      <Icon weight="duotone" className="size-4" />
                      {option.name}
                      {option.tag ? <span className="font-normal">· {option.tag}</span> : null}
                    </span>
                    <span className="flex gap-2.5 text-base leading-relaxed text-text">
                      {field.tone === "yes" ? (
                        <CheckCircleIcon weight="fill" aria-hidden className="mt-[0.3rem] size-4 shrink-0 text-accent" />
                      ) : field.tone === "no" ? (
                        <XCircleIcon weight="fill" aria-hidden className="mt-[0.3rem] size-4 shrink-0 text-line-strong" />
                      ) : null}
                      <span>
                        <RichText text={option.values[i]} />
                      </span>
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return (
        <Heading id={block.id} className="mt-14 max-w-[28ch] scroll-mt-24 text-[1.75rem] sm:text-[2rem]">
          {block.text}
        </Heading>
      );
    case "h3":
      return <h3 className="mt-8 text-lg font-semibold">{block.text}</h3>;
    case "p":
      return (
        <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
          <RichText text={block.text} />
        </p>
      );
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List className={`mt-5 grid gap-3 pl-5 text-base leading-relaxed text-muted sm:text-lg ${block.type === "ul" ? "list-disc" : "list-decimal"} marker:text-accent`}>
          {block.items.map((item) => (
            <li key={item} className="pl-1">
              <RichText text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "table":
      return (
        /* Wider than the text column on large screens, so more columns fit. */
        <div className="mt-6 overflow-x-auto rounded-card border border-line lg:w-[100cqw]">
          <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
            {block.caption ? <caption className="sr-only">{block.caption}</caption> : null}
            <thead className="bg-sunken">
              <tr>
                {block.head.map((cell) => (
                  <th key={cell} scope="col" className="px-4 py-3 font-semibold text-text">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join("|")} className="border-t border-line align-top">
                  {row.map((cell, i) => (
                    <td key={i} className={`px-4 py-3 leading-relaxed ${i === 0 ? "font-semibold text-text" : "text-muted"}`}>
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "compare":
      return <Compare block={block} />;
    case "template":
      return (
        <figure className="mt-5 rounded-card border border-line bg-raised p-6">
          <figcaption className="text-sm font-semibold text-subtle">{block.label}</figcaption>
          <p className="mt-3 whitespace-pre-line font-mono text-[0.95rem] leading-relaxed text-text">
            {block.text}
          </p>
        </figure>
      );
    case "note":
      return (
        <p className="mt-5 border-l-2 border-accent-line pl-4 text-sm leading-relaxed text-subtle">
          <RichText text={block.text} />
        </p>
      );
  }
}

/* At the end of every article: who wrote it and why they know the subject. */
function AuthorBox({ author }: { author: Author }) {
  return (
    <aside
      aria-labelledby="about-the-author"
      className="mt-16 flex flex-col gap-5 rounded-card border border-line bg-raised p-6 sm:flex-row sm:items-start sm:gap-6 sm:p-8"
    >
      <Image
        src={author.image}
        alt={author.name}
        width={96}
        height={96}
        className="size-24 shrink-0 rounded-full border border-line object-cover"
      />
      <div>
        <p id="about-the-author" className="text-sm font-semibold text-subtle">
          About the author
        </p>
        <p className="mt-1 text-xl font-semibold text-text">{author.name}</p>
        {author.role ? <p className="text-sm text-muted">{author.role}</p> : null}
        <p className="mt-3 text-base leading-relaxed text-muted">{author.bio}</p>
        {author.linkedin ? (
          <a
            href={author.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm font-semibold text-accent hover:text-accent-hover"
          >
            {author.name} on LinkedIn
          </a>
        ) : null}
      </div>
    </aside>
  );
}

export default async function BlogPost({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const path = postPath(post);

  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({
            path,
            name: post.metaTitle,
            description: post.metaDescription,
            mainEntity: ids.article(path),
          }),
          articleNode({
            path,
            headline: post.title,
            description: post.metaDescription,
            datePublished: post.date,
            dateModified: post.updated,
            author: post.author,
            image: post.cover.src,
          }),
          faqNode(path, post.faq.map((item) => ({ q: item.q, a: plainText(item.a) }))),
        )}
      />
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path },
        ]}
      />

      <article>
        <header className="accent-wash border-b border-line py-16 sm:py-20">
          <Container>
            <div className="max-w-[46rem]">
              <p className="flex items-center gap-3 text-sm">
                <Link
                  href="/blog/"
                  className="group inline-flex items-center gap-1.5 font-semibold text-muted transition-colors hover:text-accent"
                >
                  <ArrowLeftIcon
                    weight="bold"
                    className="size-4 transition-transform duration-200 ease-[var(--ease-out-soft)] group-hover:-translate-x-0.5"
                  />
                  All guides
                </Link>
                <span aria-hidden className="h-4 w-px bg-line-strong" />
                <span className="font-semibold text-accent">{post.category}</span>
              </p>
              <Heading as="h1" size="xl" className="mt-6 max-w-[24ch] text-balance">
                <Words text={post.title} />
              </Heading>
              <p className="mt-6 text-lg leading-relaxed text-muted sm:text-xl">
                <RichText text={post.intro} />
              </p>
              <div className="mt-8 flex items-center gap-3">
                <Image
                  src={post.author.image}
                  alt=""
                  width={48}
                  height={48}
                  className="size-12 rounded-full border border-line object-cover"
                />
                <div className="text-sm leading-snug">
                  <p className="text-muted">
                    Written by <span className="font-semibold text-text">{post.author.name}</span>
                    {post.author.role ? <span>, {post.author.role}</span> : null}
                  </p>
                  <p className="text-subtle">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <span aria-hidden className="mx-2">
                      ·
                    </span>
                    {readingMinutes(post)} min read
                  </p>
                </div>
              </div>
            </div>
            <div className="relative mt-12 aspect-[16/9] overflow-hidden rounded-card border border-line sm:aspect-[21/9]">
              <Image
                src={post.cover.src}
                alt={post.cover.alt}
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1136px"
                className="object-cover"
              />
            </div>
          </Container>
        </header>

        <div className="border-b border-line py-8 sm:py-12">
          {/* A size container, so wide blocks can span its full width (cqw). */}
          <Container className="@container">
            <div className="max-w-[46rem] pb-12">
              {post.body.map((block, i) => (
                <BlockView key={i} block={block} />
              ))}
              <AuthorBox author={post.author} />
            </div>
          </Container>
        </div>

        <section className="border-b border-line bg-sunken py-16 sm:py-20">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <Heading className="max-w-[14ch] lg:col-span-4">Questions people ask.</Heading>
              <FaqAccordion
                items={post.faq.map((item) => ({ q: item.q, a: plainText(item.a) }))}
                className="lg:col-span-8"
              />
            </div>
          </Container>
        </section>
      </article>

      <CtaBand title={post.cta.title} body={post.cta.body} />
    </>
  );
}
