import type { Metadata } from "next";
import Image from "next/image";
import { GoldRule } from "@/components/GoldRule";
import { PrintButton } from "@/components/PrintButton";
import { differentiators, process, services } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Capabilities Brief",
  description: `A one-page summary of ${site.name}: services, approach, and how to reach us.`,
  alternates: { canonical: "/brief" },
};

export default function BriefPage() {
  const { phone, email } = site.contact;
  return (
    <article className="container-site max-w-4xl pt-36 pb-24 lg:pt-44 print:max-w-none print:p-0">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Image src="/brand/logo-full.png" alt={`${site.name} — ${site.descriptor}`} width={1467} height={589} sizes="288px" className="h-auto w-64" />
        <PrintButton />
      </div>
      <GoldRule label="Capabilities Brief" className="mt-10" />

      <h1 className="display mt-10 text-4xl text-balance sm:text-5xl">{site.tagline}</h1>
      <p className="mt-5 max-w-3xl leading-relaxed text-navy-600">
        {site.name} is a real estate advisory and development practice based in {site.location.city},{" "}
        {site.location.regionName}, led by {site.principal.name}. We serve owners, investors, businesses, and
        residents across commercial and residential property.
      </p>

      <h2 className="mt-12 text-[0.6875rem] font-semibold uppercase tracking-[0.28em] text-gold-700">Services</h2>
      <div className="mt-5 grid gap-x-10 gap-y-7 sm:grid-cols-2">
        {services.map((s) => (
          <div key={s.id} className="break-inside-avoid border-t border-gold-500/60 pt-4">
            <h3 className="font-serif text-2xl text-navy-900">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-navy-600">{s.summary}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-12 text-[0.6875rem] font-semibold uppercase tracking-[0.28em] text-gold-700">Why {site.name}</h2>
      <ul className="mt-5 grid gap-x-10 gap-y-4 sm:grid-cols-2">
        {differentiators.map((d) => (
          <li key={d.title} className="break-inside-avoid text-sm leading-relaxed text-navy-600">
            <strong className="font-semibold text-navy-900">{d.title}.</strong> {d.body}
          </li>
        ))}
      </ul>

      <h2 className="mt-12 text-[0.6875rem] font-semibold uppercase tracking-[0.28em] text-gold-700">Our process</h2>
      <p className="mt-4 font-serif text-2xl text-navy-900">{process.map((p) => p.title).join("  ·  ")}</p>

      <GoldRule className="mt-12" />
      <div className="mt-8 flex flex-wrap justify-between gap-6 text-sm text-navy-900">
        <p>
          <strong className="font-semibold">{site.principal.name}</strong>, {site.principal.title}
          <br />
          {site.location.city}, {site.location.regionName}
        </p>
        <p className="sm:text-right">
          {phone ? (
            <>
              {phone}
              <br />
            </>
          ) : null}
          {email ? (
            <>
              {email}
              <br />
            </>
          ) : null}
          {site.url.replace(/^https?:\/\//, "")}
        </p>
      </div>
    </article>
  );
}
