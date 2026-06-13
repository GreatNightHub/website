import { Link } from "@tanstack/react-router";

function SocialIcon({
  d,
  label,
  href = "#placeholder-social",
}: {
  d: string;
  label: string;
  href?: string;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-cream/80 transition-colors hover:border-cyan hover:text-cyan"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d={d} />
      </svg>
    </a>
  );
}

export function Footer() {
  return (
    <footer className="bg-night text-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-cyan" aria-hidden="true" />
              <span className="text-xl font-bold tracking-tight">GreatNight</span>
            </div>
            <p className="mt-3 text-sm text-cream/70 max-w-xs">
              The social network for going out.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-cream/60">Company</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li><Link to="/venues" className="hover:text-cyan">For venues</Link></li>
              <li><Link to="/weekend-report" className="hover:text-cyan">The Weekend Report</Link></li>
              <li><Link to="/investors" className="hover:text-cyan">Investors</Link></li>
              <li><Link to="/contact" className="hover:text-cyan">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-cream/60">Follow</h3>
            <div className="mt-4 flex gap-3">
              <SocialIcon href="https://www.instagram.com/greatnightatl/" label="Instagram" d="M12 2.2c3.2 0 3.6 0 4.85.07 1.17.05 1.8.25 2.23.42.56.22.96.48 1.38.9.42.42.68.82.9 1.38.17.43.37 1.06.42 2.23.06 1.26.07 1.64.07 4.85s0 3.6-.07 4.85c-.05 1.17-.25 1.8-.42 2.23a3.7 3.7 0 0 1-.9 1.38c-.42.42-.82.68-1.38.9-.43.17-1.06.37-2.23.42-1.26.06-1.64.07-4.85.07s-3.6 0-4.85-.07c-1.17-.05-1.8-.25-2.23-.42a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.17-.43-.37-1.06-.42-2.23C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.85c.05-1.17.25-1.8.42-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.43-.17 1.06-.37 2.23-.42C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.15 0-3.5 0-4.74.07-1.07.05-1.65.23-2.04.38-.51.2-.88.44-1.26.82a3.4 3.4 0 0 0-.82 1.26c-.15.39-.33.97-.38 2.04C2.7 8.5 2.7 8.85 2.7 12s0 3.5.07 4.74c.05 1.07.23 1.65.38 2.04.2.51.44.88.82 1.26.38.38.75.62 1.26.82.39.15.97.33 2.04.38 1.24.07 1.59.07 4.74.07s3.5 0 4.74-.07c1.07-.05 1.65-.23 2.04-.38.51-.2.88-.44 1.26-.82.38-.38.62-.75.82-1.26.15-.39.33-.97.38-2.04.07-1.24.07-1.59.07-4.74s0-3.5-.07-4.74c-.05-1.07-.23-1.65-.38-2.04a3.4 3.4 0 0 0-.82-1.26 3.4 3.4 0 0 0-1.26-.82c-.39-.15-.97-.33-2.04-.38C15.5 4 15.15 4 12 4zm0 3.05A4.95 4.95 0 1 1 12 17a4.95 4.95 0 0 1 0-9.95zm0 1.8a3.15 3.15 0 1 0 0 6.3 3.15 3.15 0 0 0 0-6.3zm5.13-2.04a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3z" />
              <SocialIcon label="TikTok" d="M19.6 6.7c-1.5-.1-2.7-1-3.5-2.2-.4-.6-.6-1.4-.7-2.1H12v13.4c0 1.2-1 2.2-2.2 2.2A2.2 2.2 0 1 1 12 14.4V11a5.6 5.6 0 1 0 4 5.4V9.7c1.1.7 2.4 1.1 3.7 1.1V7c0-.1 0-.2-.1-.3z" />
              <SocialIcon label="X" d="M18.244 2.25h3.308l-7.227 8.26L23 21.75h-6.59l-5.16-6.74-5.9 6.74H2.04l7.73-8.83L1.5 2.25h6.74l4.67 6.17 5.334-6.17zm-1.16 17.52h1.83L7.04 4.13H5.06l12.024 15.64z" />
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-cream/60">Get the app</h3>
            <p className="mt-4 text-sm text-cream/70">Free. Live in Atlanta.</p>
            <a
              href="https://greatnight.onelink.me/bIZ8/700ym15l"
              className="mt-3 inline-flex min-h-[44px] items-center rounded-md bg-purple px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-magenta"
            >
              Download
            </a>
          </div>
        </div>

        <p className="display-type mt-16 select-none text-center text-[16.5vw] leading-[0.8] text-cream/10 lg:text-[12rem]" aria-hidden="true">
          GreatNight
        </p>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 GreatNight.</p>
          <div className="flex gap-5">
            <Link to="/privacy" className="hover:text-cyan">Privacy</Link>
            <Link to="/terms" className="hover:text-cyan">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
