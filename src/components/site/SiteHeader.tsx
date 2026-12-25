interface SiteHeaderProps {
  onRequestViewing: () => void;
}

const NAV = [
  { href: "#properties", label: "Residences" },
  { href: "#residence", label: "Floor Plans" },
  { href: "#philosophy", label: "Philosophy" },
];

export function SiteHeader({ onRequestViewing }: SiteHeaderProps) {
  return (
    <header className="absolute inset-x-0 top-0 z-30 text-primary-foreground">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-5 sm:px-8 md:grid-cols-[1fr_auto_1fr] md:py-7">
        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="eyebrow link-underline">
              {item.label}
            </a>
          ))}
        </nav>
        <a href="#top" className="min-w-0 md:text-center" aria-label="Aurelia Estates home">
          <span className="block truncate font-display text-2xl tracking-[0.18em] uppercase sm:text-[1.7rem]">
            Aurelia
          </span>
          <span className="eyebrow block text-gold">Estates</span>
        </a>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onRequestViewing}
            className="eyebrow shrink-0 cursor-pointer border border-gold px-4 py-3 text-gold transition-colors duration-500 hover:bg-gold hover:text-gold-foreground sm:px-6"
          >
            Private Viewing
          </button>
        </div>
      </div>
    </header>
  );
}
