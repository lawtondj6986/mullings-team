import Image from "next/image";
import { areaPhoto, serviceArea } from "@/lib/content";
import { Reveal } from "./Reveal";

export function AreaBand() {
  return (
    <section aria-labelledby="area-heading" className="on-dark relative isolate overflow-hidden bg-navy-950 text-white">
      <Image src={areaPhoto} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-45" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/40" />
      <div className="container-site section">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Where we work</p>
          <h2 id="area-heading" className="display mt-6 text-[2.5rem] text-balance sm:text-5xl lg:text-[3.75rem]">
            Rooted in the City of Champions. Working across the South Shore.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Brockton is home. We know its streets, its zoning, and its momentum, and we bring that same local command
            to the communities around it.
          </p>
        </Reveal>
        <Reveal delay={0.12}>
          <ul className="mt-12 flex max-w-4xl flex-wrap gap-3">
            {serviceArea.map((town, i) => (
              <li
                key={town}
                className={`border px-4 py-2.5 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] ${
                  i === 0 ? "border-gold-500 bg-gold-500 text-navy-950" : "border-white/30 text-white"
                }`}
              >
                {town}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
