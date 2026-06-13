import type { CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { NightFeed } from "../components/site/NightFeed";
import { Ticker } from "../components/site/Ticker";
import { StoreBadges } from "../components/site/StoreBadges";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GreatNight — The Social Network for Going Out" },
      { name: "description", content: "See what's happening right now, who's going, and make the night happen. Discover events, parties, and your scene on GreatNight. Free on iOS and Android." },
      { property: "og:title", content: "GreatNight — The Social Network for Going Out" },
      { property: "og:description", content: "See what's happening right now, who's going, and make the night happen. Free on iOS and Android." },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "GreatNight — The Social Network for Going Out" },
      { name: "twitter:description", content: "See what's happening right now, who's going, and make the night happen." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const STEPS = [
  { n: "01", title: "See what's happening now", body: "A live feed of tonight — parties, pop-ups, game nights, day parties — happening around you in real time." },
  { n: "02", title: "See who's pulling up", body: "Friends, chat rooms, and people in your scene. Know who's going before you commit." },
  { n: "03", title: "Show up", body: "RSVP, roll with your people, and actually have a great night. That's the whole point." },
];

const TESTIMONIALS = [
  { quote: "I moved to Atlanta and quickly realized there was always something happening, but I never knew where to start. GreatNight makes the city feel less overwhelming — I open the app, see what's going on tonight, and find events that actually match my vibe.", name: "Elena", hood: "New to Atlanta" },
  { quote: "After work I don't have time to scroll a dozen websites and group chats just to figure out where to go. GreatNight gives me a snapshot of what's happening around me right now.", name: "Marcus", hood: "Busy professional" },
  { quote: "I'm usually the friend everyone asks, 'what's happening tonight?' GreatNight makes that easy. It feels like it was built for people who actually go outside.", name: "Jasmine", hood: "Social connector" },
];

function HomePage() {
  return (
    <>
      {/* Hero — the night, alive */}
      <section className="night-glow relative overflow-hidden text-cream">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-[1.15fr_1fr] lg:px-8 lg:py-32">
          <div>
            <p className="rise-in inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-cream/85" style={{ "--delay": "0s" } as CSSProperties}>
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-cyan pulse-animate" aria-hidden="true" />
              Live in Atlanta
            </p>
            <h1 className="display-type mt-7 text-[15vw] leading-[0.88] sm:text-7xl md:text-8xl lg:text-[6.2rem]">
              <span className="rise-in block" style={{ "--delay": "0.08s" } as CSSProperties}>The social</span>
              <span className="rise-in block" style={{ "--delay": "0.16s" } as CSSProperties}>network for</span>
              <span className="rise-in block text-cyan" style={{ "--delay": "0.24s" } as CSSProperties}>going out.</span>
            </h1>
            <p className="voice rise-in mt-7 max-w-md text-2xl text-cream/85" style={{ "--delay": "0.34s" } as CSSProperties}>
              See what's happening right now, who's going — and make the night happen.
            </p>
            <div className="rise-in mt-9" style={{ "--delay": "0.44s" } as CSSProperties}>
              <StoreBadges />
              <p className="mt-3 text-sm text-cream/60">Free. Your city is waiting.</p>
            </div>
          </div>
          <div className="rise-in" style={{ "--delay": "0.3s" } as CSSProperties}>
            <NightFeed />
          </div>
        </div>
      </section>

      <Ticker />

      {/* How it works — daylight, editorial */}
      <section className="bg-cream text-navy">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <h2 className="display-type max-w-4xl text-5xl sm:text-6xl md:text-7xl">
            Stop asking the group chat.
          </h2>
          <p className="voice mt-4 text-2xl text-navy/70 sm:text-3xl">— the app already knows.</p>

          <div className="mt-16 grid grid-cols-1 gap-y-12 border-t border-navy/15 md:grid-cols-3 md:gap-x-12">
            {STEPS.map((s) => (
              <div key={s.n} className="pt-8 md:border-t-0">
                <div className="flex items-baseline gap-3">
                  <span className="display-type text-sm text-purple">{s.n}</span>
                  <span className="h-px flex-1 bg-navy/15" aria-hidden="true" />
                </div>
                <h3 className="display-type mt-5 text-2xl">{s.title}</h3>
                <p className="mt-3 max-w-sm text-navy/75">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Out there right now — proof */}
      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="display-type text-5xl sm:text-6xl md:text-7xl">
              Real nights.<br />Real people.
            </h2>
            <p className="voice text-xl text-cream/70">filmed by the city itself</p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-4">
            <figure className="group relative overflow-hidden rounded-xl md:row-span-2">
              <img
                src="/images/party-dance.png"
                alt="Friends dancing together at a party"
                loading="lazy"
                className="aspect-[3/4] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] md:h-full md:aspect-auto"
                style={{ objectPosition: "52% 28%" }}
              />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-night/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-cream backdrop-blur">Edgewood</figcaption>
            </figure>
            <figure className="group relative overflow-hidden rounded-xl">
              <img
                src="/images/party-cheers.png"
                alt="Friends raising glasses for a toast at a bar"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                style={{ objectPosition: "50% 46%" }}
              />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-night/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-cream backdrop-blur">West Midtown</figcaption>
            </figure>
            <figure className="group relative overflow-hidden rounded-xl">
              <img
                src="/images/IMG_6336.jpg"
                alt="Friends dancing outside on a night out"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                style={{ objectPosition: "50% 38%" }}
              />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-night/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-cream backdrop-blur">Centennial Yards</figcaption>
            </figure>
            <figure className="group relative overflow-hidden rounded-xl">
              <img
                src="/images/party-dinner.png"
                alt="Friends laughing together over drinks"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                style={{ objectPosition: "50% 42%" }}
              />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-night/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-cream backdrop-blur">Downtown</figcaption>
            </figure>
           
            <figure className="group relative overflow-hidden rounded-xl">
              <img
                src="/images/IMG_6296.jpg"
                alt="Friends celebrating with drinks at a bar"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                style={{ objectPosition: "50% 46%" }}
              />
            </figure>
            <figure className="group relative overflow-hidden rounded-xl">
              <img
                src="/images/Groupselfie_at_party.jpg"
                alt="Group enjoying a late-night hangout"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                style={{ objectPosition: "50% 40%" }}
              />
            </figure>
            <figure className="group relative overflow-hidden rounded-xl">
              <img
                src="/images/IMG_6229-new.png"
                alt="Friends posing together at a lounge"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                style={{ objectPosition: "50% 45%" }}
              />
            </figure>
          </div>

          <div className="mt-20 grid grid-cols-1 gap-12 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="border-t border-white/15 pt-7">
                <blockquote className="voice text-xl leading-snug text-cream sm:text-2xl">"{t.quote}"</blockquote>
                <figcaption className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-cream/60">
                  <span className="text-cyan">{t.name}</span> · {t.hood}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Download */}
      <section id="download" className="relative overflow-hidden bg-purple text-white">
        <span className="float-bubble absolute left-[4%] top-[12%] hidden rounded-2xl rounded-bl-sm bg-white/10 px-4 py-2.5 text-sm font-medium lg:inline-block" style={{ "--dur": "8s", "--tilt": "-2deg" } as CSSProperties} aria-hidden="true">
          Are you free next Friday?
        </span>
        <span className="float-bubble absolute bottom-[14%] right-[5%] hidden rounded-2xl rounded-br-sm bg-white/10 px-4 py-2.5 text-sm font-medium lg:inline-block" style={{ "--dur": "9s", "--delay": "1s", "--tilt": "2deg" } as CSSProperties} aria-hidden="true">
          So great to meet you
        </span>
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-2 md:py-28 lg:px-8">
          <div>
            <h2 className="display-type text-5xl sm:text-6xl md:text-7xl">
              Your next great night is already on here.
            </h2>
            <div className="mt-9">
              <StoreBadges />
            </div>
          </div>
          <div className="flex flex-col items-center md:items-end">
            <a href="https://greatnight.onelink.me/bIZ8/700ym15l" className="block aspect-square w-48 rounded-2xl bg-white p-3 shadow-[0_12px_50px_rgba(23,16,48,0.35)] transition-transform duration-200 hover:scale-[1.03]">
              <img src="/images/qr-download-new.png" alt="Scan to download GreatNight" className="h-full w-full object-contain" />
            </a>
            <p className="mt-3 text-sm text-white/85">Scan to download.</p>
          </div>
        </div>
      </section>

      {/* Venue band */}
      <section className="bg-cream text-navy">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center lg:px-8">
          <p className="display-type text-2xl sm:text-3xl">Own a bar, venue, or local business?</p>
          <Link
            to="/venues"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-purple px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors duration-150 hover:bg-magenta"
          >
            Fill your slow nights <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
