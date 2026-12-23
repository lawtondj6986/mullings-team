import type { ArtVariant } from "@/components/ArchitecturalArt";

export type Sector = "Commercial" | "Residential";

export const services: {
  id: string;
  title: string;
  summary: string;
  points: string[];
  art: ArtVariant;
  image?: string;
}[] = [
  {
    id: "advisory",
    title: "Advisory",
    summary:
      "Clear counsel before capital is committed. We assess site, market, and structure so every decision is made on evidence.",
    points: ["Acquisition and disposition strategy", "Highest-and-best-use analysis", "Owner and investor representation"],
    art: "plan",
  },
  {
    id: "development",
    title: "Development",
    summary:
      "From entitlement to delivery, we manage the full course of a project with discipline on schedule, cost, and quality.",
    points: ["Site selection and feasibility", "Entitlements and permitting", "Ground-up and adaptive reuse"],
    art: "tower",
  },
  {
    id: "sales",
    title: "Sales",
    summary:
      "Precise positioning and qualified exposure for commercial assets and residential property, managed through closing.",
    points: ["Pricing grounded in current market data", "Targeted, discreet marketing", "Negotiation and transaction management"],
    art: "residence",
  },
  {
    id: "leasing",
    title: "Leasing",
    summary:
      "Landlord and tenant representation that protects long-term asset value and secures the right occupancy on the right terms.",
    points: ["Retail, office, and industrial space", "Multifamily and single-family rentals", "Lease structuring and renewal strategy"],
    art: "storefront",
  },
];

export type Property = {
  id: string;
  title: string;
  sector: Sector;
  type: string;
  status: "For Sale" | "For Lease" | "In Development";
  location: string;
  specs: string[];
  art: ArtVariant;
  /** Path under /public. When set, the photograph replaces the illustration. */
  image?: string;
  /** Sample entries carry a visible "Sample" tag. Remove the flag on real listings. */
  sample?: boolean;
};

// TODO: Replace with live inventory. Every entry below is illustrative and is
// labelled "Sample" on the site until `sample` is removed.
export const properties: Property[] = [
  {
    id: "downtown-mixed-use",
    title: "Downtown Mixed-Use Block",
    sector: "Commercial",
    type: "Mixed-Use",
    status: "In Development",
    location: "Brockton, MA",
    specs: ["Ground-floor retail", "Residences above"],
    art: "tower",
    sample: true,
  },
  {
    id: "corridor-retail",
    title: "Corridor Retail Center",
    sector: "Commercial",
    type: "Retail",
    status: "For Lease",
    location: "Brockton, MA",
    specs: ["Inline and end-cap suites", "On-site parking"],
    art: "storefront",
    sample: true,
  },
  {
    id: "professional-office",
    title: "Professional Office Building",
    sector: "Commercial",
    type: "Office",
    status: "For Sale",
    location: "South Shore, MA",
    specs: ["Multi-tenant", "Value-add opportunity"],
    art: "midrise",
    sample: true,
  },
  {
    id: "multifamily-residences",
    title: "Multifamily Residences",
    sector: "Residential",
    type: "Multifamily",
    status: "For Lease",
    location: "Brockton, MA",
    specs: ["One- and two-bedroom homes", "Newly renovated"],
    art: "midrise",
    sample: true,
  },
  {
    id: "townhome-collection",
    title: "Townhome Collection",
    sector: "Residential",
    type: "New Construction",
    status: "In Development",
    location: "Greater Brockton, MA",
    specs: ["Attached townhomes", "Private garages"],
    art: "townhomes",
    sample: true,
  },
  {
    id: "single-family-residence",
    title: "Single-Family Residence",
    sector: "Residential",
    type: "Single-Family",
    status: "For Sale",
    location: "South Shore, MA",
    specs: ["Four bedrooms", "Established neighborhood"],
    art: "residence",
    sample: true,
  },
];

export const differentiators = [
  {
    title: "Commercial and residential, equally",
    body: "One team fluent in both asset classes, able to see how each informs the value of the other.",
  },
  {
    title: "One accountable team",
    body: "Advisory, development, sales, and leasing under one roof. No handoffs, no diluted responsibility.",
  },
  {
    title: "Rooted in Brockton",
    body: "Local knowledge of streets, zoning, and stakeholders that outside firms take years to acquire.",
  },
  {
    title: "Relationships over transactions",
    body: "We measure our work by the clients who return, and by the buildings that perform long after closing.",
  },
];

/**
 * Real client testimonials. Leave empty until you have quotes you are
 * authorised to publish; the section shows the team's client commitments instead.
 */
export const testimonials: { quote: string; name: string; role: string }[] = [];

export const commitments = [
  {
    quote: "We advise as owners would: with the full picture, and with the long term in view.",
    label: "On counsel",
  },
  {
    quote: "Every figure we present can be traced to its source. Candor is the foundation of trust.",
    label: "On diligence",
  },
  {
    quote: "You will always know where your project stands, what comes next, and who is responsible.",
    label: "On communication",
  },
];
