import { createFileRoute } from "@tanstack/react-router";
import { Placeholder } from "../components/site/Placeholder";

export const Route = createFileRoute("/weekend-report")({
  head: () => ({
    meta: [
      { title: "The Weekend Report | GreatNight" },
      { name: "description", content: "Our weekly rundown of what's worth leaving the house for in Atlanta. Sent every Thursday." },
      { property: "og:title", content: "The Weekend Report | GreatNight" },
      { property: "og:description", content: "A weekly rundown of what's worth leaving the house for in Atlanta. Sent every Thursday." },
      { property: "og:url", content: "/weekend-report" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/weekend-report" }],
  }),
  component: WeekendReportPage,
});

// PLACEHOLDER — Ray adds one row per week, link points to the Klaviyo-hosted web version.
const ISSUES: { date: string; headline: string; url: string }[] = [
  { date: "PLACEHOLDER date", headline: "PLACEHOLDER — headline for this week\u2019s issue", url: "#placeholder-klaviyo-issue" },
  { date: "PLACEHOLDER date", headline: "PLACEHOLDER — headline for a previous issue", url: "#placeholder-klaviyo-issue" },
  { date: "PLACEHOLDER date", headline: "PLACEHOLDER — headline for a previous issue", url: "#placeholder-klaviyo-issue" },
];

function WeekendReportPage() {
  return (
    <>
      <section className="bg-navy text-cream">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">Newsletter</p>
          <h1 className="mt-4 text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight">
            The Weekend Report
          </h1>
          <p className="mt-6 text-lg md:text-xl text-cream/80 max-w-2xl">
            Our weekly rundown of what&apos;s worth leaving the house for in Atlanta. Sent every Thursday.
          </p>

          <form
            className="mt-10 flex flex-col gap-3 sm:flex-row"
            onSubmit={(e) => { e.preventDefault(); }}
            aria-label="Subscribe to The Weekend Report"
          >
            <label htmlFor="email" className="sr-only">Email address</label>
            <input
              id="email"
              type="email"
              required
              placeholder="you@youremail.com"
              className="min-h-[52px] flex-1 rounded-md border border-white/15 bg-white/5 px-4 text-base text-cream placeholder:text-cream/40 focus:border-cyan focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex min-h-[52px] items-center justify-center rounded-md bg-purple px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-magenta"
            >
              Subscribe
            </button>
          </form>
          <p className="mt-3 text-xs text-cream/55">
            <span className="rounded bg-magenta/20 px-1.5 text-magenta">PLACEHOLDER</span>{" "}
            Wire this form to Klaviyo (form embed or list ID).
          </p>

          <div className="mt-6">
            <Placeholder label="Klaviyo embedded subscribe form" className="h-24" />
          </div>
        </div>
      </section>

      <section className="bg-cream text-navy">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20 md:py-24">
          <h2 className="text-2xl font-bold tracking-tight">Past issues</h2>
          <ul className="mt-8 divide-y divide-navy/10 border-t border-b border-navy/10">
            {ISSUES.map((issue, i) => (
              <li key={i}>
                <a
                  href={issue.url}
                  className="group flex items-baseline justify-between gap-6 py-5 transition-colors hover:bg-white"
                >
                  <span className="w-40 shrink-0 text-sm font-medium uppercase tracking-wider text-navy/60">
                    {issue.date}
                  </span>
                  <span className="flex-1 text-lg group-hover:text-purple">{issue.headline}</span>
                  <span className="text-purple opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-navy/60">
            <span className="rounded bg-magenta/20 px-1.5 text-magenta">PLACEHOLDER</span>{" "}
            Ray adds one row per week with the Klaviyo web-version link.
          </p>
        </div>
      </section>
    </>
  );
}
