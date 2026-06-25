import Image from "next/image";
import { site } from "@/app/lib/site";

/** Logo + name + tagline block at the top of the page. */
export function Hero() {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src="/brand/ruffini-badge.png"
        alt={`${site.name} — logo`}
        width={280}
        height={204}
        priority
        className="h-auto w-56 drop-shadow-sm sm:w-64"
      />

      <p className="mt-4 max-w-xs text-balance text-base font-medium text-ink-800">
        {site.tagline}
      </p>
      <p className="mt-1 max-w-xs text-balance text-sm text-ink-700/60">
        {site.blurb}
      </p>
    </header>
  );
}
