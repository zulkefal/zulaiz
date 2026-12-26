import { CTA } from "@/lib/site";
import { ButtonLink, Container, Heading } from "@/components/ui";

/* The support pages pass their own button, so they keep the free trial. */
export function CtaBand({
  title = "Tell us who you want to reach.",
  body = "We research 5 decision-makers that match your target and send them to you, free. If it fits, we send a written quote at $7 per hour.",
  cta = CTA,
}: {
  title?: string;
  body?: string;
  cta?: { primary: string; primaryHref: string };
}) {
  return (
    <section className="accent-wash border-b border-line bg-sunken py-20 sm:py-24">
      <Container>
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Heading className="max-w-[18ch]">{title}</Heading>
            <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-muted">
              {body}
            </p>
          </div>
          <ButtonLink href={cta.primaryHref} className="shrink-0">
            {cta.primary}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
