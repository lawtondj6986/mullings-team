"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { site, telHref } from "@/lib/site";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

function Backdrop() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id="hero-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fdfcfa" stopOpacity="1" />
          <stop offset="0.55" stopColor="#fdfcfa" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fdfcfa" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke="#0a1f44" strokeOpacity="0.07" strokeWidth="1">
        {Array.from({ length: 11 }, (_, i) => (
          <line key={i} x1={120 * (i + 1)} y1={0} x2={120 * (i + 1)} y2={900} />
        ))}
      </g>
      <g fill="none" stroke="#0a1f44" strokeOpacity="0.14" strokeWidth="1.25">
        <path d="M0 820 H96 V640 L150 612 V820 M150 700 H214 V520 L262 496 V820 M262 600 H330 V700 H388 V820" />
        <path d="M1440 820 H1348 V610 L1296 584 V820 M1296 690 H1228 V486 L1178 462 V820 M1178 640 H1112 V720 H1052 V820" />
      </g>
      <rect width="1440" height="900" fill="url(#hero-fade)" />
      <line x1="0" y1="820" x2="1440" y2="820" stroke="#0a1f44" strokeOpacity="0.16" strokeWidth="1" />
    </svg>
  );
}

export function Hero() {
  const { principal } = site;
  const portraitAlt = `${principal.name}, ${principal.title} of ${site.name}`;

  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-paper">
      <Backdrop />
      <div className="container-site relative grid min-h-svh items-center gap-x-16 gap-y-12 pt-28 pb-40 sm:pb-44 lg:grid-cols-12 lg:pt-36 lg:pb-48">
        <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
          <motion.div {...rise(0)} className="w-full max-w-[19rem] sm:max-w-md lg:max-w-[27rem] lg:-ml-3">
            <Image
              src="/brand/logo-full.png"
              alt={`${site.name} — ${site.descriptor}`}
              width={1467}
              height={589}
              priority
              sizes="(min-width: 1024px) 432px, (min-width: 640px) 448px, 304px"
              className="h-auto w-full"
            />
          </motion.div>

          <motion.h1
            {...rise(0.15)}
            id="hero-heading"
            className="display mt-10 text-[2.75rem] text-balance sm:text-6xl lg:mt-12 lg:text-[4.25rem] xl:text-[4.75rem]"
          >
            <span className="sr-only">{site.name}: </span>
            Building Value. <span className="italic text-navy-800 lg:block">Developing Excellence.</span>
          </motion.h1>

          <motion.p {...rise(0.28)} className="mt-7 max-w-xl text-base leading-relaxed text-navy-600 sm:text-lg">
            Advisory, development, sales, and leasing across commercial and residential real estate, led by Brockton
            native {principal.name}.
          </motion.p>

          <motion.div {...rise(0.4)} className="mt-10 flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row">
            <Link href="/#pathways" className="btn btn-primary w-full sm:w-auto">
              Explore Opportunities
            </Link>
            <Link href="/#contact" className="btn btn-outline w-full sm:w-auto">
              Speak With an Advisor
            </Link>
          </motion.div>

          {site.contact.phone ? (
            <motion.p {...rise(0.46)} className="mt-6 text-sm text-navy-600">
              Or call {principal.name.split(" ")[0]} directly:{" "}
              <a href={telHref(site.contact.phone)} className="link-rule font-semibold text-navy-900 tabular-nums">
                {site.contact.phone}
              </a>
            </motion.p>
          ) : null}

          {/* Compact principal card: phones and tablets */}
          <motion.figure
            {...rise(0.5)}
            className="mt-12 flex w-full max-w-sm items-center gap-5 border border-line bg-white/80 p-3 pr-6 text-left backdrop-blur-sm lg:hidden"
          >
            <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-mist">
              <Image src={principal.photo} alt={portraitAlt} fill sizes="80px" className="object-cover object-[50%_20%]" />
            </div>
            <figcaption>
              <span className="block text-[0.625rem] font-semibold uppercase tracking-[0.28em] text-gold-700">
                {principal.title}
              </span>
              <span className="mt-1.5 block font-serif text-2xl leading-tight text-navy-900">{principal.name}</span>
              <span className="mt-1 block text-sm text-navy-600">
                {site.location.city}, {site.location.regionName}
              </span>
            </figcaption>
          </motion.figure>
        </div>

        {/* Framed portrait: desktop */}
        <motion.figure {...rise(0.3)} className="relative hidden lg:col-span-5 lg:block">
          <div className="relative ml-auto w-full max-w-[26rem]">
            <div aria-hidden className="absolute -top-4 -right-4 h-full w-full border border-gold-500/70" />
            <div className="relative aspect-[4/5] overflow-hidden bg-mist shadow-[0_32px_64px_-36px_rgba(10,31,68,0.45)]">
              <Image
                src={principal.photo}
                alt={portraitAlt}
                fill
                priority
                sizes="(min-width: 1024px) 416px, 1px"
                className="object-cover object-[50%_22%]"
              />
            </div>
            <figcaption className="absolute -bottom-7 -left-8 bg-navy-900 px-7 py-5">
              <span className="block font-serif text-2xl leading-none text-white">{principal.name}</span>
              <span className="mt-2.5 flex items-center gap-3 text-[0.625rem] font-semibold uppercase tracking-[0.28em] text-gold-300">
                <span aria-hidden className="h-px w-6 bg-gold-400" />
                {principal.title}
              </span>
            </figcaption>
          </div>
        </motion.figure>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="absolute inset-x-0 bottom-0 border-t border-gold-500/50 bg-paper/80 backdrop-blur-sm"
      >
        <dl className="container-site grid grid-cols-1 divide-y divide-line text-center sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            ["Practice", "Advisory · Development · Sales · Leasing"],
            ["Sectors", "Commercial & Residential"],
            ["Based in", `${site.location.city}, ${site.location.regionName}`],
          ].map(([term, value], i) => (
            <div key={term} className={`py-4 sm:py-6 ${i > 0 ? "hidden sm:block" : ""}`}>
              <dt className="text-[0.625rem] font-semibold uppercase tracking-[0.3em] text-gold-700">{term}</dt>
              <dd className="mt-1.5 font-serif text-lg text-navy-900 sm:text-xl">{value}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
}
