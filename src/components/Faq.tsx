import { faqs } from "@/lib/content";
import { Reveal } from "./Reveal";

export function Faq() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section aria-labelledby="faq-heading" className="section border-t border-line bg-paper">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow">Questions</p>
          <h2 id="faq-heading" className="display mt-6 text-[2.5rem] text-balance sm:text-5xl">
            What clients ask first
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-8">
          <div className="border-t border-gold-500/60">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                  <span className="font-serif text-[1.375rem] leading-snug text-navy-900 sm:text-2xl">{f.q}</span>
                  <span aria-hidden className="relative mt-2.5 h-3.5 w-3.5 shrink-0">
                    <span className="absolute top-1/2 left-0 h-px w-full bg-gold-600" />
                    <span className="absolute top-0 left-1/2 h-full w-px bg-gold-600 transition-transform duration-300 group-open:rotate-90" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-7 leading-relaxed text-navy-600">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    </section>
  );
}
