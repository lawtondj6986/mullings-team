import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section bg-paper">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <div className="relative isolate">
            <div className="relative aspect-[4/5] overflow-hidden border border-line bg-mist">
              <Image
                src={site.principal.photo}
                alt={`${site.principal.name}, ${site.principal.title} of ${site.name}`}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[50%_22%]"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-navy-950/85 via-navy-950/40 to-transparent px-6 pt-20 pb-6">
                <div>
                  <p className="font-serif text-2xl text-white">{site.principal.name}</p>
                  <p className="mt-1 text-[0.625rem] font-semibold uppercase tracking-[0.28em] text-gold-300">
                    {site.principal.title}
                  </p>
                </div>
                <span aria-hidden className="mb-1 h-px w-12 bg-gold-400" />
              </div>
            </div>
            <div aria-hidden className="absolute -bottom-4 -left-4 -z-10 h-full w-full border border-gold-500/60" />
          </div>
        </Reveal>

        <div className="lg:col-span-7 lg:pt-6">
          <Reveal>
            <p className="eyebrow">About</p>
            <h2 id="about-heading" className="display mt-6 text-[2.5rem] text-balance sm:text-5xl lg:text-[3.5rem]">
              Developers who understand the building and the investment
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 max-w-2xl space-y-5 text-base leading-relaxed text-navy-600 sm:text-lg">
            <p>
              {site.name} is a real estate advisory and development practice based in {site.location.city},{" "}
              {site.location.regionName}. We work on both sides of the built environment: the physical asset and the
              capital behind it.
            </p>
            <p>
              That dual perspective shapes everything we do. Whether advising an owner, delivering a new project, or
              representing a sale or lease, we bring the same standard of diligence and the same long view.
            </p>
          </Reveal>

          <Reveal delay={0.18} className="mt-12 border-t border-gold-500/60 pt-10">
            <p className="text-[0.625rem] font-semibold uppercase tracking-[0.3em] text-gold-700">Leadership</p>
            <h3 className="display mt-5 text-[2rem]">{site.principal.name}</h3>
            <p className="mt-1 text-sm text-navy-600">
              {site.principal.title} · Licensed Real Estate Professional, Massachusetts
            </p>
            <div className="mt-6 max-w-2xl space-y-4 leading-relaxed text-navy-600">
              <p>
                A {site.location.city} native and graduate of Brockton High School, Marc Mullings is a licensed real
                estate professional in Massachusetts. He leads the team with one priority ahead of every other:
                delivering exceptional service to his clients.
              </p>
              <p>
                Marc enjoys business and brings the same discipline to life outside the office. He values time with
                his family, is extremely passionate about personal fitness, bodybuilding, and nutrition, and has a
                love of any and all vehicles.
              </p>
              <p>In his spare time, he can be found relaxing with the family bulldog, Jax.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              <Link
                href="/#contact"
                className="link-rule text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-navy-900"
              >
                Start a conversation
              </Link>
              <Link
                href="/brief"
                className="link-rule text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-navy-900"
              >
                Capabilities brief
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
