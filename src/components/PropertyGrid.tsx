"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { Property, Sector } from "@/lib/content";
import { ArchitecturalArt } from "./ArchitecturalArt";

const filters = ["All", "Commercial", "Residential"] as const;
type Filter = (typeof filters)[number];

function PropertyCard({ property }: { property: Property }) {
  return (
    <article className="group relative flex h-full flex-col border border-line bg-white transition-[border-color,box-shadow] duration-500 ease-refined hover:border-gold-500 hover:shadow-[0_24px_48px_-28px_rgba(10,31,68,0.35)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-mist">
        {property.image ? (
          <Image
            src={property.image}
            alt={`${property.title}, ${property.location}`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-[900ms] ease-refined group-hover:scale-[1.04]"
          />
        ) : (
          <ArchitecturalArt
            variant={property.art}
            className="absolute inset-0 h-full w-full transition-transform duration-[900ms] ease-refined group-hover:scale-[1.04]"
          />
        )}
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
          <span className="bg-navy-900 px-3 py-1.5 text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-gold-300">
            {property.status}
          </span>
          {property.sample ? (
            <span className="border border-navy-900/25 bg-paper/90 px-3 py-1.5 text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-navy-600">
              Sample
            </span>
          ) : null}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="text-[0.625rem] font-semibold uppercase tracking-[0.26em] text-gold-700">
          {property.sector} · {property.type}
        </p>
        <h3 className="display mt-3 text-[1.75rem]">{property.title}</h3>
        <p className="mt-2 text-sm text-navy-600">{property.location}</p>
        <div aria-hidden className="mt-6 h-px w-10 bg-gold-500 transition-[width] duration-500 ease-refined group-hover:w-full" />
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-navy-900">
          {property.specs.map((spec) => (
            <li key={spec}>{spec}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function PropertyGrid({ properties, limit }: { properties: Property[]; limit?: number }) {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = properties.filter((p) => filter === "All" || p.sector === (filter as Sector)).slice(0, limit);

  return (
    <div>
      <div role="group" aria-label="Filter properties by sector" className="flex flex-wrap gap-x-8 gap-y-2 border-b border-line">
        {filters.map((name) => {
          const active = name === filter;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(name)}
              className={`relative -mb-px min-h-12 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ${
                active ? "text-navy-900" : "text-navy-500 hover:text-navy-900"
              }`}
            >
              {name}
              {active ? (
                <motion.span layoutId="filter-rule" className="absolute inset-x-0 bottom-0 h-0.5 bg-gold-500" />
              ) : null}
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {filter === "All" ? "" : filter.toLowerCase()} properties
      </p>

      <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((property) => (
            <motion.li
              key={property.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
            >
              <PropertyCard property={property} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
