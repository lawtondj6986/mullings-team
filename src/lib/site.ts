/**
 * Single source of truth for brand and contact details.
 * Fields left as empty strings are hidden everywhere on the site (and omitted
 * from structured data) until they are filled in.
 */
export const site = {
  name: "The Mullings Team",
  descriptor: "Real Estate Developers",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.themullingsteam.com").replace(/\/$/, ""),
  tagline: "Building Value. Developing Excellence.",
  description:
    "The Mullings Team provides real estate advisory, development, sales, and leasing across commercial and residential property in Brockton and Greater Boston's South Shore.",
  principal: {
    name: "Marc Mullings",
    title: "Principal",
    photo: "/team/marc-mullings.jpg",
  },
  location: {
    city: "Brockton",
    region: "MA",
    regionName: "Massachusetts",
    country: "US",
    street: "", // TODO: office street address
    postalCode: "", // TODO
  },
  contact: {
    phone: "", // TODO: e.g. "(508) 555-0100"
    email: "", // TODO: e.g. "inquiries@themullingsteam.com"
  },
  // TODO: Massachusetts advertising rules require the affiliated brokerage to be
  // identified. Add the brokerage name / license line here; it renders in the footer.
  brokerageDisclosure: "",
  social: {
    linkedin: "",
    instagram: "",
  },
} as const;

export const nav = [
  { label: "Services", href: "/#services" },
  { label: "Portfolio", href: "/#properties" },
  { label: "About", href: "/#about" },
  { label: "Approach", href: "/#approach" },
  { label: "Tools", href: "/#analyzer" },
  { label: "Contact", href: "/#contact" },
] as const;

export const telHref = (phone: string) => `tel:+1${phone.replace(/\D/g, "").replace(/^1/, "")}`;
