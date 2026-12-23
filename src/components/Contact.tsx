import { site, telHref } from "@/lib/site";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";

export function Contact() {
  const { phone, email } = site.contact;
  const { street, city, region, regionName, postalCode } = site.location;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="section bg-mist">
      <div className="container-site grid gap-16 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-heading" className="display mt-6 text-[2.5rem] text-balance sm:text-5xl lg:text-[3.5rem]">
            Begin the conversation
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-navy-600 sm:text-lg">
            Tell us about your property, project, or requirement. Every inquiry is reviewed by the team and handled
            in confidence.
          </p>

          <dl className="mt-12 space-y-7 border-t border-gold-500/60 pt-10">
            <div>
              <dt className="field-label">Office</dt>
              <dd className="mt-2 font-serif text-2xl text-navy-900">
                {street ? (
                  <>
                    {street}
                    <br />
                    {city}, {region} {postalCode}
                  </>
                ) : (
                  <>
                    {city}, {regionName}
                  </>
                )}
              </dd>
            </div>
            {phone ? (
              <div>
                <dt className="field-label">Telephone</dt>
                <dd className="mt-2 font-serif text-2xl">
                  <a href={telHref(phone)} className="link-rule text-navy-900">
                    {phone}
                  </a>
                </dd>
              </div>
            ) : null}
            {email ? (
              <div>
                <dt className="field-label">Email</dt>
                <dd className="mt-2 font-serif text-2xl">
                  <a href={`mailto:${email}`} className="link-rule break-all text-navy-900">
                    {email}
                  </a>
                </dd>
              </div>
            ) : null}
            <div>
              <dt className="field-label">Principal</dt>
              <dd className="mt-2 font-serif text-2xl text-navy-900">{site.principal.name}</dd>
            </div>
          </dl>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row lg:flex-col xl:flex-row">
            {phone ? (
              <a href={telHref(phone)} className="btn btn-primary">
                Call {site.principal.name.split(" ")[0]}
              </a>
            ) : null}
            <a href="/marc-mullings.vcf" download className="btn btn-outline">
              Save Contact
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-7">
          <div className="border border-line bg-white p-8 sm:p-12 lg:p-14">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
