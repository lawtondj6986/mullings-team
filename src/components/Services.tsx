import Image from "next/image";
import { services } from "@/lib/content";
import { ArchitecturalArt } from "./ArchitecturalArt";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="section bg-paper">
      <div className="container-site">
        <SectionHeading
          id="services-heading"
          eyebrow="Services"
          title="A complete real estate practice"
          intro="Four disciplines, one accountable team. Each is offered across commercial and residential property."
        />

        <ul className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:mt-14 lg:gap-x-14 lg:gap-y-20">
          {services.map((service, i) => (
            <Reveal as="li" key={service.id} delay={(i % 2) * 0.1}>
              <article className="group">
                <div className="relative aspect-[16/10] overflow-hidden border border-line bg-mist">
                  {service.image ? (
                    <Image
                      src={service.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[900ms] ease-refined group-hover:scale-[1.03]"
                    />
                  ) : (
                    <ArchitecturalArt
                      variant={service.art}
                      className="absolute inset-0 h-full w-full transition-transform duration-[900ms] ease-refined group-hover:scale-[1.03]"
                    />
                  )}
                </div>
                <div className="mt-8 flex items-start gap-6">
                  <span aria-hidden className="mt-2 font-sans text-[0.6875rem] font-semibold tracking-[0.2em] text-gold-700">
                    0{i + 1}
                  </span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <h3 className="display text-[2rem] lg:text-4xl">{service.title}</h3>
                      <p className="text-[0.625rem] font-semibold uppercase tracking-[0.26em] text-navy-600">
                        Commercial &amp; Residential
                      </p>
                    </div>
                    <div aria-hidden className="mt-5 h-px w-full origin-left bg-gold-500/60" />
                    <p className="mt-5 leading-relaxed text-navy-600">{service.summary}</p>
                    <ul className="mt-5 space-y-2.5 text-sm text-navy-900">
                      {service.points.map((point) => (
                        <li key={point} className="flex items-center gap-3">
                          <span aria-hidden className="h-px w-4 shrink-0 bg-gold-500" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
