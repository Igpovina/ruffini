import Link from "next/link";
import type { SiteLink } from "@/app/lib/site";
import { Icon } from "./icons";

/**
 * A single link-in-bio button. Internal routes (starting with "/") use the
 * Next.js router; everything else opens in a new tab.
 */
export function LinkButton({ link }: { link: SiteLink }) {
  const isInternal = link.href.startsWith("/");
  const isPlaceholder = link.href === "#";

  const base =
    "group flex items-center gap-4 w-full rounded-2xl px-5 py-4 text-left " +
    "transition-all duration-200 active:scale-[0.99] " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 " +
    "focus-visible:ring-crust-500 focus-visible:ring-offset-cream-50";

  const styles = link.highlight
    ? "bg-crust-500 text-cream-50 shadow-lg shadow-crust-500/25 hover:bg-crust-600 hover:-translate-y-0.5"
    : "bg-white/80 text-ink-800 ring-1 ring-crust-500/15 shadow-sm backdrop-blur hover:bg-white hover:-translate-y-0.5 hover:ring-crust-500/30";

  const inner = (
    <>
      <span
        className={
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl " +
          (link.highlight
            ? "bg-cream-50/15 text-cream-50"
            : "bg-cream-100 text-crust-500")
        }
      >
        <Icon name={link.icon} className="h-5 w-5" />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block font-semibold leading-tight">{link.label}</span>
        {link.description && (
          <span
            className={
              "block text-sm leading-tight " +
              (link.highlight ? "text-cream-100/80" : "text-ink-700/55")
            }
          >
            {link.description}
          </span>
        )}
      </span>

      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-4 w-4 shrink-0 opacity-40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:opacity-70"
      >
        <path d="M9 6l6 6-6 6" />
      </svg>
    </>
  );

  if (isInternal) {
    return (
      <Link href={link.href} className={`${base} ${styles}`}>
        {inner}
      </Link>
    );
  }

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-disabled={isPlaceholder}
      className={`${base} ${styles}`}
    >
      {inner}
    </a>
  );
}
