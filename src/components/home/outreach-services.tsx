import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { doorsFor, outreachMarket } from "@/lib/site";
import { Container, Heading, TextLink } from "@/components/ui";
import { ServiceIcon } from "@/components/service-icon";
import { Reveal } from "@/components/reveal";
import { Spotlight } from "@/components/motion/spotlight";

/*
  The three outreach services, LinkedIn Outreach first and widest. Customer
  support is a second service now, so it gets one line under the grid that
  points at the support pages, not tiles of its own.
*/
export function OutreachServices() {
  const services = doorsFor(outreachMarket);

  return (
    <section id="services" className="border-b border-line py-24 sm:py-32">
      <Container>
        <Heading className="max-w-[22ch]">Three ways we find you buyers.</Heading>
        <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted">
          Our{" "}
          <Link href="/services/linkedin-outreach/" className="font-semibold text-accent underline-offset-4 hover:underline">
            LinkedIn outreach services
          </Link>{" "}
          start the conversations. Our{" "}
          <Link href="/services/appointment-setting/" className="font-semibold text-accent underline-offset-4 hover:underline">
            B2B appointment setting services
          </Link>{" "}
          turn replies into meetings in your calendar. Prospect lists give your
          own team people to contact.
        </p>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.08} className="h-full">
              <Spotlight className="h-full rounded-card transition-transform duration-300 ease-[var(--ease-out-soft)] hover:-translate-y-1.5">
              <Link
                href={service.href}
                className={`group flex h-full flex-col rounded-card border border-line bg-raised p-7 transition-[border-color,box-shadow] duration-300 hover:border-accent-line hover:shadow-[0_30px_60px_-32px_hsl(var(--shadow-tint)/0.5)] ${
                  i === 0 ? "accent-wash" : ""
                }`}
              >
                <span className="grid size-12 place-items-center rounded-xl bg-accent-soft transition-[scale,rotate,background-color] duration-300 ease-[var(--ease-out-soft)] group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-accent [&>svg]:transition-colors group-hover:[&>svg]:text-accent-contrast">
                  <ServiceIcon name={service.icon} className="size-6 text-accent" />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{service.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{service.summary}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-accent">
                  How it works
                  <ArrowUpRightIcon
                    weight="bold"
                    className="size-4 transition-transform duration-200 ease-[var(--ease-out-soft)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </Link>
              </Spotlight>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[60ch] text-base leading-relaxed text-muted">
            <span className="font-semibold text-text">Other services:</span>{" "}
            customer support for ecommerce brands, rental hosts and course
            creators, plus virtual assistance.
          </p>
          <TextLink href="/services/#other-services">See other services</TextLink>
        </div>
      </Container>
    </section>
  );
}
