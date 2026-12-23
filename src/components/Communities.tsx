"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { areaPhoto } from "@/lib/content";
import { communities, marketAsOf, type Community } from "@/lib/communities";

const usd = (n: number | null) => (n == null ? "—" : `$${n.toLocaleString("en-US")}`);
const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const columns: { key: keyof Community; label: string; money?: boolean }[] = [
  { key: "name", label: "Community" },
  { key: "population", label: "Population" },
  { key: "income", label: "Household income", money: true },
  { key: "sfMedian", label: "Single-family median", money: true },
  { key: "condoMedian", label: "Condo median", money: true },
  { key: "pricePerSqft", label: "$ / sq ft", money: true },
  { key: "daysOnMarket", label: "Days on market" },
];

export function Communities() {
  const [activeId, setActiveId] = useState(communities[0].id);
  const [sort, setSort] = useState<{ key: keyof Community; dir: 1 | -1 }>({ key: "name", dir: 1 });
  const town = communities.find((c) => c.id === activeId) ?? communities[0];

  const sorted = [...communities].sort((a, b) => {
    const x = a[sort.key];
    const y = b[sort.key];
    if (x == null) return 1;
    if (y == null) return -1;
    return (typeof x === "string" ? x.localeCompare(y as string) : (x as number) - (y as number)) * sort.dir;
  });

  const stats = [
    ["Population", town.population.toLocaleString("en-US"), "2020 Census"],
    ["Median household income", usd(town.income), "estimate"],
    ["Single-family median price", usd(town.sfMedian), "2026 YTD"],
    ["Condominium median price", usd(town.condoMedian), "2026 YTD"],
    ["Average price per sq ft", usd(town.pricePerSqft), "all home types"],
    ["Days on market", String(town.daysOnMarket), `${town.sfSales} single-family sales YTD`],
  ];

  return (
    <section id="communities" aria-labelledby="area-heading" className="on-dark relative isolate overflow-hidden bg-navy-950 text-white">
      <Image src={areaPhoto} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-35" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-950/80 via-navy-950/90 to-navy-950" />
      <div className="container-site section">
        <div className="max-w-3xl">
          <p className="eyebrow">Where we work</p>
          <h2 id="area-heading" className="display mt-6 text-[2.5rem] text-balance sm:text-5xl lg:text-[3.75rem]">
            Rooted in the City of Champions. Working across the South Shore.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Select a community for its history, demographics, market figures, highways, and schools.
          </p>
        </div>

        <div role="tablist" aria-label="Communities" className="mt-12 flex flex-wrap gap-3">
          {communities.map((c) => {
            const selected = c.id === town.id;
            return (
              <button
                key={c.id}
                role="tab"
                type="button"
                id={`town-tab-${c.id}`}
                aria-selected={selected}
                aria-controls="town-panel"
                onClick={() => setActiveId(c.id)}
                className={`min-h-11 border px-4 py-2.5 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ${
                  selected ? "border-gold-500 bg-gold-500 text-navy-950" : "border-white/30 text-white hover:border-gold-400 hover:text-gold-300"
                }`}
              >
                {c.name}
              </button>
            );
          })}
        </div>

        <div id="town-panel" role="tabpanel" aria-labelledby={`town-tab-${town.id}`} className="mt-8 bg-paper text-navy-900">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={town.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="grid gap-10 p-8 sm:p-12 lg:grid-cols-12 lg:gap-14"
            >
              <div className="lg:col-span-5">
                <p className="text-[0.625rem] font-semibold uppercase tracking-[0.28em] text-gold-700">
                  {town.county} · Incorporated {town.incorporated}
                </p>
                <h3 className="display mt-4 text-5xl">{town.name}</h3>
                <p className="mt-5 leading-relaxed text-navy-600">{town.history}</p>
                <dl className="mt-8 space-y-5 border-t border-gold-500/60 pt-7 text-sm">
                  {[
                    ["Highways", town.highways],
                    ["Transit", town.transit],
                    ["Schools", town.schools],
                  ].map(([term, value]) => (
                    <div key={term}>
                      <dt className="field-label">{term}</dt>
                      <dd className="mt-1.5 leading-relaxed text-navy-900">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="lg:col-span-7">
                <dl className="grid grid-cols-2 gap-px border border-line bg-line">
                  {stats.map(([label, value, note]) => (
                    <div key={label} className="bg-white p-5 sm:p-6">
                      <dt className="text-xs leading-snug text-navy-600">{label}</dt>
                      <dd className="mt-2 font-serif text-3xl tabular-nums sm:text-4xl">{value}</dd>
                      <dd className="mt-1 text-[0.6875rem] tracking-wide text-gold-700">{note}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      window.dispatchEvent(new CustomEvent("mt:estimate-town", { detail: town.id }));
                      go("analyzer");
                    }}
                  >
                    Estimate a Home in {town.name}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => {
                      window.dispatchEvent(
                        new CustomEvent("mt:prefill", {
                          detail: { interest: "Advisory", message: `I would like to discuss real estate in ${town.name}.` },
                        }),
                      );
                      go("contact");
                    }}
                  >
                    Ask About {town.name}
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <details className="group mt-8 border border-white/25">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between px-6 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-white [&::-webkit-details-marker]:hidden">
            Compare all twelve communities
            <span aria-hidden className="text-gold-400 transition-transform duration-300 group-open:rotate-45">+</span>
          </summary>
          <div className="overflow-x-auto bg-paper text-navy-900">
            <table className="w-full min-w-[46rem] text-left text-sm">
              <caption className="sr-only">Community comparison. Select a column heading to sort.</caption>
              <thead>
                <tr className="border-b border-gold-500/60">
                  {columns.map((col) => (
                    <th key={col.key} scope="col" aria-sort={sort.key === col.key ? (sort.dir === 1 ? "ascending" : "descending") : "none"} className="p-0">
                      <button
                        type="button"
                        onClick={() => setSort((s) => ({ key: col.key, dir: s.key === col.key ? (s.dir === 1 ? -1 : 1) : col.key === "name" ? 1 : -1 }))}
                        className="flex min-h-12 w-full items-center gap-1.5 px-4 text-left text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-navy-600 hover:text-navy-900"
                      >
                        {col.label}
                        <span aria-hidden className="text-gold-600">{sort.key === col.key ? (sort.dir === 1 ? "↑" : "↓") : ""}</span>
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sorted.map((c) => (
                  <tr key={c.id} className={`border-b border-line ${c.id === town.id ? "bg-mist" : ""}`}>
                    {columns.map((col) => {
                      const v = c[col.key];
                      return col.key === "name" ? (
                        <th key={col.key} scope="row" className="px-4 py-3 font-serif text-lg font-medium">
                          <button type="button" className="link-rule" onClick={() => { setActiveId(c.id); go("communities"); }}>
                            {c.name}
                          </button>
                        </th>
                      ) : (
                        <td key={col.key} className="px-4 py-3 tabular-nums">
                          {col.money ? usd(v as number | null) : (v as number).toLocaleString("en-US")}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>

        <p className="mt-6 max-w-4xl text-xs leading-relaxed text-white/60">
          Sources: population, U.S. Census Bureau 2020 Census. Median sale prices, days on market, and sales counts,
          Massachusetts Association of Realtors, {marketAsOf}. Household income and price per square foot, Homes.com
          estimates retrieved December 2026; a dash means no figure was published. Figures are provided for general
          information and should be independently verified.
        </p>
      </div>
    </section>
  );
}
