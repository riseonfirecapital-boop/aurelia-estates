import { useState } from "react";
import { Car, Dumbbell, Film, ShieldCheck, Sparkles, Waves, Wine, type LucideIcon } from "lucide-react";

import spaImage from "@/assets/amenities-spa.jpg";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

interface Room {
  name: string;
  size: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface Level {
  id: string;
  label: string;
  area: string;
  rooms: Room[];
}

const LEVELS: Level[] = [
  {
    id: "ground",
    label: "Ground Level",
    area: "4,200 sq ft",
    rooms: [
      { name: "Grand Living", size: "32 × 26 ft", x: 20, y: 20, w: 240, h: 200 },
      { name: "Dining", size: "22 × 16 ft", x: 260, y: 20, w: 160, h: 120 },
      { name: "Show Kitchen", size: "22 × 16 ft", x: 420, y: 20, w: 160, h: 120 },
      { name: "Entrance Court", size: "22 × 11 ft", x: 260, y: 140, w: 160, h: 80 },
      { name: "Guest Suite", size: "22 × 16 ft", x: 420, y: 140, w: 160, h: 120 },
      { name: "Verandah", size: "32 × 11 ft", x: 20, y: 220, w: 240, h: 80 },
      { name: "Study", size: "22 × 11 ft", x: 260, y: 220, w: 160, h: 80 },
      { name: "Pool Deck", size: "54 × 11 ft", x: 20, y: 300, w: 400, h: 80 },
      { name: "Service Wing", size: "22 × 16 ft", x: 420, y: 260, w: 160, h: 120 },
    ],
  },
  {
    id: "first",
    label: "First Level",
    area: "3,600 sq ft",
    rooms: [
      { name: "Master Suite", size: "35 × 24 ft", x: 20, y: 20, w: 260, h: 180 },
      { name: "Master Bath", size: "19 × 13 ft", x: 280, y: 20, w: 140, h: 100 },
      { name: "Dressing", size: "19 × 11 ft", x: 280, y: 120, w: 140, h: 80 },
      { name: "Family Lounge", size: "22 × 24 ft", x: 420, y: 20, w: 160, h: 180 },
      { name: "Suite Two", size: "24 × 24 ft", x: 20, y: 200, w: 180, h: 180 },
      { name: "Suite Three", size: "24 × 24 ft", x: 200, y: 200, w: 180, h: 180 },
      { name: "Suite Four", size: "27 × 24 ft", x: 380, y: 200, w: 200, h: 180 },
    ],
  },
  {
    id: "roof",
    label: "Roof Terrace",
    area: "2,000 sq ft",
    rooms: [
      { name: "Sky Lounge", size: "38 × 22 ft", x: 20, y: 20, w: 280, h: 160 },
      { name: "Plunge Pool", size: "38 × 13 ft", x: 300, y: 20, w: 280, h: 100 },
      { name: "Sunset Bar", size: "38 × 8 ft", x: 300, y: 120, w: 280, h: 60 },
      { name: "Garden Terrace", size: "48 × 27 ft", x: 20, y: 180, w: 360, h: 200 },
      { name: "Yoga Pavilion", size: "27 × 27 ft", x: 380, y: 180, w: 200, h: 200 },
    ],
  },
];

interface Amenity {
  name: string;
  icon: LucideIcon;
  detail: string;
}

const AMENITIES: Amenity[] = [
  {
    name: "Infinity Pool",
    icon: Waves,
    detail: "A temperature-controlled pool drawn to the horizon, with a shaded daybed terrace.",
  },
  {
    name: "Private Spa",
    icon: Sparkles,
    detail: "Steam, sauna and treatment rooms finished in travertine and emerald mosaic.",
  },
  {
    name: "Wine Cellar",
    icon: Wine,
    detail: "A climate-held cellar and tasting table for an evening among friends.",
  },
  {
    name: "Screening Room",
    icon: Film,
    detail: "An acoustically tuned cinema with deep seating for the whole family.",
  },
  {
    name: "Wellness Studio",
    icon: Dumbbell,
    detail: "A light-filled gym and yoga studio that opens onto the garden.",
  },
  {
    name: "Concierge & Security",
    icon: ShieldCheck,
    detail: "Discreet round-the-clock security with a dedicated residence concierge.",
  },
  {
    name: "Motor Gallery",
    icon: Car,
    detail: "A gallery-lit garage with space for a collection and EV charging.",
  },
];

const tabClass =
  "eyebrow h-auto rounded-none border-b border-transparent px-0 py-3 text-primary-foreground/60 data-[state=active]:border-gold data-[state=active]:bg-transparent data-[state=active]:text-gold data-[state=active]:shadow-none";

export function ResidenceExplorer() {
  const [levelId, setLevelId] = useState("ground");
  const [roomName, setRoomName] = useState<string | null>(null);
  const [amenityName, setAmenityName] = useState("Private Spa");

  const level = LEVELS.find((l) => l.id === levelId) ?? LEVELS[0];
  const amenity = AMENITIES.find((a) => a.name === amenityName) ?? AMENITIES[0];
  if (!level || !amenity) return null;
  const room = level.rooms.find((r) => r.name === roomName) ?? null;
  const AmenityIcon = amenity.icon;

  return (
    <section id="residence" className="scroll-mt-0 bg-primary py-20 text-primary-foreground sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow text-gold">Inside a signature residence</p>
          <h2 className="mt-4 text-4xl leading-tight sm:text-6xl">
            Explore the plan, <em className="text-gold">level by level</em>.
          </h2>
        </div>

        <Tabs defaultValue="plans" className="mt-12">
          <TabsList className="h-auto justify-start gap-10 rounded-none border-b border-primary-foreground/15 bg-transparent p-0">
            <TabsTrigger value="plans" className={tabClass}>
              Virtual Floor Plan
            </TabsTrigger>
            <TabsTrigger value="amenities" className={tabClass}>
              Amenities
            </TabsTrigger>
          </TabsList>

          <TabsContent value="plans" className="mt-10">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
              <div>
                <div role="group" aria-label="Level" className="flex flex-wrap gap-2">
                  {LEVELS.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      aria-pressed={l.id === level.id}
                      onClick={() => {
                        setLevelId(l.id);
                        setRoomName(null);
                      }}
                      className={cn(
                        "eyebrow cursor-pointer border px-4 py-3 transition-colors duration-500",
                        l.id === level.id
                          ? "border-gold bg-gold text-gold-foreground"
                          : "border-primary-foreground/25 hover:border-gold hover:text-gold",
                      )}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>

                <div className="mt-8 min-h-28 border-l border-gold pl-5" aria-live="polite">
                  <p className="eyebrow text-primary-foreground/60">
                    {room ? level.label : "Level area"}
                  </p>
                  <p className="mt-2 font-display text-4xl" data-testid="plan-readout">
                    {room ? room.name : level.area}
                  </p>
                  <p className="mt-1 text-primary-foreground/75">
                    {room ? room.size : "Select a room to see its dimensions."}
                  </p>
                </div>

                <ul className="mt-8 grid grid-cols-2 gap-x-4 text-sm">
                  {level.rooms.map((r) => (
                    <li key={r.name}>
                      <button
                        type="button"
                        aria-pressed={r.name === roomName}
                        onClick={() => setRoomName(r.name)}
                        onMouseEnter={() => setRoomName(r.name)}
                        className={cn(
                          "w-full cursor-pointer border-b border-primary-foreground/10 py-2.5 text-left transition-colors duration-300 hover:text-gold",
                          r.name === roomName ? "text-gold" : "text-primary-foreground/80",
                        )}
                      >
                        {r.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-emerald-soft p-4 sm:p-8">
                <svg
                  key={level.id}
                  viewBox="0 0 600 400"
                  role="img"
                  aria-label={`${level.label} floor plan`}
                  className="rise-in h-auto w-full"
                >
                  {level.rooms.map((r) => {
                    const active = r.name === roomName;
                    return (
                      <g
                        key={r.name}
                        onClick={() => setRoomName(r.name)}
                        onMouseEnter={() => setRoomName(r.name)}
                        className="cursor-pointer"
                      >
                        <rect
                          x={r.x}
                          y={r.y}
                          width={r.w}
                          height={r.h}
                          strokeWidth={active ? 2.5 : 1.25}
                          className={cn(
                            "stroke-gold transition-all duration-500",
                            active ? "fill-gold/25" : "fill-transparent hover:fill-gold/10",
                          )}
                        />
                        <text
                          x={r.x + r.w / 2}
                          y={r.y + r.h / 2}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          className={cn(
                            "pointer-events-none font-sans text-[11px] tracking-[0.12em] uppercase transition-colors duration-500",
                            active ? "fill-gold" : "fill-primary-foreground/90",
                          )}
                        >
                          {r.name}
                        </text>
                      </g>
                    );
                  })}
                </svg>
                <p className="mt-4 text-xs text-primary-foreground/60">
                  Illustrative plan. Dimensions are approximate.
                </p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="amenities" className="mt-10">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <ul className="grid gap-px self-start bg-primary-foreground/15 sm:grid-cols-2">
                {AMENITIES.map((a) => {
                  const Icon = a.icon;
                  const active = a.name === amenity.name;
                  return (
                    <li key={a.name} className="bg-primary">
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => setAmenityName(a.name)}
                        className={cn(
                          "flex w-full cursor-pointer items-center gap-4 px-5 py-5 text-left transition-colors duration-500",
                          active ? "bg-gold text-gold-foreground" : "hover:bg-emerald-soft hover:text-gold",
                        )}
                      >
                        <Icon className="size-5 shrink-0" strokeWidth={1.25} aria-hidden />
                        <span className="min-w-0 font-display text-xl">{a.name}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="relative overflow-hidden">
                <img
                  src={spaImage}
                  alt="A private indoor spa pool lined in emerald mosaic"
                  width={1472}
                  height={1104}
                  loading="lazy"
                  decoding="async"
                  className="aspect-4/3 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-primary via-primary/40 to-transparent" />
                <div key={amenity.name} className="rise-in absolute inset-x-0 bottom-0 p-6 sm:p-9" aria-live="polite">
                  <AmenityIcon className="size-7 text-gold" strokeWidth={1.25} aria-hidden />
                  <h3 className="mt-4 text-3xl sm:text-4xl" data-testid="amenity-title">
                    {amenity.name}
                  </h3>
                  <p className="mt-2 max-w-md text-primary-foreground/85">{amenity.detail}</p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
