"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { nav, site, telHref } from "@/lib/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = nav
      .map((item) => document.getElementById(item.href.split("#")[1]))
      .filter(Boolean) as HTMLElement[];
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && panelRef.current) {
        const items = [toggleRef.current, ...panelRef.current.querySelectorAll<HTMLElement>("a")].filter(
          Boolean,
        ) as HTMLElement[];
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b print:hidden transition-[background-color,border-color,box-shadow] duration-500 ease-refined ${
        solid
          ? "border-line bg-paper/95 shadow-[0_1px_24px_-12px_rgba(10,31,68,0.25)] backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div
        className={`container-site relative z-50 flex items-center justify-between transition-[height] duration-500 ease-refined ${
          solid ? "h-[4.5rem]" : "h-20 lg:h-24"
        }`}
      >
        <Link
          href="/"
          aria-label={`${site.name} home`}
          className={`flex items-center gap-3 ${open ? "on-dark" : ""}`}
          onClick={() => setOpen(false)}
        >
          <Image
            src="/brand/logo-mark.png"
            alt=""
            width={824}
            height={352}
            priority
            sizes="96px"
            className={`h-8 w-auto sm:h-9 lg:h-10 ${open ? "hidden" : ""}`}
          />
          <span className="flex flex-col leading-none">
            <span
              className={`whitespace-nowrap font-serif text-[1.0625rem] font-semibold uppercase tracking-[0.08em] transition-colors duration-300 sm:text-xl ${
                open ? "text-white" : "text-navy-900"
              }`}
            >
              {site.name}
            </span>
            <span
              className={`mt-1.5 hidden text-[0.5625rem] font-medium uppercase tracking-[0.34em] transition-colors duration-300 sm:block ${
                open ? "text-gold-400" : "text-navy-600"
              }`}
            >
              {site.descriptor}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-7 xl:gap-9">
            {nav.slice(0, -1).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active === item.href.split("#")[1] ? "true" : undefined}
                  className="link-rule text-[0.75rem] font-medium uppercase tracking-[0.2em] text-navy-900"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          {site.contact.phone ? (
            <a href={telHref(site.contact.phone)} className="link-rule hidden text-[0.8125rem] font-medium tracking-[0.06em] text-navy-900 tabular-nums xl:block">
              {site.contact.phone}
            </a>
          ) : null}
          <Link href="/#contact" className="btn btn-outline !min-h-11 !px-6 !py-2.5">
            Inquire
          </Link>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className={`-mr-2 flex h-12 w-12 items-center justify-center lg:hidden ${open ? "on-dark" : ""}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden className="relative block h-3.5 w-7">
            <span
              className={`absolute left-0 h-px w-7 transition-all duration-500 ease-refined ${
                open ? "top-1.5 rotate-45 bg-gold-400" : "top-0 bg-navy-900"
              }`}
            />
            <span
              className={`absolute left-0 h-px transition-all duration-500 ease-refined ${
                open ? "top-1.5 w-7 -rotate-45 bg-gold-400" : "top-3.5 w-5 bg-navy-900"
              }`}
            />
          </span>
        </button>
      </div>

      <motion.div
        aria-hidden
        style={{ scaleX: scrollYProgress }}
        className="absolute inset-x-0 -bottom-px z-50 h-0.5 origin-left bg-gold-500"
      />

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="on-dark fixed inset-0 z-40 flex h-dvh flex-col bg-navy-950 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="container-site flex flex-1 flex-col justify-center pt-24 pb-10">
              <div aria-hidden className="mb-8 h-px w-full bg-gold-500/50" />
              <ul>
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.08 + i * 0.06 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-5 py-3 font-serif text-[2.5rem] leading-tight text-white transition-colors duration-300 hover:text-gold-300"
                    >
                      <span className="w-6 font-sans text-[0.6875rem] font-medium tracking-[0.2em] text-gold-400">
                        0{i + 1}
                      </span>
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div aria-hidden className="mt-8 h-px w-full bg-gold-500/50" />
              <p className="mt-8 text-[0.6875rem] font-medium uppercase tracking-[0.3em] text-gold-400">
                {site.location.city}, {site.location.regionName}
              </p>
              {site.contact.phone ? (
                <a href={telHref(site.contact.phone)} className="mt-3 font-serif text-2xl text-white">
                  {site.contact.phone}
                </a>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
