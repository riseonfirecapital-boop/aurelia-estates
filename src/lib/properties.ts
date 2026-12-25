import indoreVilla from "@/assets/indore-villa.jpg";
import indorePenthouse from "@/assets/indore-penthouse.jpg";
import mumbaiVilla from "@/assets/mumbai-villa.jpg";
import mumbaiPenthouse from "@/assets/mumbai-penthouse.jpg";
import dubaiVilla from "@/assets/dubai-villa.jpg";
import dubaiPenthouse from "@/assets/dubai-penthouse.jpg";

export const LOCATIONS = ["Indore", "Mumbai", "Dubai"] as const;
export const PROPERTY_TYPES = ["Villa", "Penthouse"] as const;
export type PropertyLocation = (typeof LOCATIONS)[number];
export type PropertyType = (typeof PROPERTY_TYPES)[number];
export type Currency = "INR" | "AED";

/** Budget bands compare against each home's approximate value in ₹ crore. */
export const BUDGETS = [
  { id: "under-15", label: "Under ₹15 Cr", min: 0, max: 15 },
  { id: "15-50", label: "₹15 – 50 Cr", min: 15, max: 50 },
  { id: "50-100", label: "₹50 – 100 Cr", min: 50, max: 100 },
  { id: "100-plus", label: "₹100 Cr +", min: 100, max: Number.POSITIVE_INFINITY },
] as const;

export interface Property {
  slug: string;
  name: string;
  location: PropertyLocation;
  district: string;
  type: PropertyType;
  currency: Currency;
  price: number;
  /** Approximate value in ₹ crore, used only for the budget filter. */
  approxCr: number;
  beds: number;
  baths: number;
  areaSqFt: number;
  summary: string;
  image: string;
}

export const PROPERTIES: Property[] = [
  {
    slug: "villa-serai",
    name: "Villa Serai",
    location: "Indore",
    district: "Bypass Road",
    type: "Villa",
    currency: "INR",
    price: 180_000_000,
    approxCr: 18,
    beds: 5,
    baths: 6,
    areaSqFt: 9800,
    summary: "A sandstone courtyard home gathered around a still water court.",
    image: indoreVilla,
  },
  {
    slug: "the-narmada-penthouse",
    name: "The Narmada Penthouse",
    location: "Indore",
    district: "Vijay Nagar",
    type: "Penthouse",
    currency: "INR",
    price: 95_000_000,
    approxCr: 9.5,
    beds: 4,
    baths: 5,
    areaSqFt: 6200,
    summary: "A duplex in lime plaster and fluted oak, opening to a planted roof garden.",
    image: indorePenthouse,
  },
  {
    slug: "casa-arabica",
    name: "Casa Arabica",
    location: "Mumbai",
    district: "Juhu",
    type: "Villa",
    currency: "INR",
    price: 640_000_000,
    approxCr: 64,
    beds: 6,
    baths: 7,
    areaSqFt: 12400,
    summary: "Basalt, teak and glass, hidden in a tropical garden moments from the sea.",
    image: mumbaiVilla,
  },
  {
    slug: "sky-residence-51",
    name: "Sky Residence 51",
    location: "Mumbai",
    district: "Worli",
    type: "Penthouse",
    currency: "INR",
    price: 480_000_000,
    approxCr: 48,
    beds: 5,
    baths: 6,
    areaSqFt: 8900,
    summary: "A terrace and plunge pool held high above the curve of the Arabian Sea.",
    image: mumbaiPenthouse,
  },
  {
    slug: "villa-al-noor",
    name: "Villa Al Noor",
    location: "Dubai",
    district: "Palm Jumeirah",
    type: "Villa",
    currency: "AED",
    price: 58_000_000,
    approxCr: 135,
    beds: 7,
    baths: 9,
    areaSqFt: 16500,
    summary: "A white beachfront pavilion with a private shoreline and lap pool.",
    image: dubaiVilla,
  },
  {
    slug: "the-meridian-penthouse",
    name: "The Meridian Penthouse",
    location: "Dubai",
    district: "Downtown",
    type: "Penthouse",
    currency: "AED",
    price: 24_500_000,
    approxCr: 57,
    beds: 4,
    baths: 5,
    areaSqFt: 7400,
    summary: "A double-height salon wrapped in glass, with the skyline as its fourth wall.",
    image: dubaiPenthouse,
  },
];

export interface PropertyFilter {
  location?: string | undefined;
  type?: string | undefined;
  budget?: string | undefined;
}

/** Values the lists above do not contain are ignored, so an odd URL still shows every home. */
export function filterProperties(list: Property[], filter: PropertyFilter): Property[] {
  const location = LOCATIONS.find((l) => l === filter.location);
  const type = PROPERTY_TYPES.find((t) => t === filter.type);
  const budget = BUDGETS.find((b) => b.id === filter.budget);
  return list.filter(
    (p) =>
      (!location || p.location === location) &&
      (!type || p.type === type) &&
      (!budget || (p.approxCr >= budget.min && p.approxCr < budget.max)),
  );
}

export function getProperty(slug: string): Property | undefined {
  return PROPERTIES.find((p) => p.slug === slug);
}

const trim = (n: number) => String(Number(n.toFixed(2)));

/** Headline price: ₹ in crore, AED in millions. */
export function formatPrice(amount: number, currency: Currency): string {
  return currency === "INR"
    ? `₹ ${trim(amount / 10_000_000)} Cr`
    : `AED ${trim(amount / 1_000_000)}M`;
}

/** Full amount with grouping, for calculator results. */
export function formatMoney(amount: number, currency: Currency): string {
  const rounded = Math.round(amount);
  return currency === "INR"
    ? `₹ ${new Intl.NumberFormat("en-IN").format(rounded)}`
    : `AED ${new Intl.NumberFormat("en-US").format(rounded)}`;
}
