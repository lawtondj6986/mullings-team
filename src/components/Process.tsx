import { process } from "@/lib/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Process() {
  return (
    <section aria-labelledby="process-heading" className="section bg-mist">
      <div className="container-site">
        <SectionHeading
          id="process-heading"
          align="center"
          eyebrow="Our Process"
          title="A disciplined path from first conversation to close"
        />
        <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-5 lg:gap-6">
          <span aria-hidden className="absolute top-6 right-[10%] left-[10%] hidden h-px bg-gold-500/60 lg:block" />
          {process.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.08} className="relative flex gap-5 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
              <span className="relative flex h-12 w-12 shrink-0 items-center justify-center border border-gold-500 bg-mist font-serif text-xl text-navy-900">
                {i + 1}
              </span>
              <div className="lg:mt-7">
                <h3 className="display text-[1.75rem]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600 lg:mx-auto lg:max-w-[13rem]">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
