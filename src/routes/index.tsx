import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { Hero } from "@/components/site/Hero";
import { MortgageDialog } from "@/components/site/MortgageDialog";
import { PropertyCard } from "@/components/site/PropertyCard";
import { ResidenceExplorer } from "@/components/site/ResidenceExplorer";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { ViewingDialog } from "@/components/site/ViewingDialog";
import { PROPERTIES, filterProperties, type Property, type PropertyFilter } from "@/lib/properties";

const searchSchema = z.object({
  location: z.string().optional(),
  type: z.string().optional(),
  budget: z.string().optional(),
});

const TITLE = "Aurelia Estates — Architectural Villas & Penthouses in India and Dubai";
const DESCRIPTION =
  "A private collection of architect-designed villas and penthouses in Indore, Mumbai and Dubai. Search residences, estimate your EMI and schedule a private viewing.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [mortgageFor, setMortgageFor] = useState<Property | null>(null);
  const [viewing, setViewing] = useState<{ open: boolean; slug: string | null }>({
    open: false,
    slug: null,
  });

  const results = filterProperties(PROPERTIES, search);
  const filtered = results.length !== PROPERTIES.length;

  const scrollToResults = () =>
    document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });

  const runSearch = (filter: PropertyFilter) => {
    void navigate({
      to: ".",
      search: {
        ...(filter.location ? { location: filter.location } : {}),
        ...(filter.type ? { type: filter.type } : {}),
        ...(filter.budget ? { budget: filter.budget } : {}),
      },
      resetScroll: false,
    }).then(scrollToResults);
  };

  const openViewing = (slug: string | null) => {
    setMortgageFor(null);
    setViewing({ open: true, slug });
  };

  return (
    <div className="min-h-svh bg-background">
      <SiteHeader onRequestViewing={() => openViewing(null)} />
      <main>
        <Hero
          key={`${search.location ?? ""}|${search.type ?? ""}|${search.budget ?? ""}`}
          initial={search}
          onSearch={runSearch}
        />

        <section id="philosophy" className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 sm:py-28">
          <p className="eyebrow text-gold-deep">The Aurelia philosophy</p>
          <p className="mt-6 font-display text-3xl leading-snug sm:text-5xl sm:leading-tight">
            We represent a small number of homes, each chosen for its architecture, its setting and
            the <em>calm</em> it offers those who live there.
          </p>
        </section>

        <section id="properties" className="mx-auto max-w-7xl scroll-mt-6 px-5 pb-24 sm:px-8 sm:pb-32">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6 border-b pb-8">
            <div className="min-w-0">
              <p className="eyebrow text-gold-deep">The Collection</p>
              <h2 className="mt-3 text-4xl sm:text-6xl">Featured Residences</h2>
            </div>
            <p className="shrink-0 text-sm text-muted-foreground" data-testid="result-count">
              {results.length} {results.length === 1 ? "residence" : "residences"}
            </p>
          </div>

          {filtered ? (
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span>Showing your search results.</span>
              <button
                type="button"
                onClick={() => runSearch({})}
                className="link-underline cursor-pointer text-foreground"
              >
                Clear search
              </button>
            </div>
          ) : null}

          {results.length > 0 ? (
            <div className="mt-12 grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
              {results.map((property) => (
                <PropertyCard
                  key={property.slug}
                  property={property}
                  onCalculate={setMortgageFor}
                  onSchedule={(p) => openViewing(p.slug)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-12 border py-20 text-center">
              <p className="font-display text-3xl">No residences match this search.</p>
              <p className="mt-3 text-muted-foreground">
                Try a wider budget or another location.
              </p>
            </div>
          )}
        </section>

        <ResidenceExplorer />
      </main>
      <SiteFooter onRequestViewing={() => openViewing(null)} />

      <MortgageDialog
        property={mortgageFor}
        onOpenChange={(open) => {
          if (!open) setMortgageFor(null);
        }}
        onSchedule={(p) => openViewing(p.slug)}
      />
      <ViewingDialog
        open={viewing.open}
        propertySlug={viewing.slug}
        onOpenChange={(open) => setViewing((v) => ({ ...v, open }))}
      />
    </div>
  );
}
