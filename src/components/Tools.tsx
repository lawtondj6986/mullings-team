"use client";

import { useEffect, useState } from "react";
import { communities, marketAsOf, regionalPricePerSqft } from "@/lib/communities";

type Values = Record<string, number | string>;
type Field =
  | { key: string; label: string; kind: "number"; prefix?: string; suffix?: string; step?: number; wide?: boolean }
  | { key: string; label: string; kind: "select"; options: { value: string; label: string }[]; wide?: boolean }
  | { key: string; label: string; kind: "text"; placeholder?: string; wide?: boolean };
type Result = { label: string; value: string; note?: string; primary?: boolean };
type Tool = {
  id: string;
  label: string;
  title: string;
  intro: string;
  interest: string;
  cta: string;
  fields: Field[];
  defaults: Values;
  compute: (v: Values) => Result[];
  footnote: string;
};

const usd = (n: number) => (Number.isFinite(n) ? `$${Math.round(n).toLocaleString("en-US")}` : "—");
const pct = (n: number) => (Number.isFinite(n) ? `${(n * 100).toFixed(1)}%` : "—");
const num = (v: Values, key: string) => {
  const n = Number(v[key]);
  return Number.isFinite(n) ? n : 0;
};
/** Monthly principal-and-interest payment. */
const payment = (loan: number, ratePct: number, years: number) => {
  const r = ratePct / 100 / 12;
  const n = years * 12;
  if (n <= 0) return 0;
  return r > 0 ? (loan * r) / (1 - Math.pow(1 + r, -n)) : loan / n;
};
const round = (n: number, to: number) => Math.round(n / to) * to;

const conditions = [
  { value: "0.9", label: "Needs work" },
  { value: "1", label: "Average" },
  { value: "1.06", label: "Updated" },
  { value: "1.12", label: "Fully renovated or new" },
];

const general =
  "Illustrative estimates only, based on the figures you enter. Not financial, tax, legal, or lending advice. Speak with us and your own advisors before making a decision.";

const tools: Tool[] = [
  {
    id: "estimate",
    label: "Property Estimate",
    title: "What is your property worth?",
    intro: "A preliminary value range built from current local sales data. For a precise figure, request a complimentary valuation from the team.",
    interest: "Sales",
    cta: "Request a Precise Valuation",
    fields: [
      { key: "town", label: "Community", kind: "select", options: communities.map((c) => ({ value: c.id, label: c.name })) },
      {
        key: "type",
        label: "Property type",
        kind: "select",
        options: [
          { value: "Single-family", label: "Single-family" },
          { value: "Condominium", label: "Condominium / townhome" },
          { value: "Multi-family", label: "Multi-family (2–4 units)" },
        ],
      },
      { key: "address", label: "Street address (optional)", kind: "text", placeholder: "123 Main Street", wide: true },
      { key: "sqft", label: "Living area", kind: "number", suffix: "sq ft", step: 50 },
      { key: "condition", label: "Condition", kind: "select", options: conditions },
      { key: "beds", label: "Bedrooms", kind: "number", step: 1 },
      { key: "baths", label: "Bathrooms", kind: "number", step: 0.5 },
    ],
    defaults: { town: "brockton", type: "Single-family", address: "", sqft: 1600, condition: "1", beds: 3, baths: 2 },
    compute: (v) => {
      const town = communities.find((c) => c.id === v.town) ?? communities[0];
      const psf = town.pricePerSqft ?? regionalPricePerSqft;
      const mid = num(v, "sqft") * psf * Number(v.condition);
      const condo = v.type === "Condominium";
      return [
        { label: "Preliminary value range", value: `${usd(round(mid * 0.9, 1000))} – ${usd(round(mid * 1.1, 1000))}`, note: "midpoint ±10%", primary: true },
        { label: "Midpoint", value: usd(round(mid, 1000)), note: "living area × local price per sq ft × condition" },
        { label: `Price per sq ft, ${town.name}`, value: usd(psf), note: town.pricePerSqft ? "average, all home types" : "regional average (no town figure published)" },
        {
          label: `${town.name} ${condo ? "condominium" : "single-family"} median`,
          value: usd(condo ? town.condoMedian : town.sfMedian),
          note: `median sale price, ${marketAsOf}`,
        },
      ];
    },
    footnote:
      "This is a preliminary range, not an appraisal or a comparative market analysis. It reflects town-wide averages and cannot account for location within the town, lot, layout, or features. Sources: Massachusetts Association of Realtors and Homes.com.",
  },
  {
    id: "payment",
    label: "Home Payment",
    title: "Monthly home payment",
    intro: "Principal, interest, taxes, and insurance on a purchase, in one monthly figure.",
    interest: "Sales",
    cta: "Discuss a Purchase",
    fields: [
      { key: "price", label: "Purchase price", kind: "number", prefix: "$", step: 5000, wide: true },
      { key: "down", label: "Down payment", kind: "number", suffix: "%", step: 1 },
      { key: "rate", label: "Interest rate", kind: "number", suffix: "%", step: 0.125 },
      { key: "term", label: "Loan term", kind: "number", suffix: "yrs", step: 5 },
      { key: "hoa", label: "Monthly HOA / condo fee", kind: "number", prefix: "$", step: 25 },
      { key: "tax", label: "Annual property tax", kind: "number", prefix: "$", step: 100 },
      { key: "ins", label: "Annual insurance", kind: "number", prefix: "$", step: 100 },
    ],
    defaults: { price: 550000, down: 10, rate: 6.5, term: 30, hoa: 0, tax: 6600, ins: 2200 },
    compute: (v) => {
      const loan = num(v, "price") * (1 - num(v, "down") / 100);
      const pi = payment(loan, num(v, "rate"), num(v, "term"));
      const total = pi + num(v, "tax") / 12 + num(v, "ins") / 12 + num(v, "hoa");
      return [
        { label: "Total monthly payment", value: usd(total), note: "principal, interest, taxes, insurance, fees", primary: true },
        { label: "Principal & interest", value: usd(pi), note: "per month" },
        { label: "Taxes & insurance", value: usd(num(v, "tax") / 12 + num(v, "ins") / 12), note: "per month" },
        { label: "Loan amount", value: usd(loan), note: `${usd(num(v, "price") - loan)} down` },
      ];
    },
    footnote: `${general} Excludes mortgage insurance, which usually applies with less than 20% down.`,
  },
  {
    id: "afford",
    label: "Affordability",
    title: "How much home can you afford?",
    intro: "A purchase budget based on the income and debt guidelines lenders commonly apply.",
    interest: "Sales",
    cta: "Plan a Purchase With Us",
    fields: [
      { key: "income", label: "Annual household income", kind: "number", prefix: "$", step: 1000, wide: true },
      { key: "debts", label: "Monthly debt payments", kind: "number", prefix: "$", step: 50 },
      { key: "cash", label: "Down payment available", kind: "number", prefix: "$", step: 1000 },
      { key: "rate", label: "Interest rate", kind: "number", suffix: "%", step: 0.125 },
      { key: "term", label: "Loan term", kind: "number", suffix: "yrs", step: 5 },
    ],
    defaults: { income: 120000, debts: 500, cash: 60000, rate: 6.5, term: 30 },
    compute: (v) => {
      const gross = num(v, "income") / 12;
      const front = gross * 0.28;
      const back = gross * 0.36 - num(v, "debts");
      const budget = Math.max(0, Math.min(front, back));
      const k = payment(1, num(v, "rate"), num(v, "term"));
      const carry = 0.016 / 12; // taxes and insurance, about 1.6% of price a year
      const price = k + carry > 0 ? Math.max(0, (budget + num(v, "cash") * k) / (k + carry)) : 0;
      return [
        { label: "Estimated purchase budget", value: usd(round(price, 1000)), note: "with your down payment", primary: true },
        { label: "Monthly housing budget", value: usd(budget), note: back < front ? "limited by total debt (36% guideline)" : "28% of gross monthly income" },
        { label: "Loan amount", value: usd(Math.max(0, price - num(v, "cash"))), note: "at the budget above" },
        { label: "Down payment", value: price > 0 ? pct(num(v, "cash") / price) : "—", note: "of purchase price" },
      ];
    },
    footnote: `${general} Uses the common 28% / 36% guidelines and assumes taxes and insurance of about 1.6% of the price per year. Lender approval depends on credit, loan program, and other factors.`,
  },
  {
    id: "net",
    label: "Seller Net",
    title: "Seller net proceeds",
    intro: "What you would take home from a sale after the mortgage payoff and the usual costs.",
    interest: "Sales",
    cta: "Discuss Selling With Us",
    fields: [
      { key: "price", label: "Expected sale price", kind: "number", prefix: "$", step: 5000, wide: true },
      { key: "payoff", label: "Mortgage payoff", kind: "number", prefix: "$", step: 1000 },
      { key: "fee", label: "Brokerage fee", kind: "number", suffix: "%", step: 0.25 },
      { key: "other", label: "Legal & closing costs", kind: "number", prefix: "$", step: 100 },
      { key: "credits", label: "Repairs & buyer credits", kind: "number", prefix: "$", step: 500 },
    ],
    defaults: { price: 550000, payoff: 240000, fee: 5, other: 2500, credits: 0 },
    compute: (v) => {
      const price = num(v, "price");
      const fee = (price * num(v, "fee")) / 100;
      const stamps = (price / 1000) * 4.56;
      const net = price - num(v, "payoff") - fee - stamps - num(v, "other") - num(v, "credits");
      return [
        { label: "Estimated net proceeds", value: usd(net), note: "before any taxes on the gain", primary: true },
        { label: "Brokerage fee", value: usd(fee), note: `${num(v, "fee")}% of sale price; fees are negotiable` },
        { label: "Massachusetts deed excise", value: usd(stamps), note: "$4.56 per $1,000 of sale price" },
        { label: "Mortgage payoff & other costs", value: usd(num(v, "payoff") + num(v, "other") + num(v, "credits")), note: "as entered" },
      ];
    },
    footnote: `${general} The deed excise shown is the standard Massachusetts rate; your attorney will confirm exact closing figures.`,
  },
  {
    id: "lease",
    label: "Lease Cost",
    title: "Commercial lease cost",
    intro: "Translate a quoted rent per square foot into monthly, annual, and full-term occupancy cost.",
    interest: "Leasing",
    cta: "Discuss Space With Us",
    fields: [
      { key: "sf", label: "Space", kind: "number", suffix: "sq ft", step: 100, wide: true },
      { key: "base", label: "Base rent", kind: "number", prefix: "$", suffix: "/ sq ft / yr", step: 0.5 },
      { key: "nnn", label: "NNN / CAM charges", kind: "number", prefix: "$", suffix: "/ sq ft / yr", step: 0.25 },
      { key: "term", label: "Lease term", kind: "number", suffix: "yrs", step: 1 },
      { key: "esc", label: "Annual escalation", kind: "number", suffix: "%", step: 0.5 },
    ],
    defaults: { sf: 2500, base: 22, nnn: 6, term: 5, esc: 3 },
    compute: (v) => {
      const sf = num(v, "sf");
      const years = Math.max(0, Math.round(num(v, "term")));
      const year1 = sf * (num(v, "base") + num(v, "nnn"));
      let total = 0;
      for (let y = 0; y < years; y++) total += sf * (num(v, "base") * Math.pow(1 + num(v, "esc") / 100, y) + num(v, "nnn"));
      return [
        { label: "Monthly cost, year one", value: usd(year1 / 12), note: "base rent plus NNN / CAM", primary: true },
        { label: "Annual cost, year one", value: usd(year1), note: `${usd(num(v, "base") + num(v, "nnn"))} per sq ft all-in` },
        { label: "Total over the term", value: usd(total), note: `${years} years with escalations on base rent` },
        { label: "Average monthly cost", value: years > 0 ? usd(total / years / 12) : "—", note: "across the full term" },
      ];
    },
    footnote: `${general} Excludes utilities, build-out, and any free-rent or improvement allowances, which we negotiate on your behalf.`,
  },
  {
    id: "invest",
    label: "Investment",
    title: "Investment analyzer",
    intro: "Test the numbers on an income property: income, expenses, and financing, reduced to the measures that matter.",
    interest: "Advisory",
    cta: "Review a Deal With Us",
    fields: [
      { key: "price", label: "Purchase price", kind: "number", prefix: "$", step: 5000, wide: true },
      { key: "down", label: "Down payment", kind: "number", suffix: "%", step: 1 },
      { key: "rate", label: "Interest rate", kind: "number", suffix: "%", step: 0.125 },
      { key: "term", label: "Loan term", kind: "number", suffix: "yrs", step: 5 },
      { key: "vacancy", label: "Vacancy allowance", kind: "number", suffix: "%", step: 1 },
      { key: "rent", label: "Monthly rental income", kind: "number", prefix: "$", step: 100 },
      { key: "expenses", label: "Annual operating expenses", kind: "number", prefix: "$", step: 500 },
    ],
    defaults: { price: 650000, down: 25, rate: 6.75, term: 30, vacancy: 5, rent: 6200, expenses: 18000 },
    compute: (v) => {
      const price = num(v, "price");
      const equity = (price * num(v, "down")) / 100;
      const debt = payment(price - equity, num(v, "rate"), num(v, "term")) * 12;
      const noi = num(v, "rent") * 12 * (1 - num(v, "vacancy") / 100) - num(v, "expenses");
      return [
        { label: "Cap rate", value: price > 0 ? pct(noi / price) : "—", note: "net operating income ÷ price", primary: true },
        { label: "Net operating income", value: usd(noi), note: "per year" },
        { label: "Annual cash flow", value: usd(noi - debt), note: "after debt service" },
        { label: "Cash-on-cash return", value: equity > 0 ? pct((noi - debt) / equity) : "—", note: `debt coverage ${debt > 0 ? (noi / debt).toFixed(2) : "—"}x` },
      ];
    },
    footnote: `${general} Excludes income taxes, closing costs, reserves, and capital expenditures.`,
  },
];

export function Tools({ addressLookup = false }: { addressLookup?: boolean }) {
  const [activeId, setActiveId] = useState(tools[0].id);
  const [all, setAll] = useState<Record<string, Values>>(() => Object.fromEntries(tools.map((t) => [t.id, t.defaults])));
  const [avm, setAvm] = useState<{ state: "idle" | "loading" | "none" } | { state: "found"; text: string }>({ state: "idle" });

  const tool = tools.find((t) => t.id === activeId) ?? tools[0];
  const v = all[tool.id];
  const results = tool.compute(v);
  const set = (key: string, value: number | string) => {
    setAll((prev) => ({ ...prev, [tool.id]: { ...prev[tool.id], [key]: value } }));
    if (key === "address") setAvm({ state: "idle" });
  };

  // A community profile can hand its town to the estimator.
  useEffect(() => {
    const onTown = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      setActiveId("estimate");
      setAll((prev) => ({ ...prev, estimate: { ...prev.estimate, town: id } }));
    };
    window.addEventListener("mt:estimate-town", onTown);
    return () => window.removeEventListener("mt:estimate-town", onTown);
  }, []);

  async function lookUp() {
    setAvm({ state: "loading" });
    try {
      const town = communities.find((c) => c.id === v.town)?.name ?? "";
      const res = await fetch(`/api/estimate?address=${encodeURIComponent(`${v.address}, ${town}, MA`)}`);
      if (!res.ok) return setAvm({ state: "none" });
      const d = (await res.json()) as { price: number; low: number | null; high: number | null };
      setAvm({ state: "found", text: d.low && d.high ? `${usd(d.price)} (range ${usd(d.low)} – ${usd(d.high)})` : usd(d.price) });
    } catch {
      setAvm({ state: "none" });
    }
  }

  function sendToTeam() {
    const inputs = tool.fields
      .map((f) => {
        const raw = v[f.key];
        if (raw === "" || raw == null) return null;
        const shown = f.kind === "select" ? f.options.find((o) => o.value === String(raw))?.label : String(raw);
        return `${f.label}: ${shown}`;
      })
      .filter(Boolean);
    const outputs = results.map((r) => `${r.label}: ${r.value}`);
    const message = [`${tool.title} (from the website tool)`, ...inputs, "—", ...outputs].join("\n");
    window.dispatchEvent(new CustomEvent("mt:prefill", { detail: { interest: tool.interest, message, replace: true } }));
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }

  const input = "w-full min-w-0 bg-transparent py-3 text-base text-navy-900 tabular-nums focus:outline-none";

  return (
    <section id="analyzer" aria-labelledby="tools-heading" className="section bg-mist">
      <div className="container-site">
        <div className="max-w-3xl">
          <p className="eyebrow">Client Tools</p>
          <h2 id="tools-heading" className="display mt-6 text-[2.5rem] text-balance sm:text-5xl lg:text-[3.5rem]">
            Run the numbers before you decide
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-navy-600 sm:text-lg">
            Six calculators for owners, buyers, tenants, and investors. Send any result to the team in one step.
          </p>
        </div>

        <div role="tablist" aria-label="Client tools" className="mt-12 flex gap-x-8 overflow-x-auto border-b border-line">
          {tools.map((t) => {
            const selected = t.id === tool.id;
            return (
              <button
                key={t.id}
                role="tab"
                type="button"
                id={`tool-tab-${t.id}`}
                aria-selected={selected}
                aria-controls="tool-panel"
                onClick={() => setActiveId(t.id)}
                className={`relative -mb-px min-h-12 shrink-0 border-b-2 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] whitespace-nowrap transition-colors duration-300 ${
                  selected ? "border-gold-500 text-navy-900" : "border-transparent text-navy-500 hover:text-navy-900"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div id="tool-panel" role="tabpanel" aria-labelledby={`tool-tab-${tool.id}`} className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h3 className="display text-[2rem] lg:text-[2.5rem]">{tool.title}</h3>
            <p className="mt-4 max-w-md leading-relaxed text-navy-600">{tool.intro}</p>
            <form className="mt-8 grid grid-cols-2 gap-x-8 gap-y-7" onSubmit={(e) => e.preventDefault()}>
              {tool.fields.map((f) => {
                const id = `tool-${tool.id}-${f.key}`;
                return (
                  <div key={f.key} className={f.wide ? "col-span-2" : ""}>
                    <label htmlFor={id} className="field-label">
                      {f.label}
                    </label>
                    {f.kind === "select" ? (
                      <select id={id} value={String(v[f.key])} onChange={(e) => set(f.key, e.target.value)} className="field">
                        {f.options.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <div className="flex items-baseline gap-2 border-b border-navy-500 focus-within:border-gold-600">
                        {f.kind === "number" && f.prefix ? <span className="text-navy-600">{f.prefix}</span> : null}
                        {f.kind === "number" ? (
                          <input
                            id={id}
                            type="number"
                            inputMode="decimal"
                            min={0}
                            step={f.step}
                            value={v[f.key] === "" ? "" : Number(v[f.key])}
                            onChange={(e) => set(f.key, e.target.value === "" ? "" : Math.max(0, Number(e.target.value)))}
                            className={input}
                          />
                        ) : (
                          <input id={id} type="text" autoComplete="street-address" maxLength={120} placeholder={f.placeholder} value={String(v[f.key])} onChange={(e) => set(f.key, e.target.value)} className={input} />
                        )}
                        {f.kind === "number" && f.suffix ? <span className="shrink-0 text-sm text-navy-600">{f.suffix}</span> : null}
                      </div>
                    )}
                  </div>
                );
              })}
            </form>
            {tool.id === "estimate" && addressLookup && String(v.address).trim().length >= 8 ? (
              <div className="mt-6">
                <button type="button" onClick={lookUp} disabled={avm.state === "loading"} className="btn btn-outline w-full sm:w-auto">
                  {avm.state === "loading" ? "Looking Up" : "Look Up This Address"}
                </button>
                <p role="status" aria-live="polite" className="mt-3 text-sm text-navy-900">
                  {avm.state === "found" ? `Automated estimate for this address: ${avm.text}. Source: RentCast.` : null}
                  {avm.state === "none" ? "No automated estimate is available for this address. The range shown is based on town data." : null}
                </p>
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-7">
            <div className="on-dark flex h-full flex-col bg-navy-900 p-8 text-white sm:p-12">
              <dl aria-live="polite" className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {results.map((row) => (
                  <div key={row.label} className={`border-t border-gold-500/50 pt-5 ${row.primary ? "sm:col-span-2" : ""}`}>
                    <dt className={row.primary ? "text-[0.625rem] font-semibold uppercase tracking-[0.3em] text-gold-400" : "text-sm text-white/75"}>{row.label}</dt>
                    <dd className={`mt-2 font-serif tabular-nums text-white ${row.primary ? "text-[2.5rem] leading-tight sm:text-6xl" : "text-3xl lg:text-4xl"}`}>{row.value}</dd>
                    {row.note ? <dd className="mt-1 text-xs tracking-wide text-gold-300">{row.note}</dd> : null}
                  </div>
                ))}
              </dl>
              <div className="mt-10 flex flex-1 flex-col justify-end">
                <button type="button" onClick={sendToTeam} className="btn btn-gold w-full sm:w-auto sm:self-start">
                  {tool.cta}
                </button>
                <p className="mt-8 border-t border-white/15 pt-6 text-xs leading-relaxed text-white/65">{tool.footnote}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
