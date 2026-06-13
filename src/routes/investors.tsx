import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/investors")({
  head: () => ({
    meta: [
      { title: "Investors | GreatNight" },
      { name: "description", content: "GreatNight is the social network for going out — event discovery, social coordination, and an advertising business that proves who showed up. Live in Atlanta and currently raising." },
      { property: "og:title", content: "Investors | GreatNight" },
      { property: "og:description", content: "Event discovery, social coordination, and an ad business that measures real attendance. Live in Atlanta and currently raising." },
      { property: "og:url", content: "/investors" },
      { property: "og:type", content: "website" },
      { name: "robots", content: "noindex" },
    ],
    links: [{ rel: "canonical", href: "/investors" }],
  }),
  component: InvestorsPage,
});

function InvestorsPage() {
  return (
    <section className="bg-navy text-cream">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-28 md:py-40">
        <h1 className="text-6xl sm:text-7xl md:text-8xl font-bold tracking-tight">GreatNight</h1>
        <p className="mt-10 text-xl md:text-2xl leading-relaxed text-cream/85">
          The internet measured clicks for twenty years. Now it can finally measure real life.
          GreatNight is the social network for going out — event discovery, social coordination,
          and a working advertising business that proves to local venues exactly who showed up.
          We&apos;re live in Atlanta and currently raising.
        </p>
        <div className="mt-12">
          <a
            href="https://wefunder.com/greatnight"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] items-center rounded-md bg-purple px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-magenta"
          >
            How To Invest in GreatNight →
          </a>
          <p className="mt-3 text-sm text-cream/55">wefunder.com/greatnight</p>
        </div>
      </div>
    </section>
  );
}
