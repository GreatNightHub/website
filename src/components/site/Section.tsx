import type { ReactNode } from "react";

type Tone = "navy" | "cream" | "purple";

const TONES: Record<Tone, string> = {
  navy: "bg-navy text-cream",
  cream: "bg-cream text-navy",
  purple: "bg-purple text-white",
};

export function Section({
  tone = "cream",
  children,
  className = "",
  id,
}: {
  tone?: Tone;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`${TONES[tone]} ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">{children}</div>
    </section>
  );
}
