import type { CSSProperties } from "react";
const EVENTS = [
  { name: "Rooftop Sundays", hood: "Old Fourth Ward", going: 23, live: true, tilt: "-2deg", delay: "0.2s", dur: "8s" },
  { name: "Afrobeats Night", hood: "Edgewood", going: 41, live: true, tilt: "1.5deg", delay: "1.1s", dur: "9s" },
  { name: "Trivia at the Tap Room", hood: "West Midtown", going: 12, live: false, tilt: "-1deg", delay: "0.6s", dur: "7.5s" },
];

const BUBBLES = [
  { text: "So great to meet you", pos: "left-[-6%] top-[6%]", delay: "0s", dur: "7s", tilt: "-3deg" },
  { text: "Where did you get that jacket?", pos: "right-[-4%] top-[30%]", delay: "1.4s", dur: "8.5s", tilt: "2deg" },
  { text: "pulling up in 10 🏃", pos: "left-[-10%] bottom-[26%]", delay: "0.7s", dur: "7.8s", tilt: "-1.5deg" },
  { text: "Are you free next Friday?", pos: "right-[2%] bottom-[2%]", delay: "2s", dur: "9s", tilt: "3deg" },
];

function Avatars({ n }: { n: number }) {
  const initials = ["KJ", "DM", "AR"];
  return (
    <span className="flex items-center">
      {initials.map((t, i) => (
        <span
          key={t}
          className="-ml-1.5 first:ml-0 inline-flex h-6 w-6 items-center justify-center rounded-full bg-purple text-[9px] font-bold text-white ring-2 ring-night"
          aria-hidden="true"
        >
          {t}
        </span>
      ))}
      <span className="ml-2 text-xs text-cream/70">+{n} going</span>
    </span>
  );
}

export function NightFeed() {
  return (
    <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
      {/* Event cards — the live feed */}
      <div className="relative z-10 flex flex-col gap-4">
        {EVENTS.map((e) => (
          <div
            key={e.name}
            className="float-bubble rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-md shadow-[0_8px_40px_rgba(23,16,48,0.55)]"
            style={{ "--tilt": e.tilt, "--delay": e.delay, "--dur": e.dur } as CSSProperties}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-cream/60">{e.hood}</span>
              {e.live ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan pulse-animate" />
                  Live
                </span>
              ) : (
                <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-cream/70">
                  10 PM
                </span>
              )}
            </div>
            <p className="display-type mt-3 text-2xl text-cream">{e.name}</p>
            <div className="mt-4">
              <Avatars n={e.going} />
            </div>
          </div>
        ))}
      </div>

      {/* Chat bubbles drifting through — the campaign motif */}
      {BUBBLES.map((b) => (
        <span
          key={b.text}
          className={`float-bubble absolute z-20 ${b.pos} hidden rounded-2xl rounded-bl-sm bg-purple px-4 py-2.5 text-sm font-medium text-white shadow-[0_0_28px_rgba(95,40,159,0.65)] lg:inline-block`}
          style={{ "--tilt": b.tilt, "--delay": b.delay, "--dur": b.dur } as CSSProperties}
        >
          {b.text}
        </span>
      ))}
    </div>
  );
}
