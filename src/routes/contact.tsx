import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | GreatNight" },
      { name: "description", content: "Get in touch with the GreatNight team." },
      { property: "og:title", content: "Contact | GreatNight" },
      { property: "og:description", content: "Get in touch with the GreatNight team." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <section className="bg-navy text-cream">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-24">
        <h1 className="text-5xl font-bold tracking-tight">Contact</h1>
        <p className="mt-6 text-lg text-cream/80">
          For press, partnerships, or general questions, email{" "}
          <a href="mailto:info@greatnight.us" className="text-cyan hover:underline">info@greatnight.us</a>.
        </p>
        <p className="mt-2 text-sm text-cream/55">
         {" "}
        </p>
      </div>
    </section>
  );
}
