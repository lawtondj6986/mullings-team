import type { ArtVariant } from "@/components/ArchitecturalArt";

/** Stock photography (Unsplash licence). Replace with the team's own photography when available. */
export const photo = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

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
    image: photo("1603901622056-0a5bee231395"),
  },
  {
    id: "development",
    title: "Development",
    summary:
      "From entitlement to delivery, we manage the full course of a project with discipline on schedule, cost, and quality.",
    points: ["Site selection and feasibility", "Entitlements and permitting", "Ground-up and adaptive reuse"],
    art: "tower",
    image: photo("1527335988388-b40ee248d80c"),
  },
  {
    id: "sales",
    title: "Sales",
    summary:
      "Precise positioning and qualified exposure for commercial assets and residential property, managed through closing.",
    points: ["Pricing grounded in current market data", "Targeted, discreet marketing", "Negotiation and transaction management"],
    art: "residence",
    image: photo("1772313952254-dae19b91854b"),
  },
  {
    id: "leasing",
    title: "Leasing",
    summary:
      "Landlord and tenant representation that protects long-term asset value and secures the right occupancy on the right terms.",
    points: ["Retail, office, and industrial space", "Multifamily and single-family rentals", "Lease structuring and renewal strategy"],
    art: "storefront",
    image: photo("1554232456-8727aae0cfa4"),
  },
];

export type Property = {
  id: string;
  title: string;
  sector: Sector;
  type: string;
  /** Short tag over the image: the services offered for this asset class, or a listing status. */
  status: string;
  location: string;
  specs: string[];
  art: ArtVariant;
  /** Photograph URL or path under /public. Falls back to the brand illustration. */
  image?: string;
  /** Set on placeholder listings to show a visible "Sample" tag. */
  sample?: boolean;
};

/**
 * The asset classes the team works across. These are categories, not listings:
 * nothing here claims a specific property is available. To publish real
 * listings, add entries with an address in `location` and a status such as "For Sale".
 */
export const properties: Property[] = [
  {
    id: "mixed-use",
    title: "Mixed-Use",
    sector: "Commercial",
    type: "Downtown & Main Street",
    status: "Development · Sales · Leasing",
    location: "Ground-floor commercial with residences above",
    specs: ["Repositioning", "Adaptive reuse"],
    art: "tower",
    image: photo("1774247800283-69bd4a32d61b"),
  },
  {
    id: "retail",
    title: "Retail",
    sector: "Commercial",
    type: "Storefront & Plaza",
    status: "Sales · Leasing",
    location: "Street retail, inline suites, and neighborhood centers",
    specs: ["Tenant placement", "Landlord representation"],
    art: "storefront",
    image: photo("1780668495634-28c1151bbec2"),
  },
  {
    id: "office",
    title: "Office",
    sector: "Commercial",
    type: "Professional & Medical",
    status: "Advisory · Sales · Leasing",
    location: "Single- and multi-tenant office buildings",
    specs: ["Lease structuring", "Value-add strategy"],
    art: "midrise",
    image: photo("1621831337128-35676ca30868"),
  },
  {
    id: "multifamily",
    title: "Multifamily",
    sector: "Residential",
    type: "Apartments & Investment",
    status: "Advisory · Sales · Leasing",
    location: "Two-family homes through apartment communities",
    specs: ["Investment analysis", "Leasing programs"],
    art: "midrise",
    image: photo("1638973140785-3b918e290682"),
  },
  {
    id: "townhomes",
    title: "Townhomes & Condominiums",
    sector: "Residential",
    type: "New Construction",
    status: "Development · Sales",
    location: "Attached homes and small residential communities",
    specs: ["Site planning", "Pre-sales"],
    art: "townhomes",
    image: photo("1782116987589-046f4908e130"),
  },
  {
    id: "single-family",
    title: "Single-Family Homes",
    sector: "Residential",
    type: "Resale & New Build",
    status: "Sales · Leasing",
    location: "Established neighborhoods across the South Shore",
    specs: ["Buyer representation", "Seller representation"],
    art: "residence",
    image: photo("1783197677947-12060a1405fe"),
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

export const pathways = [
  {
    id: "buy",
    label: "Buy",
    interest: "Sales",
    title: "Acquire the right property on the right terms",
    body: "We define the brief, source on and off market, and negotiate with the numbers in hand, for a first home or a commercial acquisition.",
    steps: ["Define criteria and budget", "Source and tour opportunities", "Negotiate, diligence, and close"],
    message: "I am interested in buying a property.",
  },
  {
    id: "sell",
    label: "Sell",
    interest: "Sales",
    title: "Position your property to achieve its full value",
    body: "Pricing grounded in current market data, considered presentation, and qualified exposure, managed through to closing.",
    steps: ["Valuation and pricing strategy", "Preparation and marketing", "Offers, negotiation, and closing"],
    message: "I am interested in selling a property.",
  },
  {
    id: "lease-space",
    label: "Find Space",
    interest: "Leasing",
    title: "Secure space that works for your business or household",
    body: "Tenant representation for retail, office, and industrial users, and for residents seeking a quality rental.",
    steps: ["Clarify requirements", "Shortlist and tour", "Negotiate terms and lease"],
    message: "I am looking for space to lease.",
  },
  {
    id: "lease-out",
    label: "Lease My Property",
    interest: "Leasing",
    title: "Fill your property with the right occupancy",
    body: "Landlord representation that protects long-term asset value: positioning, marketing, tenant qualification, and lease structure.",
    steps: ["Rent analysis and positioning", "Marketing and showings", "Qualification and lease execution"],
    message: "I own a property I would like to lease.",
  },
  {
    id: "develop",
    label: "Develop",
    interest: "Development",
    title: "Take a site from concept to completion",
    body: "Feasibility, entitlements, and delivery for ground-up construction and adaptive reuse, with discipline on schedule and cost.",
    steps: ["Feasibility and site control", "Entitlements and design", "Construction and delivery"],
    message: "I have a site or project I would like to develop.",
  },
  {
    id: "invest",
    label: "Invest",
    interest: "Advisory",
    title: "Build a portfolio on evidence, not assumption",
    body: "Acquisition strategy, underwriting support, and hold-or-sell analysis for owners and investors at any scale.",
    steps: ["Goals and strategy", "Underwriting and selection", "Acquisition and asset planning"],
    message: "I am interested in investment property.",
  },
] as const;

export const process = [
  { title: "Listen", body: "We begin with your objectives, constraints, and timeline." },
  { title: "Analyze", body: "Site, market, and financial review. Every figure sourced." },
  { title: "Strategy", body: "A clear recommendation with the reasoning behind it." },
  { title: "Execute", body: "Marketing, negotiation, entitlements, or construction." },
  { title: "Deliver", body: "A clean close, and a relationship that continues after it." },
];

// TODO: confirm the communities the team serves.
export const serviceArea = [
  "Brockton",
  "Easton",
  "Stoughton",
  "Avon",
  "Abington",
  "Whitman",
  "Holbrook",
  "Randolph",
  "West Bridgewater",
  "East Bridgewater",
  "Bridgewater",
  "Raynham",
];

export const areaPhoto = photo("1770697952050-2753065588b6", 2400);

export const faqs = [
  {
    q: "Do you work with both commercial and residential clients?",
    a: "Yes. The team provides advisory, development, sales, and leasing services across both commercial and residential property, and many clients work with us on both.",
  },
  {
    q: "What areas do you serve?",
    a: "We are based in Brockton, Massachusetts and work throughout the surrounding South Shore communities. If your property is nearby, we are glad to discuss it.",
  },
  {
    q: "I own a property and am unsure whether to sell, lease, or redevelop. Where do I start?",
    a: "Start with an advisory conversation. We review the property, the market, and your goals, then lay out the realistic options and what each is likely to mean for you.",
  },
  {
    q: "Do you represent tenants as well as landlords?",
    a: "Yes. We represent businesses and residents seeking space, and owners seeking the right occupancy for their property.",
  },
  {
    q: "How are fees structured?",
    a: "Fees depend on the service and the assignment. They are explained up front and agreed in writing before any engagement begins.",
  },
  {
    q: "What happens after I submit an inquiry?",
    a: "Every inquiry is reviewed personally by the team. We respond as promptly as possible to arrange a conversation, in confidence and with no obligation.",
  },
];
