import type { Metadata } from "next";
import Link from "next/link";
import { PropertyGrid } from "@/components/PropertyGrid";
import { properties } from "@/lib/content";

export const metadata: Metadata = {
  title: "Portfolio Focus",
  description:
    "The commercial and residential asset classes The Mullings Team advises on, develops, sells, and leases in Brockton and the South Shore of Massachusetts.",
  alternates: { canonical: "/properties" },
};

export default function PropertiesPage() {
  return (
    <>
      <section className="container-site pt-40 pb-24 lg:pt-48 lg:pb-32">
        <p className="eyebrow">Portfolio</p>
        <h1 className="display mt-6 text-5xl text-balance lg:text-7xl">Portfolio focus</h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-navy-600 sm:text-lg">
          The commercial and residential asset classes we advise on, develop, sell, and lease. Current availabilities are shared directly with clients.
        </p>
        <div className="mt-14">
          <PropertyGrid properties={properties} />
        </div>
      </section>
      <section className="on-dark bg-navy-900 text-white">
        <div className="container-site flex flex-col items-start justify-between gap-8 py-16 lg:flex-row lg:items-center lg:py-20">
          <h2 className="display max-w-2xl text-4xl text-balance lg:text-5xl">
            Seeking something specific? Many opportunities are never publicly listed.
          </h2>
          <Link href="/#contact" className="btn btn-gold shrink-0">
            Inquire Privately
          </Link>
        </div>
      </section>
    </>
  );
}
