import Image from "next/image";
import { site } from "@/app/lib/site";

/** Logo + name + tagline block at the top of the page. */
export function Hero() {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src="/brand/ruffini-casa.png"
        alt={`${site.name} — logo`}
        width={260}
        height={224}
        priority
        className="h-auto w-48 drop-shadow-sm sm:w-56"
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
