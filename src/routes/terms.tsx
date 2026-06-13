import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms | GreatNight" },
      { name: "description", content: "GreatNight terms of service." },
      { property: "og:title", content: "Terms | GreatNight" },
      { property: "og:url", content: "/terms" },
      { name: "robots", content: "noindex" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: () => (
    <section className="bg-cream text-navy">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-24">
        <h1 className="text-5xl font-bold tracking-tight">Terms of Service</h1>
        <p className="mt-6 text-lg text-navy/80">
          <span className="rounded bg-magenta/20 px-1.5 text-magenta">PLACEHOLDER</span>{" "}
          Terms of service content goes here.
        </p>
      </div>
    </section>
  ),
});
