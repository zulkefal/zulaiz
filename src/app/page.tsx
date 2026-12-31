import type { Metadata } from "next";
import { outreachFaqs } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { faqNode, graph, ids, webPageNode } from "@/lib/schema";
import { JsonLd } from "@/components/json-ld";
import { Hero } from "@/components/home/hero";
import { ProofTicker } from "@/components/home/proof-ticker";
import { CaseStudy } from "@/components/case-study";
import { OutreachServices } from "@/components/home/outreach-services";
import { HowItWorks } from "@/components/how-it-works";
import { ContactSection } from "@/components/home/contact-section";
import { FaqAccordion } from "@/components/faq-accordion";
import { Container, Heading } from "@/components/ui";

const homeTitle = "LinkedIn Lead Generation Agency for B2B | Zulaiz";
const homeDescription =
  "Zulaiz is a LinkedIn lead generation agency for B2B companies. Requests and messages sent by hand from your profile. No bots, no cold calling. $7 per hour.";

export const metadata: Metadata = pageMetadata({
  title: homeTitle,
  description: homeDescription,
  path: "/",
});

/*
  Outreach is the main business. The support stats, tool logos and pricing
  that used to sit here now live on the support pages and /pricing/, which
  are listed under "Other services".
*/
export default function HomePage() {
  return (
    <>
      {/* The FAQ node mirrors the questions rendered further down. */}
      <JsonLd
        data={graph(
          webPageNode({
            path: "/",
            name: homeTitle,
            description: homeDescription,
            image: "/images/og.jpg",
            hasBreadcrumb: false,
            mainEntity: ids.organization,
          }),
          faqNode("/", outreachFaqs),
        )}
      />
      <Hero />
      <ProofTicker />
      <CaseStudy />
      <OutreachServices />
      <HowItWorks title="How our LinkedIn lead generation agency works." />

      <section className="border-b border-line py-24 sm:py-32">
        <Container>
          <Heading className="max-w-[24ch]">
            The questions we get on every first call.
          </Heading>
          <FaqAccordion items={outreachFaqs} className="mt-12 max-w-[78ch]" />
        </Container>
      </section>

      <ContactSection />
    </>
  );
}
