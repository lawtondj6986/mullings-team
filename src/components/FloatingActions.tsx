"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { site, telHref } from "@/lib/site";

/** Phone: a persistent inquire bar. Desktop: a quiet back-to-top control. */
export function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const nearEnd = window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 500;
      setVisible(window.scrollY > 700 && !nearEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const state = visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0";

  return (
    <div className="print:hidden">
      <div className={`on-dark fixed inset-x-0 bottom-0 z-40 flex gap-px border-t border-gold-500/60 bg-navy-950 transition-all duration-500 ease-refined lg:hidden ${state}`}>
        {site.contact.phone ? (
          <a href={telHref(site.contact.phone)} tabIndex={visible ? 0 : -1} className="flex min-h-14 flex-1 items-center justify-center text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-white">
            Call
          </a>
        ) : null}
        <Link href="/#contact" tabIndex={visible ? 0 : -1} className="flex min-h-14 flex-1 items-center justify-center bg-gold-500 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-navy-950">
          Speak With an Advisor
        </Link>
      </div>
      <button
        type="button"
        aria-label="Back to top"
        tabIndex={visible ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed right-8 bottom-8 z-40 hidden h-12 w-12 items-center justify-center border border-gold-500 bg-paper text-navy-900 transition-all duration-500 ease-refined hover:bg-navy-900 hover:text-gold-300 lg:flex ${state}`}
      >
        <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M7 13V1M1.5 6.5 7 1l5.5 5.5" />
        </svg>
      </button>
    </div>
  );
}
