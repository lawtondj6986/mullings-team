import { commitments, testimonials } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/**
 * Renders published client testimonials when any exist in content.ts.
 * Until then it presents the team's own commitments, clearly attributed to the team.
 */
export function Trust() {
  const hasTestimonials = testimonials.length > 0;
  const items = hasTestimonials
    ? testimonials.map((t) => ({ quote: t.quote, primary: t.name, secondary: t.role }))
    : commitments.map((c) => ({ quote: c.quote, primary: "The Mullings Team", secondary: c.label }));

  return (
    <section aria-labelledby="trust-heading" className="section bg-paper">
      <div className="container-site">
        <SectionHeading
          id="trust-heading"
          align="center"
          eyebrow={hasTestimonials ? "Client Trust" : "Our Commitments"}
          title={hasTestimonials ? "In our clients' words" : "The standard we hold ourselves to"}
        />

        <ul className="mt-12 grid gap-10 lg:mt-14 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-line">
          {items.map((item, i) => (
            <Reveal as="li" key={item.quote} delay={i * 0.1} className="lg:px-12 lg:first:pl-0 lg:last:pr-0">
              <figure className="flex h-full flex-col">
                <span aria-hidden className="font-serif text-7xl leading-[0.6] text-gold-500">
                  &ldquo;
                </span>
                <blockquote className="mt-4 flex-1 font-serif text-[1.625rem] leading-snug text-navy-900 lg:text-[1.75rem]">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span aria-hidden className="h-px w-8 bg-gold-500" />
                  <span>
                    <span className="block text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-navy-900">
                      {item.primary}
                    </span>
                    <span className="mt-1 block text-sm text-navy-600">{item.secondary}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
