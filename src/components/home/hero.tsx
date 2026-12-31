import Image from "next/image";
import { HandIcon } from "@phosphor-icons/react/dist/ssr";
import { CTA, site } from "@/lib/site";
import { ButtonLink, Container, Heading } from "@/components/ui";
import { Words } from "@/components/motion/words";
import { HeroActivity } from "@/components/home/hero-activity";

const headline = "LinkedIn outreach that starts conversations with your buyers";

export function Hero() {
  return (
    <section className="accent-wash relative isolate overflow-hidden border-b border-line">
      {/* Ambient light: two slow glows and a dot grid that fades out. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-drift-a absolute -left-[12%] -top-[30%] size-[44rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_20%,transparent),transparent)]" />
        <div className="animate-drift-b absolute -bottom-[40%] -right-[10%] size-[48rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_16%,transparent),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(var(--line-strong)_1px,transparent_1px)] [background-size:24px_24px] opacity-50 [mask-image:radial-gradient(ellipse_65%_60%_at_70%_45%,black,transparent)]" />
      </div>

      <Container className="pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pt-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            {/*
              The H1 carries the search phrase in eyebrow style, so the big
              headline above the fold keeps its look and its wording.
            */}
            <h1 className="animate-rise text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              LinkedIn lead generation agency for B2B companies
            </h1>
            <Heading as="p" size="xl" className="mt-4 max-w-[20ch]">
              <Words text={headline} delay={0.1} />
            </Heading>
            {/* The entity paragraph: what Zulaiz is, in one quotable block. */}
            <p
              className="animate-rise mt-6 max-w-[58ch] text-lg leading-relaxed text-muted"
              style={{ animationDelay: "0.55s" }}
            >
              {site.entity}
            </p>

            <div
              className="animate-rise mt-9 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "0.7s" }}
            >
              <ButtonLink href={CTA.primaryHref}>{CTA.primary}</ButtonLink>
              <ButtonLink href={CTA.secondaryHref} variant="secondary">
                {CTA.secondary}
              </ButtonLink>
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-card border border-line sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src="/images/hero-outreach.webp"
                alt="A man at a desk in a bright office, reviewing a professional profile on his laptop"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="animate-settle object-cover"
              />
              <span
                aria-hidden
                className="animate-rise absolute right-4 top-4"
                style={{ animationDelay: "1.1s" }}
              >
                <span className="animate-bob inline-flex items-center gap-1.5 rounded-full border border-line bg-raised/90 px-3 py-1.5 text-xs font-semibold text-text shadow-[0_12px_30px_-14px_hsl(var(--shadow-tint)/0.6)] backdrop-blur-md">
                  <HandIcon weight="duotone" className="size-4 text-accent" />
                  Sent by hand, no bots
                </span>
              </span>
            </div>

            {/* Overlaps the bottom of the picture on phones and its lower left on
                wider screens. */}
            <div
              className="animate-rise relative mx-3 -mt-24 sm:absolute sm:bottom-4 sm:left-4 sm:mx-0 sm:mt-0 sm:w-[19rem] lg:-left-14 lg:bottom-8"
              style={{ animationDelay: "0.9s" }}
            >
              <HeroActivity />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
