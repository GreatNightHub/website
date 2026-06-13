import { createFileRoute } from "@tanstack/react-router";
import { Ticker } from "../components/site/Ticker";

export const Route = createFileRoute("/venues")({
  head: () => ({
    meta: [
      { title: "Fill Your Venue on Slow Nights | GreatNight for Venues" },
      { name: "description", content: "Put your venue in front of Atlanta's most active going-out crowd — and see exactly how many people showed up. Real attribution, not clicks." },
      { property: "og:title", content: "Fill Your Venue on Slow Nights | GreatNight for Venues" },
      { property: "og:description", content: "Put your venue in front of Atlanta's most active going-out crowd — and see exactly how many people showed up." },
      { property: "og:url", content: "/venues" },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "GreatNight for Venues" },
      { name: "twitter:description", content: "Real attribution, not clicks." },
    ],
    links: [{ rel: "canonical", href: "/venues" }],
  }),
  component: VenuesPage,
});

const CALENDLY = "https://calendly.com/ray-greatnight/greatnight-demo";

const STEPS = [
  { n: "01", title: "Your event goes in the feed", body: "Your night shows up in \u201cWhat\u2019s happening now\u201d \u2014 the first thing people see when they open the app looking for plans." },
  { n: "02", title: "People commit before they arrive", body: "They RSVP, invite friends, and talk about it in the app. You watch interest build in real time." },
  { n: "03", title: "You see who actually showed up", body: "Our technology connects RSVPs to real attendance, so you get a number you can take to the bank: this many people came because of GreatNight." },
];

function VenuesPage() {
  return (
    <>
      {/* Hero */}
      <section className="night-glow text-cream">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="max-w-4xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-cream/85">
              For venues &amp; local businesses
            </p>
            <h1 className="display-type mt-7 text-5xl sm:text-6xl md:text-7xl">
              Put your venue in front of people deciding <span className="text-cyan">where to go tonight.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg text-cream/80">
              GreatNight is where Atlanta&apos;s going-out crowd finds their plans. When you promote with us,
              you don&apos;t get clicks — you get people through your door, and proof they came.
            </p>
            <a
              href={CALENDLY}
              className="mt-9 inline-flex min-h-[52px] items-center gap-2 rounded-md bg-purple px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-colors duration-150 hover:bg-magenta"
            >
              Book a 15-minute call <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <Ticker items={["Tuesday, filled", "New night, launched", "Real attribution", "No long-term contracts"]} />

      {/* Problem */}
      <section className="bg-cream text-navy">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-20 sm:px-6 md:grid-cols-2 md:gap-16 md:py-28 lg:px-8">
          <h2 className="display-type text-5xl sm:text-6xl">
            You know your slow nights. <span className="voice normal-case text-navy/70">So do we.</span>
          </h2>
          <div className="text-lg text-navy/80">
            <p>
              Tuesday is dead. The new night hasn&apos;t caught on yet. You&apos;ve tried boosting posts and
              buying ads, and you honestly can&apos;t tell if any of it brought in a single customer.
            </p>
            <p className="mt-4">
              That&apos;s the problem with advertising built for the internet: it measures clicks, not customers.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-cream text-navy">
        <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 md:pb-28 lg:px-8">
          <div className="border-t border-navy/15 pt-16">
            <h2 className="display-type max-w-3xl text-4xl sm:text-5xl">From feed to front door, in three steps.</h2>
            <div className="mt-14 grid grid-cols-1 gap-y-12 md:grid-cols-3 md:gap-x-12">
              {STEPS.map((s) => (
                <div key={s.n}>
                  <div className="flex items-baseline gap-3">
                    <span className="display-type text-sm text-purple">{s.n}</span>
                    <span className="h-px flex-1 bg-navy/15" aria-hidden="true" />
                  </div>
                  <h3 className="display-type mt-5 text-2xl">{s.title}</h3>
                  <p className="mt-3 text-navy/75">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Attribution — the centerpiece */}
      <section className="bg-purple text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <h2 className="display-type text-6xl sm:text-7xl md:text-8xl">
            Clicks <span className="text-cream/50">≠</span> customers.
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
            <p className="text-lg text-white/90">
              Most ads count clicks. We count people through your door. Every campaign comes with a simple
              report: how many people saw your event, how many committed, and how many showed up.
            </p>
            <p className="text-lg text-white/90">
              No dashboards to learn, no guesswork. If it&apos;s not working, you&apos;ll know — and so will we.
            </p>
          </div>
        </div>
      </section>

      {/* Case study */}
      <section className="bg-navy text-cream">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-[auto_1fr] md:gap-20 md:py-28 lg:px-8">
          <p className="display-type text-[8rem] leading-none text-cyan sm:text-[11rem]" aria-hidden="true">2×</p>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan">Case study</p>
            <h2 className="display-type mt-3 text-4xl sm:text-5xl">Midtown Social doubled attendance on promoted nights.</h2>
            <blockquote className="voice mt-6 max-w-xl text-2xl text-cream/85">
              "Placeholder quote from the owner or manager goes here — one or two sentences, in their words."
            </blockquote>
            <p className="mt-4 text-sm text-cream/60">— Name, Midtown Social <span className="text-magenta">(placeholder: confirm approved quote &amp; stat)</span></p>
          </div>
        </div>
      </section>

      {/* Pricing + booking */}
      <section className="bg-cream text-navy">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <h2 className="display-type text-5xl sm:text-6xl">What it costs</h2>
              <p className="mt-6 max-w-md text-lg text-navy/80">
                Campaigns start at <span className="font-bold text-purple">$750/month</span>, with packages
                based on how many nights you want to fill. No long-term contracts — we earn the renewal every month.
              </p>
            </div>
            <div className="rounded-2xl border border-navy/15 bg-white p-8">
              <h3 className="display-type text-2xl">Grab 15 minutes.</h3>
              <p className="voice mt-2 text-xl text-navy/70">Bring your slowest night.</p>
              <a
                href={CALENDLY}
                className="mt-7 inline-flex min-h-[52px] w-full items-center justify-center rounded-md bg-purple px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-colors duration-150 hover:bg-magenta"
              >
                Book a call
              </a>
              <p className="mt-3 text-center text-xs text-navy/50">https://calendly.com/ray-greatnight/30min</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
