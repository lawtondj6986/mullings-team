import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/content";
import { nav, site, telHref } from "@/lib/site";
import { GoldRule } from "./GoldRule";

const heading = "text-[0.6875rem] font-semibold uppercase tracking-[0.28em] text-gold-700";
const link = "link-rule text-sm text-navy-900";

export function Footer() {
  const { phone, email } = site.contact;
  return (
    <footer className="bg-paper print:hidden">
      <div className="container-site pt-20 pb-28 lg:pb-10">
        <div className="flex flex-col items-center text-center">
          <Link href="/" aria-label={`${site.name} home`}>
            <Image
              src="/brand/logo-full.png"
              alt={`${site.name} — ${site.descriptor}`}
              width={1467}
              height={589}
              sizes="288px"
              className="h-auto w-64 sm:w-72"
            />
          </Link>
        </div>

        <GoldRule className="mt-14" />

        <div className="grid gap-12 py-14 sm:grid-cols-3">
          <nav aria-label="Footer">
            <h2 className={heading}>Navigation</h2>
            <ul className="mt-6 space-y-3.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Services">
            <h2 className={heading}>Services</h2>
            <ul className="mt-6 space-y-3.5">
              {services.map((service) => (
                <li key={service.id}>
                  <Link href="/#services" className={link}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className={heading}>Contact</h2>
            <address className="mt-6 space-y-3.5 text-sm not-italic text-navy-900">
              <p>
                {site.location.street ? (
                  <>
                    {site.location.street}
                    <br />
                  </>
                ) : null}
                {site.location.city}, {site.location.regionName} {site.location.postalCode}
              </p>
              {phone ? (
                <p>
                  <a href={telHref(phone)} className={link}>
                    {phone}
                  </a>
                </p>
              ) : null}
              {email ? (
                <p>
                  <a href={`mailto:${email}`} className={link}>
                    {email}
                  </a>
                </p>
              ) : null}
              <p>
                <Link href="/#contact" className={link}>
                  Submit an inquiry
                </Link>
              </p>
              <p>
                <Link href="/#communities" className={link}>
                  Communities we serve
                </Link>
              </p>
              <p>
                <Link href="/brief" className={link}>
                  Capabilities brief
                </Link>
              </p>
            </address>
          </div>
        </div>

        <GoldRule />

        <div className="flex flex-col gap-4 pt-8 text-xs leading-relaxed text-navy-600 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-xl space-y-1.5">
            <p>
              &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            {site.brokerageDisclosure ? <p>{site.brokerageDisclosure}</p> : null}
            <p>Equal Housing Opportunity. Photography: Unsplash contributors.</p>
          </div>
          <ul className="flex gap-8">
            <li>
              <Link href="/privacy" className="link-rule text-navy-900">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="link-rule text-navy-900">
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
