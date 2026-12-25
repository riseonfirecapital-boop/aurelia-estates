import { LOCATIONS } from "@/lib/properties";

interface SiteFooterProps {
  onRequestViewing: () => void;
}

export function SiteFooter({ onRequestViewing }: SiteFooterProps) {
  return (
    <footer className="bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 sm:py-28">
        <p className="eyebrow text-gold-deep">By appointment only</p>
        <h2 className="mx-auto mt-5 max-w-3xl text-4xl leading-tight sm:text-6xl">
          Step inside, <em>privately</em>.
        </h2>
        <button
          type="button"
          onClick={onRequestViewing}
          className="eyebrow mt-10 cursor-pointer bg-primary px-10 py-5 text-primary-foreground transition-colors duration-500 hover:bg-gold hover:text-gold-foreground"
        >
          Schedule Private Viewing
        </button>
      </div>
      <div className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:px-8">
          <p className="font-display text-xl tracking-[0.18em] text-foreground uppercase">
            Aurelia Estates
          </p>
          <p className="eyebrow">{LOCATIONS.join(" · ")}</p>
        </div>
      </div>
    </footer>
  );
}
