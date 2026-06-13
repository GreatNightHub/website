const DEFAULT_ITEMS = [
  "Happening now in Atlanta",
  "Rooftop Sundays — O4W",
  "Afrobeats Night — Edgewood",
  "Trivia — West Midtown",
  "Day Party — Castleberry Hill",
  "Live Jazz — Downtown",
];

export function Ticker({ items = DEFAULT_ITEMS, tone = "navy" }: { items?: string[]; tone?: "navy" | "purple" }) {
  const row = items.map((t, i) => (
    <span key={`${t}-${i}`} className="mx-6 inline-flex items-center gap-6">
      <span className="display-type text-sm tracking-[0.08em] sm:text-base">{t}</span>
      <span className={tone === "navy" ? "text-cyan" : "text-cream"} aria-hidden="true">
        ✦
      </span>
    </span>
  ));
  return (
    <div
      className={`${
        tone === "navy" ? "border-y border-white/10 bg-night text-cream" : "bg-purple text-white"
      } overflow-hidden py-3.5`}
      role="marquee"
      aria-label="Happening now in Atlanta"
    >
      <div className="ticker-x flex w-max whitespace-nowrap">
        <div className="flex">{row}</div>
        <div className="flex" aria-hidden="true">
          {row}
        </div>
      </div>
    </div>
  );
}
