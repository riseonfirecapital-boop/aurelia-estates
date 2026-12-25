import { ArrowUpRight } from "lucide-react";

import { formatPrice, type Property } from "@/lib/properties";

interface PropertyCardProps {
  property: Property;
  onCalculate: (property: Property) => void;
  onSchedule: (property: Property) => void;
}

export function PropertyCard({ property, onCalculate, onSchedule }: PropertyCardProps) {
  return (
    <article className="group flex flex-col" data-testid={`property-${property.slug}`}>
      <div className="relative aspect-4/3 overflow-hidden bg-muted">
        <img
          src={property.image}
          alt={`${property.name}, ${property.district}, ${property.location}`}
          width={1472}
          height={1104}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-primary/60 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        <span className="eyebrow absolute top-4 left-4 bg-background px-3 py-2 text-foreground">
          {property.type}
        </span>
      </div>

      <div className="flex flex-1 flex-col pt-6">
        <p className="eyebrow text-gold-deep">
          {property.district} · {property.location}
        </p>
        <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4">
          <h3 className="min-w-0 text-3xl leading-tight">{property.name}</h3>
          <p className="shrink-0 font-display text-2xl">
            {formatPrice(property.price, property.currency)}
          </p>
        </div>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">
          {property.summary}
        </p>
        <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-1 border-t pt-4 text-sm text-muted-foreground">
          <div className="flex gap-1.5">
            <dt className="sr-only">Bedrooms</dt>
            <dd>{property.beds} Bedrooms</dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="sr-only">Bathrooms</dt>
            <dd>{property.baths} Baths</dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="sr-only">Area</dt>
            <dd>{new Intl.NumberFormat("en-IN").format(property.areaSqFt)} sq ft</dd>
          </div>
        </dl>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onCalculate(property)}
            aria-label={`EMI calculator for ${property.name}`}
            className="eyebrow cursor-pointer border border-primary/30 px-4 py-3.5 transition-colors duration-500 hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            EMI Calculator
          </button>
          <button
            type="button"
            onClick={() => onSchedule(property)}
            aria-label={`Schedule private viewing of ${property.name}`}
            className="eyebrow flex cursor-pointer items-center justify-center gap-2 bg-primary px-4 py-3.5 text-primary-foreground transition-colors duration-500 hover:bg-gold hover:text-gold-foreground"
          >
            Private Viewing
            <ArrowUpRight
              className="size-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </button>
        </div>
      </div>
    </article>
  );
}
