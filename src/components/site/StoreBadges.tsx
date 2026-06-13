const DOWNLOAD_URL = "https://greatnight.onelink.me/bIZ8/700ym15l";

export function StoreBadges({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a
        href={DOWNLOAD_URL}
        aria-label="Download on the App Store"
        className="inline-flex items-center gap-3 rounded-xl bg-black px-5 py-3 text-white transition-colors duration-150 hover:bg-magenta min-h-[52px]"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
          <path d="M16.365 1.43c0 1.14-.42 2.22-1.18 3.04-.78.86-2.06 1.53-3.11 1.45-.13-1.09.42-2.24 1.13-2.99.79-.86 2.17-1.53 3.16-1.5zM20.5 17.27c-.55 1.27-.81 1.84-1.52 2.97-.99 1.58-2.39 3.55-4.12 3.56-1.54.02-1.93-1-4.02-.99-2.09.01-2.52 1.01-4.06.99-1.73-.02-3.06-1.8-4.05-3.38-2.76-4.42-3.05-9.6-1.35-12.36 1.21-1.96 3.12-3.1 4.91-3.1 1.82 0 2.97 1 4.47 1 1.46 0 2.35-1 4.46-1 1.59 0 3.28.87 4.48 2.37-3.94 2.16-3.3 7.79.8 9.94z"/>
        </svg>
        <span className="flex flex-col leading-tight">
          <span className="text-[10px] uppercase tracking-wider opacity-80">Download on the</span>
          <span className="text-lg font-semibold tracking-tight">App Store</span>
        </span>
      </a>
      <a
        href={DOWNLOAD_URL}
        aria-label="Get it on Google Play"
        className="inline-flex items-center gap-3 rounded-xl bg-black px-5 py-3 text-white transition-colors duration-150 hover:bg-magenta min-h-[52px]"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
          <path fill="#0ab1e8" d="M3.6 1.7c-.4.3-.6.8-.6 1.5v17.6c0 .7.2 1.2.6 1.5l9.8-10.4L3.6 1.7z"/>
          <path fill="#a6259c" d="M17 8.3l-3.6 3.6L17 15.5l4.3-2.4c1.2-.7 1.2-2.5 0-3.2L17 8.3z"/>
          <path fill="#5f289f" d="M3.6 22.3c.4.3 1 .3 1.7-.1L17 15.5l-3.6-3.6L3.6 22.3z"/>
          <path fill="#0a7dd8" d="M3.6 1.7l9.8 10.2L17 8.3 5.3 1.8C4.6 1.4 4 1.4 3.6 1.7z"/>
        </svg>
        <span className="flex flex-col leading-tight">
          <span className="text-[10px] uppercase tracking-wider opacity-80">Get it on</span>
          <span className="text-lg font-semibold tracking-tight">Google Play</span>
        </span>
      </a>
    </div>
  );
}
