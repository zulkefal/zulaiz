import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { graph, webPageNode } from "@/lib/schema";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { teamFacts } from "@/lib/site";
import { PageHeader } from "@/components/page-header";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { Container, Heading } from "@/components/ui";

const title = "About Zulaiz: B2B LinkedIn Outreach Team";
const description =
  "Zulaiz is a team of 9 in Pakistan running LinkedIn outreach, appointment setting and prospect lists for B2B companies. Customer support comes second.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/about" });

/*
  How we work, in the order a buyer asks about it. Every line here is a
  promise the service pages already make; nothing new is claimed.
*/
const principles = [
  {
    title: "Everything by hand",
    body: "No bots and no automation tools. A person researches every prospect and sends every connection request and message.",
  },
  {
    title: "You approve first",
    body: "We write the connection request, the welcome message and the follow-ups. Nothing is sent until you have approved it.",
  },
  {
    title: "Inside your own accounts",
    body: "Outreach goes out from your LinkedIn profile, and support runs inside your helpdesk. Conversations and records stay with you.",
  },
  {
    title: "Honest about results",
    body: "We guarantee the agreed number of people contacted, not meetings. Each week you see who was contacted, who accepted and who replied.",
  },
];

const link = "font-semibold text-accent underline-offset-4 hover:underline";

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({ path: "/about", name: title, description, type: "AboutPage" }),
        )}
      />
      <Breadcrumbs
        trail={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />
      <PageHeader
        title="A small team that sends every request by hand."
        lead="Zulaiz runs LinkedIn outreach, B2B appointment setting and prospect lists for B2B companies. We started in customer support in 2019, added outreach in 2025, and now lead with it."
        aside={
          <dl className="grid gap-6 sm:grid-cols-3 lg:gap-5">
            {teamFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="sr-only">{fact.label}</dt>
                <dd>
                  <span className="block font-mono text-2xl font-medium tracking-tight text-accent">
                    {fact.value}
                  </span>
                  <span className="mt-1.5 block text-sm leading-snug text-muted">
                    {fact.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        }
      />

      <section className="border-b border-line py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="relative aspect-[4/3] overflow-hidden rounded-card border border-line lg:col-span-5">
              <Image
                src="/images/about-team.webp"
                alt="Four colleagues around a table, one showing something on a laptop"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-7">
              <Heading className="max-w-[20ch]">Outreach first, support second.</Heading>
              <div className="mt-6 grid max-w-[62ch] gap-4 text-base leading-relaxed text-muted">
                <p>
                  Two of us ran support at DTC brands and kept hiring agencies
                  that treated replies as piecework. So in 2019 we built the
                  alternative: a support team that works inside the
                  client&apos;s own tools.
                </p>
                <p>
                  In 2025 we started doing LinkedIn outreach for B2B companies,
                  and today it is our main work. Our{" "}
                  <Link href="/services/linkedin-outreach/" className={link}>
                    LinkedIn outreach services
                  </Link>{" "}
                  research decision-makers by hand and send every request from
                  your own profile. Our{" "}
                  <Link href="/services/appointment-setting/" className={link}>
                    B2B appointment setting services
                  </Link>{" "}
                  book the meetings, and our{" "}
                  <Link href="/services/prospect-lists/" className={link}>
                    prospect lists
                  </Link>{" "}
                  give your own team people to contact.
                </p>
                <p>
                  Customer support and virtual assistance are still part of
                  what we do, listed under{" "}
                  <Link href="/services/#other-services" className={link}>
                    other services
                  </Link>
                  . The team is nine people in Pakistan, and we work to your
                  time zone.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-sunken py-20 sm:py-24">
        <Container>
          <Heading className="max-w-[16ch]">How we work.</Heading>
          <div className="mt-12 grid gap-x-14 gap-y-10 sm:grid-cols-2">
            {principles.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <div className="grid grid-cols-[2.25rem_1fr] gap-4">
                  <span
                    aria-hidden
                    className="font-mono text-sm text-subtle tabular-nums"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 max-w-[46ch] text-base leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        title="Come and check the claims."
        body="Ask us for a reference call with one of our clients. We will set it up, and we will not sit in on it."
      />
    </>
  );
}
