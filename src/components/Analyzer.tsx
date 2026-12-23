"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const pct = (n: number) => (Number.isFinite(n) ? `${(n * 100).toFixed(1)}%` : "—");

const fields = [
  { key: "price", label: "Purchase price", prefix: "$", step: 5000, min: 0 },
  { key: "down", label: "Down payment", suffix: "%", step: 1, min: 0, max: 100 },
  { key: "rate", label: "Interest rate", suffix: "%", step: 0.125, min: 0, max: 25 },
  { key: "term", label: "Loan term", suffix: "yrs", step: 1, min: 1, max: 40 },
  { key: "rent", label: "Monthly rental income", prefix: "$", step: 100, min: 0 },
  { key: "vacancy", label: "Vacancy allowance", suffix: "%", step: 1, min: 0, max: 100 },
  { key: "expenses", label: "Annual operating expenses", prefix: "$", step: 500, min: 0 },
] as const;

type Key = (typeof fields)[number]["key"];

export function Analyzer() {
  const [v, setV] = useState<Record<Key, number>>({
    price: 650000,
    down: 25,
    rate: 6.75,
    term: 30,
    rent: 6200,
    vacancy: 5,
    expenses: 18000,
  });

  const loan = v.price * (1 - v.down / 100);
  const r = v.rate / 100 / 12;
  const n = v.term * 12;
  const payment = n > 0 ? (r > 0 ? (loan * r) / (1 - Math.pow(1 + r, -n)) : loan / n) : 0;
  const noi = v.rent * 12 * (1 - v.vacancy / 100) - v.expenses;
  const debt = payment * 12;
  const cashFlow = noi - debt;
  const equity = v.price * (v.down / 100);

  const results = [
    { label: "Net operating income", value: usd.format(noi), note: "per year" },
    { label: "Cap rate", value: v.price > 0 ? pct(noi / v.price) : "—", note: "NOI ÷ price" },
    { label: "Monthly loan payment", value: usd.format(payment), note: "principal & interest" },
    { label: "Annual cash flow", value: usd.format(cashFlow), note: "after debt service" },
    { label: "Cash-on-cash return", value: equity > 0 ? pct(cashFlow / equity) : "—", note: "cash flow ÷ cash invested" },
    { label: "Debt service coverage", value: debt > 0 ? `${(noi / debt).toFixed(2)}x` : "—", note: "NOI ÷ debt service" },
  ];

  return (
    <section id="analyzer" aria-labelledby="analyzer-heading" className="section bg-mist">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">Client Tools</p>
          <h2 id="analyzer-heading" className="display mt-6 text-[2.5rem] text-balance sm:text-5xl lg:text-[3.5rem]">
            Investment analyzer
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-navy-600 sm:text-lg">
            Test the numbers on an income property the way we do: income, expenses, and financing, reduced to the
            measures that matter.
          </p>

          <form className="mt-10 grid grid-cols-2 gap-x-8 gap-y-7" onSubmit={(e) => e.preventDefault()}>
            {fields.map((f) => (
              <div key={f.key} className={f.key === "price" || f.key === "expenses" ? "col-span-2" : ""}>
                <label htmlFor={`an-${f.key}`} className="field-label">
                  {f.label}
                </label>
                <div className="flex items-baseline gap-2 border-b border-navy-500 focus-within:border-gold-600">
                  {"prefix" in f ? <span className="text-navy-600">{f.prefix}</span> : null}
                  <input
                    id={`an-${f.key}`}
                    type="number"
                    inputMode="decimal"
                    min={f.min}
                    max={"max" in f ? f.max : undefined}
                    step={f.step}
                    value={Number.isFinite(v[f.key]) ? v[f.key] : ""}
                    onChange={(e) => setV((prev) => ({ ...prev, [f.key]: e.target.value === "" ? NaN : Math.max(0, Number(e.target.value)) }))}
                    className="w-full min-w-0 bg-transparent py-3 text-base text-navy-900 tabular-nums focus:outline-none"
                  />
                  {"suffix" in f ? <span className="text-sm text-navy-600">{f.suffix}</span> : null}
                </div>
              </div>
            ))}
          </form>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-7">
          <div className="on-dark h-full bg-navy-900 p-8 text-white sm:p-12">
            <p className="text-[0.625rem] font-semibold uppercase tracking-[0.3em] text-gold-400">Projected performance</p>
            <dl aria-live="polite" className="mt-8 grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {results.map((row) => (
                <div key={row.label} className="border-t border-gold-500/50 pt-5">
                  <dt className="text-sm text-white/75">{row.label}</dt>
                  <dd className="mt-2 font-serif text-4xl tabular-nums text-white lg:text-[2.75rem]">{row.value}</dd>
                  <dd className="mt-1 text-xs tracking-wide text-gold-300">{row.note}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 border-t border-white/15 pt-6 text-xs leading-relaxed text-white/65">
              Illustrative estimates only, based on the figures you enter. Excludes taxes on income, closing costs,
              reserves, and capital expenditures. Not financial, tax, or lending advice. Speak with us and your own
              advisors before making an investment decision.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
