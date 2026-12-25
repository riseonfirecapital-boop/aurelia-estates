import { useState } from "react";
import { Search } from "lucide-react";

import heroImage from "@/assets/hero-villa.jpg";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BUDGETS, LOCATIONS, PROPERTY_TYPES, type PropertyFilter } from "@/lib/properties";

const ANY = "any";

interface HeroProps {
  initial: PropertyFilter;
  onSearch: (filter: PropertyFilter) => void;
}

const triggerClass =
  "h-auto w-full border-0 bg-transparent p-0 font-display text-xl text-foreground shadow-none focus:ring-0 focus-visible:ring-1";

export function Hero({ initial, onSearch }: HeroProps) {
  const [location, setLocation] = useState(initial.location ?? ANY);
  const [type, setType] = useState(initial.type ?? ANY);
  const [budget, setBudget] = useState(initial.budget ?? ANY);

  return (
    <section id="top" className="relative isolate flex min-h-svh flex-col overflow-hidden bg-primary">
      <img
        src={heroImage}
        alt="A travertine villa glowing at dusk beside its infinity pool"
        width={1792}
        height={1008}
        fetchPriority="high"
        loading="eager"
        decoding="async"
        className="slow-zoom absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-primary/75 via-primary/25 to-primary/85" />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pt-36 pb-10 sm:px-8 sm:pb-14">
        <div className="rise-in max-w-3xl text-primary-foreground">
          <p className="eyebrow text-gold">Indore · Mumbai · Dubai</p>
          <h1 className="mt-5 text-5xl leading-[1.02] sm:text-7xl lg:text-[5.5rem]">
            Architecture, <em className="text-gold">quietly</em> extraordinary.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
            A private collection of architect-designed villas and penthouses, presented to a
            discerning few.
          </p>
        </div>

        <form
          role="search"
          aria-label="Property search"
          onSubmit={(e) => {
            e.preventDefault();
            onSearch({
              ...(location !== ANY ? { location } : {}),
              ...(type !== ANY ? { type } : {}),
              ...(budget !== ANY ? { budget } : {}),
            });
          }}
          className="rise-in shadow-editorial mt-10 grid gap-px bg-border sm:mt-14 md:grid-cols-[1fr_1fr_1fr_auto]"
          style={{ animationDelay: "0.25s" }}
        >
          <div className="bg-background px-6 py-5">
            <Label htmlFor="search-location" className="eyebrow text-gold-deep">
              Location
            </Label>
            <Select value={location} onValueChange={setLocation}>
              <SelectTrigger id="search-location" className={triggerClass}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ANY}>All locations</SelectItem>
                {LOCATIONS.map((l) => (
                  <SelectItem key={l} value={l}>
                    {l}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="bg-background px-6 py-5">
            <Label htmlFor="search-type" className="eyebrow text-gold-deep">
              Property Type
            </Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger id="search-type" className={triggerClass}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ANY}>Villa or Penthouse</SelectItem>
                {PROPERTY_TYPES.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="bg-background px-6 py-5">
            <Label htmlFor="search-budget" className="eyebrow text-gold-deep">
              Budget Range
            </Label>
            <Select value={budget} onValueChange={setBudget}>
              <SelectTrigger id="search-budget" className={triggerClass}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ANY}>Any budget</SelectItem>
                {BUDGETS.map((b) => (
                  <SelectItem key={b.id} value={b.id}>
                    {b.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <button
            type="submit"
            className="eyebrow flex cursor-pointer items-center justify-center gap-3 bg-gold px-10 py-5 text-gold-foreground transition-colors duration-500 hover:bg-primary hover:text-gold"
          >
            <Search className="size-4" aria-hidden />
            Search
          </button>
        </form>
      </div>
    </section>
  );
}
