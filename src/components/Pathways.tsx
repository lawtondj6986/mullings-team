"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { pathways } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

/** Sends the chosen pathway to the inquiry form, then scrolls to it. */
function startInquiry(interest: string, message: string) {
  window.dispatchEvent(new CustomEvent("mt:prefill", { detail: { interest, message } }));
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
}

export function Pathways() {
  const [activeId, setActiveId] = useState<string>(pathways[0].id);
  const active = pathways.find((p) => p.id === activeId) ?? pathways[0];

  return (
    <section id="pathways" aria-labelledby="pathways-heading" className="section bg-mist">
      <div className="container-site">
        <SectionHeading
          id="pathways-heading"
          eyebrow="Where to begin"
          title="How can we help?"
          intro="Choose what you are looking to do. We will show you how we approach it."
        />

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          <div role="tablist" aria-label="What are you looking to do?" aria-orientation="vertical" className="grid grid-cols-2 gap-px self-start border border-line bg-line sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
            {pathways.map((p, i) => {
              const selected = p.id === active.id;
              return (
                <button
                  key={p.id}
                  role="tab"
                  type="button"
                  id={`pathway-tab-${p.id}`}
                  aria-selected={selected}
                  aria-controls="pathway-panel"
                  onClick={() => setActiveId(p.id)}
                  className={`flex min-h-14 items-center gap-4 px-5 py-4 text-left transition-colors duration-300 ${
                    selected ? "bg-navy-900 text-white" : "bg-white text-navy-900 hover:bg-paper"
                  }`}
                >
                  <span className={`text-[0.625rem] font-semibold tracking-[0.2em] ${selected ? "text-gold-400" : "text-gold-700"}`}>
                    0{i + 1}
                  </span>
                  <span className="font-serif text-xl leading-tight">{p.label}</span>
                </button>
              );
            })}
          </div>

          <div id="pathway-panel" role="tabpanel" aria-labelledby={`pathway-tab-${active.id}`} className="border border-line bg-white p-8 sm:p-12 lg:col-span-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <p className="text-[0.625rem] font-semibold uppercase tracking-[0.28em] text-gold-700">{active.interest}</p>
                <h3 className="display mt-4 text-[2rem] text-balance lg:text-[2.5rem]">{active.title}</h3>
                <p className="mt-5 max-w-2xl leading-relaxed text-navy-600">{active.body}</p>
                <ol className="mt-9 grid gap-6 border-t border-gold-500/60 pt-8 sm:grid-cols-3">
                  {active.steps.map((step, i) => (
                    <li key={step}>
                      <span className="font-serif text-3xl text-gold-600">{i + 1}</span>
                      <p className="mt-2 text-sm leading-relaxed text-navy-900">{step}</p>
                    </li>
                  ))}
                </ol>
                <button type="button" onClick={() => startInquiry(active.interest, active.message)} className="btn btn-primary mt-10 w-full sm:w-auto">
                  Discuss This With Us
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
