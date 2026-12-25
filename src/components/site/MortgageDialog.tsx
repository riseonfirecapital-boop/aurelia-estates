import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Slider } from "@/components/ui/slider";
import { loanSummary } from "@/lib/mortgage";
import { formatMoney, formatPrice, type Property } from "@/lib/properties";

interface MortgageDialogProps {
  property: Property | null;
  onOpenChange: (open: boolean) => void;
  onSchedule: (property: Property) => void;
}

export function MortgageDialog({ property, onOpenChange, onSchedule }: MortgageDialogProps) {
  return (
    <Dialog open={property !== null} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92svh] overflow-y-auto p-6 sm:max-w-xl sm:p-10">
        {property ? (
          <Calculator key={property.slug} property={property} onSchedule={onSchedule} />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

function Row({
  id,
  label,
  value,
  children,
}: {
  id: string;
  label: string;
  value: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <span id={id} className="eyebrow text-muted-foreground">
          {label}
        </span>
        <span className="font-display text-xl">{value}</span>
      </div>
      {children}
    </div>
  );
}

function Calculator({
  property,
  onSchedule,
}: {
  property: Property;
  onSchedule: (property: Property) => void;
}) {
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(property.currency === "INR" ? 8.75 : 4.5);
  const [years, setYears] = useState(20);
  const { downPayment, principal, emi, totalInterest } = loanSummary(
    property.price,
    downPct,
    rate,
    years,
  );
  const money = (n: number) => formatMoney(n, property.currency);

  return (
    <div>
      <DialogHeader className="text-left">
        <p className="eyebrow text-gold-deep">EMI &amp; Mortgage Calculator</p>
        <DialogTitle className="font-display text-4xl font-normal">{property.name}</DialogTitle>
        <DialogDescription>
          {property.location} · {formatPrice(property.price, property.currency)}
        </DialogDescription>
      </DialogHeader>

      <div className="mt-8 space-y-7">
        <Row id="emi-down" label="Down payment" value={`${downPct}% · ${money(downPayment)}`}>
          <Slider
            aria-labelledby="emi-down"
            min={10}
            max={80}
            step={5}
            value={[downPct]}
            onValueChange={(v) => setDownPct(v[0] ?? downPct)}
          />
        </Row>
        <Row id="emi-rate" label="Interest rate" value={`${rate.toFixed(2)}% p.a.`}>
          <Slider
            aria-labelledby="emi-rate"
            min={3}
            max={14}
            step={0.25}
            value={[rate]}
            onValueChange={(v) => setRate(v[0] ?? rate)}
          />
        </Row>
        <Row id="emi-years" label="Loan tenure" value={`${years} years`}>
          <Slider
            aria-labelledby="emi-years"
            min={5}
            max={30}
            step={1}
            value={[years]}
            onValueChange={(v) => setYears(v[0] ?? years)}
          />
        </Row>
      </div>

      <div className="mt-9 bg-primary p-6 text-primary-foreground sm:p-8">
        <p className="eyebrow text-gold">Estimated monthly EMI</p>
        <p className="mt-2 font-display text-4xl sm:text-5xl" data-testid="emi-amount">
          {money(emi)}
        </p>
        <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-primary-foreground/20 pt-5 text-sm">
          <div>
            <dt className="text-primary-foreground/70">Loan amount</dt>
            <dd className="mt-1 font-display text-xl">{money(principal)}</dd>
          </div>
          <div>
            <dt className="text-primary-foreground/70">Total interest</dt>
            <dd className="mt-1 font-display text-xl">{money(totalInterest)}</dd>
          </div>
        </dl>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        An indicative estimate only. Actual terms depend on your lender.
      </p>
      <button
        type="button"
        onClick={() => onSchedule(property)}
        className="eyebrow mt-6 w-full cursor-pointer bg-gold px-6 py-4 text-gold-foreground transition-colors duration-500 hover:bg-primary hover:text-gold"
      >
        Schedule Private Viewing
      </button>
    </div>
  );
}
