import { Link } from "@tanstack/react-router";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-navy/15 bg-cream/90 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-cream/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-navy" aria-label="GreatNight home">
          <img src="/images/Logo3%20with%20words.png" alt="GreatNight" className="h-7 w-auto" />
        </Link>
        <nav className="flex items-center gap-2 sm:gap-5">
          <Link
            to="/venues"
            className="inline-flex min-h-[44px] items-center px-2 text-xs font-bold uppercase tracking-[0.14em] text-navy/80 transition-colors hover:text-purple"
          >
            For venues
          </Link>
          <a
            href="https://greatnight.onelink.me/bIZ8/700ym15l"
            className="inline-flex min-h-[44px] items-center rounded-md bg-purple px-5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors duration-150 hover:bg-magenta"
          >
            Get the app
          </a>
        </nav>
      </div>
    </header>
  );
}
