import { caseStudy } from "@/lib/site";
import { Container, Eyebrow, Heading, Metric } from "@/components/ui";
import { Reveal } from "@/components/reveal";

/*
  The one case study, on the homepage only. Hairlines
  instead of cards, the same treatment the old stat band used, so the page
  keeps its rhythm. Every figure comes from caseStudy in lib/site.ts.
*/
export function CaseStudy() {
  return (
    <section
      aria-labelledby="case-study-heading"
      className="border-b border-line bg-sunken py-16 sm:py-20"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>Case study · {caseStudy.industry}</Eyebrow>
            <Heading id="case-study-heading" size="md" className="mt-4 max-w-[26ch]">
              {caseStudy.title}
            </Heading>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-muted">
              {caseStudy.body}
            </p>
            <p className="mt-4 text-sm text-subtle">{caseStudy.note}</p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 sm:gap-0 lg:col-span-7 lg:self-end">
            {caseStudy.facts.map((fact, i) => (
              <Reveal
                key={fact.label}
                delay={i * 0.06}
                className={`sm:px-6 ${i > 0 ? "sm:border-l sm:border-line" : "sm:pl-0"}`}
              >
                <Metric value={fact.value} label={fact.label} />
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
