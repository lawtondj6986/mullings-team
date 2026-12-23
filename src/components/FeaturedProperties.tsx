import Link from "next/link";
import { properties } from "@/lib/content";
import { PropertyGrid } from "./PropertyGrid";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function FeaturedProperties() {
  return (
    <section id="properties" aria-labelledby="properties-heading" className="section bg-mist">
      <div className="container-site">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="properties-heading"
            eyebrow="Portfolio"
            title="Featured properties"
            intro="A selection of commercial and residential opportunities for sale, for lease, and in development."
          />
          <Reveal className="hidden shrink-0 lg:block">
            <Link href="/properties" className="btn btn-outline">
              View All
            </Link>
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <PropertyGrid properties={properties} limit={6} />
        </Reveal>

        <div className="mt-12 text-center lg:hidden">
          <Link href="/properties" className="btn btn-outline w-full sm:w-auto">
            View All Properties
          </Link>
        </div>
      </div>
    </section>
  );
}
