import { services } from "@/lib/content";
import { site } from "@/lib/site";

/** schema.org RealEstateAgent. Unset contact fields are omitted, never invented. */
export function JsonLd() {
  const { location, contact, social } = site;
  const sameAs = [social.linkedin, social.instagram].filter(Boolean);

  const data = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${site.url}/#organization`,
    name: site.name,
    description: site.description,
    url: site.url,
    logo: `${site.url}/brand/logo-full.png`,
    image: `${site.url}/opengraph-image.png`,
    slogan: site.tagline,
    ...(contact.phone ? { telephone: contact.phone } : {}),
    ...(contact.email ? { email: contact.email } : {}),
    address: {
      "@type": "PostalAddress",
      ...(location.street ? { streetAddress: location.street } : {}),
      addressLocality: location.city,
      addressRegion: location.region,
      ...(location.postalCode ? { postalCode: location.postalCode } : {}),
      addressCountry: location.country,
    },
    areaServed: [
      { "@type": "City", name: "Brockton", containedInPlace: { "@type": "State", name: "Massachusetts" } },
      { "@type": "AdministrativeArea", name: "South Shore, Massachusetts" },
    ],
    founder: {
      "@type": "Person",
      name: site.principal.name,
      jobTitle: site.principal.title,
      image: `${site.url}${site.principal.photo}`,
    },
    knowsAbout: ["Commercial real estate", "Residential real estate", "Real estate development"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Real estate services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: `Real Estate ${service.title}`, description: service.summary },
      })),
    },
    ...(sameAs.length ? { sameAs } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
