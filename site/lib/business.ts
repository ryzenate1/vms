/**
 * Single source of truth for every business fact on the site.
 *
 * Anything set to `null` is UNCONFIRMED. Components render only confirmed values:
 * no phone/WhatsApp => no tel:/wa.me links, no address => no address/map/LocalBusiness schema.
 * Fill the values in below (and see HANDOVER.md) — no component changes are needed.
 */

export const business = {
  name: "VMS Traders and Earth Movers",
  shortName: "VMS",
  tagline: "Traders & Earth Movers",

  /** Public site URL. Set NEXT_PUBLIC_SITE_URL at build time. Never hard-code a guessed domain. */
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  /** Search engines are blocked unless NEXT_PUBLIC_ALLOW_INDEXING=true is set for the real production build. */
  indexable:
    process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" &&
    Boolean(process.env.NEXT_PUBLIC_SITE_URL) &&
    !/localhost|127\.0\.0\.1/.test(process.env.NEXT_PUBLIC_SITE_URL ?? ""),

  // ---- Contact (UNCONFIRMED) ------------------------------------------------
  /** e.g. { e164: "+919XXXXXXXXX", display: "+91 9XXXX XXXXX" } */
  phone: null as { e164: string; display: string } | null,
  /** WhatsApp business number, digits only with country code, e.g. "919XXXXXXXXX" */
  whatsapp: null as string | null,

  // ---- Location (UNCONFIRMED) ----------------------------------------------
  baseCity: null as string | null,
  /** Verified places the machine travels to. Leave empty until confirmed. */
  serviceAreas: [] as string[],
  /** Only set a street address if it is eligible to be shown publicly. */
  address: null as {
    street: string;
    locality: string;
    region: string;
    postalCode: string;
    country: string;
  } | null,
  openingHours: null as string | null,

  // ---- People --------------------------------------------------------------
  founder: { name: "M. Settu", role: "Founder and Owner" },
  nextGeneration: {
    name: "S. Dhanush",
    /** Exact public designation needs client approval. */
    role: null as string | null,
    /** Business-education wording needs client approval; leave null to omit. */
    education: null as string | null,
  },

  // ---- Pricing (as stated by the client) -----------------------------------
  pricing: {
    minHours: 3,
    minCharge: 4500,
    extraPerHour: 1000,
    gst: "available" as const,
  },
} as const;

export const pricing = business.pricing;

/** Free Web3Forms access key (created by the owner with their email). Public by design; safe in a static build. */
export const web3formsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? null;

/** Absolute URL with a trailing slash, matching the static export (trailingSlash: true). */
export const absUrl = (path: string) =>
  `${business.siteUrl}${path === "" || path === "/" ? "/" : path.replace(/\/?$/, "/")}`;

export const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const telHref = () => (business.phone ? `tel:${business.phone.e164}` : null);

export const whatsappHref = (message?: string) =>
  business.whatsapp
    ? `https://wa.me/${business.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`
    : null;

export const hasContact = () => Boolean(business.phone || business.whatsapp);

/** Services shown publicly. `confirmed: false` entries are kept here but never rendered. */
export const services = [
  {
    slug: "jcb-backhoe-hire",
    name: "JCB backhoe hire",
    summary:
      "A JCB backhoe loader for the dig, the lift and the clean-up on your site, booked by the hour.",
    confirmed: true,
  },
  {
    slug: "excavation-and-trenching",
    name: "Excavation and trenching",
    summary:
      "Foundation pits, drain and pipe trenches, and digging around concrete rings and block walls.",
    confirmed: true,
  },
  {
    slug: "earth-and-material-handling",
    name: "Earth and material handling",
    summary:
      "Loading, shifting and levelling soil, spoil and aggregate with the front loader bucket.",
    confirmed: true,
  },
  { slug: "site-preparation", name: "Site preparation", summary: "", confirmed: false },
  { slug: "site-clearing", name: "Site clearing", summary: "", confirmed: false },
] as const;

export const publicServices = services.filter((s) => s.confirmed);

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/our-work", label: "Our Work" },
  { href: "/documentary", label: "Documentary" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
