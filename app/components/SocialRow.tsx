import { site } from "@/app/lib/site";
import { Icon } from "./icons";

/** Small circular icon links shown above the footer. */
export function SocialRow() {
  if (site.socials.length === 0) return null;

  return (
    <div className="flex items-center justify-center gap-3">
      {site.socials.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/70 text-crust-500 ring-1 ring-crust-500/15 backdrop-blur transition hover:-translate-y-0.5 hover:text-crust-600 hover:ring-crust-500/30"
        >
          <Icon name={s.icon} className="h-5 w-5" />
        </a>
      ))}
    </div>
  );
}
