// Illustrated phone mockup showing the GreatNight "What's happening now" feed.
// Not a screenshot — designed cards with a slow auto-scroll and pulse indicators.

type Card = {
  name: string;
  hood: string;
  status: string;
  live: boolean;
  going: number;
  hue: string;
};

const CARDS: Card[] = [
  { name: "Rooftop Sundays", hood: "Old Fourth Ward", status: "happening now", live: true, going: 23, hue: "#5f289f" },
  { name: "Afrobeats Night", hood: "Edgewood", status: "starts 10 PM", live: false, going: 41, hue: "#a6259c" },
  { name: "Trivia at the Tap Room", hood: "West Midtown", status: "happening now", live: true, going: 12, hue: "#0ab1e8" },
];

function Avatars({ count }: { count: number }) {
  const shown = Math.min(4, count);
  const colors = ["#a6259c", "#0ab1e8", "#5f289f", "#f1ede8"];
  return (
    <div className="flex items-center">
      <div className="flex -space-x-2">
        {Array.from({ length: shown }).map((_, i) => (
          <span
            key={i}
            className="inline-block h-6 w-6 rounded-full ring-2 ring-[#13102a]"
            style={{ background: colors[i % colors.length] }}
            aria-hidden="true"
          />
        ))}
      </div>
      <span className="ml-2 text-[11px] font-medium text-cream/85">+{count} going</span>
    </div>
  );
}

function FeedCard({ c }: { c: Card }) {
  return (
    <article className="rounded-2xl bg-[#1c1438] p-3 ring-1 ring-white/5">
      <div
        className="h-24 w-full rounded-xl"
        style={{
          background: `radial-gradient(120% 100% at 20% 0%, ${c.hue}55, transparent 60%), linear-gradient(135deg, #2a1f4d, #13102a)`,
        }}
        aria-hidden="true"
      />
      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="truncate text-[13px] font-semibold text-cream">{c.name}</h3>
          <p className="mt-0.5 text-[11px] text-cream/60">{c.hood}</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/5 px-2 py-1 text-[10px] font-medium text-cream/85">
          {c.live && <span className="inline-block h-1.5 w-1.5 rounded-full bg-cyan pulse-animate" aria-hidden="true" />}
          {c.status}
        </span>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <Avatars count={c.going} />
        <button
          type="button"
          className="rounded-md bg-purple px-2.5 py-1 text-[11px] font-semibold text-white"
          tabIndex={-1}
          aria-hidden="true"
        >
          RSVP
        </button>
      </div>
    </article>
  );
}

export function PhoneMock() {
  // Duplicate the cards so the vertical marquee loops seamlessly.
  const loop = [...CARDS, ...CARDS];
  return (
    <div className="relative mx-auto w-full max-w-[300px]">
      <div
        className="absolute -inset-6 -z-10 rounded-[3rem] opacity-60 blur-2xl"
        style={{ background: "radial-gradient(60% 50% at 50% 30%, #5f289f55, transparent 70%)" }}
        aria-hidden="true"
      />
      <div className="rounded-[2.5rem] bg-black p-2 shadow-2xl ring-1 ring-white/10">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#13102a] aspect-[9/19]">
          {/* notch */}
          <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black" aria-hidden="true" />
          {/* status bar */}
          <div className="flex items-center justify-between px-5 pt-2 text-[10px] text-cream/70">
            <span>9:41</span>
            <span />
          </div>
          {/* header */}
          <div className="px-4 pb-2 pt-4">
            <p className="text-[10px] uppercase tracking-wider text-cyan">Tonight in ATL</p>
            <h2 className="mt-1 text-lg font-bold tracking-tight text-cream">What&apos;s happening now</h2>
          </div>
          {/* scrolling feed */}
          <div className="relative h-[78%] overflow-hidden px-3">
            <div className="marquee-y flex flex-col gap-3">
              {loop.map((c, i) => (
                <FeedCard key={`${c.name}-${i}`} c={c} />
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#13102a] to-transparent" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
