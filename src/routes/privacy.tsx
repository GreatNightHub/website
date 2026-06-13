import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy | GreatNight" },
      { name: "description", content: "GreatNight privacy policy." },
      { property: "og:title", content: "Privacy | GreatNight" },
      { property: "og:url", content: "/privacy" },
      { name: "robots", content: "noindex" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: () => (
    <section className="bg-cream text-navy">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-24">
        <h1 className="text-5xl font-bold tracking-tight">Privacy Policy</h1>
        <p className="mt-6 text-lg text-navy/80">
          <span className="rounded bg-magenta/20 px-1.5 text-magenta">PLACEHOLDER</span>{" "}
          Privacy policy content goes here.
        </p>
      </div>
    </section>
  ),
});
