import { CTA, howItWorks } from "@/lib/site";
import { ButtonLink, Container, Heading } from "@/components/ui";
import { Reveal } from "@/components/reveal";

/*
  The four outreach steps, on the homepage. Same layout as
  the support onboarding track: a sticky heading on the left while the steps
  pass it, because the point is that this is a sequence.
*/
export function HowItWorks({
  title = "How it works.",
  lead = "Four steps, and nothing is sent until you have approved it.",
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section id="how" className="scroll-mt-20 border-b border-line bg-sunken py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Heading className="max-w-[16ch]">{title}</Heading>
              <p className="mt-5 max-w-[42ch] text-base leading-relaxed text-muted">
                {lead}
              </p>
              <ButtonLink href={CTA.primaryHref} className="mt-8">
                {CTA.primary}
              </ButtonLink>
            </div>
          </div>

          <ol className="lg:col-span-7">
            {howItWorks.map((step, i) => (
              <Reveal
                key={step.title}
                delay={i * 0.05}
                as="li"
                className={`grid grid-cols-[2.5rem_1fr] gap-5 py-7 ${
                  i > 0 ? "border-t border-line" : "lg:pt-0"
                }`}
              >
                <span aria-hidden className="font-mono text-sm text-subtle tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2.5 max-w-[52ch] text-base leading-relaxed text-muted">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
