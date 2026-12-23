import { differentiators } from "@/lib/content";
import { site } from "@/lib/site";
import { Reveal } from "./Reveal";

export function Differentiators() {
  return (
    <section id="approach" aria-labelledby="approach-heading" className="on-dark section relative overflow-hidden bg-navy-900 text-white">
      <svg aria-hidden viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full">
        <g stroke="#ffffff" strokeOpacity="0.045" strokeWidth="1">
          {Array.from({ length: 11 }, (_, i) => (
            <line key={i} x1={120 * (i + 1)} y1={0} x2={120 * (i + 1)} y2={600} />
          ))}
        </g>
      </svg>
      <div className="container-site relative">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Why {site.name}</p>
          <h2 id="approach-heading" className="display mt-6 text-[2.5rem] text-balance sm:text-5xl lg:text-[3.5rem]">
            Built on expertise. Measured by results.
          </h2>
        </Reveal>

        <ol className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {differentiators.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 0.08} className="border-t border-gold-500/60 pt-8">
              <span aria-hidden className="font-serif text-5xl text-gold-400">
                0{i + 1}
              </span>
              <h3 className="display mt-6 text-[1.625rem] leading-tight">{item.title}</h3>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-white/75">{item.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
