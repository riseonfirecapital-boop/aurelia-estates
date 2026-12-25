import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { PROPERTIES } from "@/lib/properties";
import { TIME_SLOTS, viewingRequestSchema } from "@/lib/viewing-schema";
import { requestViewing } from "@/lib/viewing.functions";

interface ViewingDialogProps {
  open: boolean;
  propertySlug: string | null;
  onOpenChange: (open: boolean) => void;
}

export function ViewingDialog({ open, propertySlug, onOpenChange }: ViewingDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92svh] overflow-y-auto p-6 sm:max-w-xl sm:p-10">
        {open ? <ViewingForm propertySlug={propertySlug} onDone={() => onOpenChange(false)} /> : null}
      </DialogContent>
    </Dialog>
  );
}

const fieldClass = "h-11 rounded-none bg-transparent shadow-none";

function ViewingForm({ propertySlug, onDone }: { propertySlug: string | null; onDone: () => void }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [slug, setSlug] = useState(propertySlug ?? "");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [message, setMessage] = useState("");
  const [trap, setTrap] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [minDate, setMinDate] = useState<string | undefined>(undefined);

  useEffect(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    setMinDate(
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`,
    );
  }, []);

  const submit = useServerFn(requestViewing);
  const mutation = useMutation({
    mutationFn: (input: Parameters<typeof submit>[0]) => submit(input),
    onSuccess: (result) => {
      if (!result.ok) setError("We could not send your request. Please try again.");
    },
    onError: () => setError("We could not send your request. Please try again."),
  });

  if (mutation.isSuccess && mutation.data.ok) {
    const chosen = PROPERTIES.find((p) => p.slug === slug);
    return (
      <div className="py-6 text-center">
        <span className="mx-auto flex size-14 items-center justify-center border border-gold text-gold-deep">
          <Check className="size-6" aria-hidden />
        </span>
        <DialogHeader className="mt-6 sm:text-center">
          <DialogTitle className="font-display text-4xl font-normal">Request received</DialogTitle>
          <DialogDescription className="mx-auto max-w-sm text-base">
            Thank you, {fullName.trim()}. Your private viewing request
            {chosen ? ` for ${chosen.name}` : ""} has been sent to our team.
          </DialogDescription>
        </DialogHeader>
        <button
          type="button"
          onClick={onDone}
          className="eyebrow mt-8 cursor-pointer border border-primary/30 px-8 py-3.5 transition-colors duration-500 hover:bg-primary hover:text-primary-foreground"
        >
          Close
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (mutation.isPending) return;
        const parsed = viewingRequestSchema.safeParse({
          fullName,
          email,
          phone,
          propertySlug: slug,
          preferredDate,
          preferredTime,
          message,
          trap,
        });
        if (!parsed.success) {
          setError(parsed.error.issues[0]?.message ?? "Please check the form.");
          return;
        }
        if (minDate && parsed.data.preferredDate < minDate) {
          setError("Please choose a date from tomorrow onwards.");
          return;
        }
        setError(null);
        mutation.mutate({ data: parsed.data });
      }}
    >
      <DialogHeader className="text-left">
        <p className="eyebrow text-gold-deep">By appointment</p>
        <DialogTitle className="font-display text-4xl font-normal">
          Schedule a Private Viewing
        </DialogTitle>
        <DialogDescription>
          Share a few details and your preferred time to visit.
        </DialogDescription>
      </DialogHeader>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor="viewing-name">Full name</Label>
          <Input
            id="viewing-name"
            autoComplete="name"
            maxLength={100}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={`mt-2 ${fieldClass}`}
          />
        </div>
        <div>
          <Label htmlFor="viewing-email">Email</Label>
          <Input
            id="viewing-email"
            type="email"
            autoComplete="email"
            maxLength={255}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`mt-2 ${fieldClass}`}
          />
        </div>
        <div>
          <Label htmlFor="viewing-phone">Phone</Label>
          <Input
            id="viewing-phone"
            type="tel"
            autoComplete="tel"
            maxLength={20}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={`mt-2 ${fieldClass}`}
          />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="viewing-property">Residence</Label>
          <Select value={slug} onValueChange={setSlug}>
            <SelectTrigger id="viewing-property" className={`mt-2 w-full ${fieldClass}`}>
              <SelectValue placeholder="Choose a residence" />
            </SelectTrigger>
            <SelectContent>
              {PROPERTIES.map((p) => (
                <SelectItem key={p.slug} value={p.slug}>
                  {p.name} — {p.location}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="viewing-date">Preferred date</Label>
          <Input
            id="viewing-date"
            type="date"
            min={minDate}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className={`mt-2 ${fieldClass}`}
          />
        </div>
        <div>
          <Label htmlFor="viewing-time">Preferred time</Label>
          <Select value={preferredTime} onValueChange={setPreferredTime}>
            <SelectTrigger id="viewing-time" className={`mt-2 w-full ${fieldClass}`}>
              <SelectValue placeholder="Choose a time" />
            </SelectTrigger>
            <SelectContent>
              {TIME_SLOTS.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="viewing-message">Message (optional)</Label>
          <Textarea
            id="viewing-message"
            rows={3}
            maxLength={1000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mt-2 rounded-none bg-transparent shadow-none"
          />
        </div>
        <div className="hidden" aria-hidden>
          <label htmlFor="viewing-company">Company</label>
          <input
            id="viewing-company"
            tabIndex={-1}
            autoComplete="off"
            value={trap}
            onChange={(e) => setTrap(e.target.value)}
          />
        </div>
      </div>

      {error ? (
        <p role="alert" className="mt-5 text-sm text-destructive">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={mutation.isPending}
        className="eyebrow mt-7 w-full cursor-pointer bg-primary px-6 py-4 text-primary-foreground transition-colors duration-500 hover:bg-gold hover:text-gold-foreground disabled:cursor-not-allowed disabled:opacity-60"
      >
        {mutation.isPending ? "Sending…" : "Request Viewing"}
      </button>
    </form>
  );
}
